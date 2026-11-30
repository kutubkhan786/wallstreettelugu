const apiKey = "AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8";
const client = { clientName: "WEB", clientVersion: "2.20261125.00.00", hl: "en", gl: "US" };
const channelId = "UCpZfGA-dpLuBiT_ZyJTrTow";
const tabs = [
  ["Videos", "EgZ2aWRlb3PyBgQKAjoA"],
  ["Shorts", "EgZzaG9ydHPyBgUKA5oBAA=="],
  ["Live", "EgdzdHJlYW1z8gYECgJ6AA=="],
];

async function browse(payload) {
  const response = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${apiKey}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ context: { client }, ...payload }),
  });
  return response.json();
}

function firstTitle(node) {
  const bag = [];
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    if (typeof value.content === "string") bag.push(value.content);
    (Array.isArray(value) ? value : Object.values(value)).forEach(visit);
  };
  visit(node.metadata || node);
  return (
    bag.find((text) => text.length > 8 && !/views$|ago$|playlist|queue|watch later|subscribers/i.test(text)) ||
    ""
  );
}

function firstPublished(node) {
  const bag = [];
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    if (typeof value.content === "string" && /ago$|streamed|premier/i.test(value.content)) bag.push(value.content);
    (Array.isArray(value) ? value : Object.values(value)).forEach(visit);
  };
  visit(node);
  return bag[0] || "";
}

const found = new Map();
function collect(node, tokens) {
  if (!node || typeof node !== "object") return;
  const id = node.contentId || (node.videoId && (node.title?.runs || node.title?.simpleText) ? node.videoId : "");
  if (id && (node.contentType?.includes("VIDEO") || node.title)) {
    const title =
      firstTitle(node) ||
      node.title?.runs?.map((run) => run.text).join("") ||
      node.title?.simpleText ||
      "";
    if (title && !found.has(id)) found.set(id, { id, title, published: firstPublished(node) });
  }
  if (node.continuationCommand?.token) tokens.push(node.continuationCommand.token);
  (Array.isArray(node) ? node : Object.values(node)).forEach((value) => collect(value, tokens));
}

for (const [name, params] of tabs) {
  const seen = new Set();
  const tokens = [];
  let data = await browse({ browseId: channelId, params });
  collect(data, tokens);
  console.error(name, "start", found.size, "tokens", tokens.length);
  let guard = 0;
  while (tokens.length && guard < 15) {
    const token = tokens.shift();
    if (seen.has(token)) continue;
    seen.add(token);
    data = await browse({ continuation: token });
    const before = found.size;
    const next = [];
    collect(data, next);
    tokens.push(...next);
    guard += 1;
    console.error(name, "page", guard, found.size, "added", found.size - before);
    if (found.size === before) break;
  }
}

const rss = await fetch(
  `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
).then((response) => response.text());
const entries = [...rss.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
for (const entry of entries) {
  const block = entry[1];
  const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
  const title = block
    .match(/<title>([^<]*)<\/title>/)?.[1]
    ?.replaceAll("&amp;", "&")
    .replaceAll("&#39;", "'");
  const published = block.match(/<published>([^<]+)<\/published>/)?.[1] || "";
  if (id && title && !found.has(id)) found.set(id, { id, title, published });
}

console.log(JSON.stringify([...found.values()], null, 2));
console.error("total", found.size);
