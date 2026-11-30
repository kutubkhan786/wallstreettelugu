export const serviceOptions = [
  "Free Community",
  "VIP Trading",
  "Copy Trading",
  "Forex Education",
];

export const experienceOptions = [
  "New to trading",
  "Some experience",
  "Active trader",
  "Prefer not to say",
];

export const capitalOptions = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000 or more",
  "Prefer not to say",
];

const RECEIPTS = "wst-enquiry-receipts";

export function enquiryFingerprint(values) {
  return [
    values.email.trim().toLowerCase(),
    values.service,
    values.message.trim(),
  ].join("|");
}

export function readReceipt(id) {
  try {
    const all = JSON.parse(sessionStorage.getItem(RECEIPTS) || "{}");
    return all[id] || null;
  } catch {
    return null;
  }
}

export function writeReceipt(id, status) {
  try {
    const all = JSON.parse(sessionStorage.getItem(RECEIPTS) || "{}");
    all[id] = status;
    sessionStorage.setItem(RECEIPTS, JSON.stringify(all));
  } catch {
    /* session storage can be unavailable; the request still proceeds once */
  }
}

export async function submitEnquiry(payload) {
  const endpoint = import.meta.env.VITE_ENQUIRY_API_URL;
  if (!endpoint) return { status: "unconfigured" };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return { status: "error" };
    return { status: "saved" };
  } catch {
    return { status: "error" };
  }
}
