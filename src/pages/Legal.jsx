import { Link } from "react-router-dom";
import { Container } from "../components/Container";
import { PageHero } from "../components/PageHero";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

const documents = {
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy policy",
    description: "How Wall Street Telugu handles the details you type into the enquiry form.",
    blocks: [
      {
        heading: "Who this policy covers",
        paragraphs: [
          "This policy describes the Wall Street Telugu website at wallstreettelugu.com. A registered company address has not been published here. The channels named on the site — Telegram, YouTube, and Instagram — are operated on those platforms under their own rules.",
        ],
      },
      {
        heading: "What the enquiry form is built to collect",
        paragraphs: [
          "The form asks for your name, email address, WhatsApp number with country code, the service you are interested in, your trading experience, a capital range, and an optional message.",
          "If no enquiry endpoint is configured, the site checks those fields in your browser and then tells you the enquiry was not saved. In that state the details are not sent to a server by this website.",
          "When an endpoint is configured, the form sends that information, plus the time of submission, to that endpoint over HTTPS. The address is set in the site configuration and is not a secret key. Do not put private credentials in frontend environment variables.",
        ],
      },
      {
        heading: "What the details are for",
        paragraphs: [
          "The intended use is to reply to your enquiry and to understand which service you asked about. The site is not built to sell that information. Platform operators you then choose to message, including Telegram, YouTube, Instagram, and WhatsApp, process data under their own policies.",
        ],
      },
      {
        heading: "Fonts and storage",
        paragraphs: [
          "The typefaces are loaded from Google Fonts. Your browser will request them from Google when you open a page.",
          "After you submit the form, this site may store a small receipt in session storage so the same enquiry is not sent twice during that browser session. It is cleared when the session ends.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Terms",
    title: "Terms and conditions",
    description: "The terms for using the Wall Street Telugu website and community materials.",
    blocks: [
      {
        heading: "Using the site",
        paragraphs: [
          "The site publishes education, community information, and a way to enquire. It is not a broker, exchange, or custodian. Opening an account, depositing funds, and connecting a copy system happen with third parties under their terms.",
        ],
      },
      {
        heading: "No advice and no promise",
        paragraphs: [
          "Nothing on the site is personal investment, tax, or legal advice. Market commentary, shared setups, education, and copy-trading descriptions are general. They are not a promise of profit, of acceptance into VIP, or of identical results between accounts.",
          "You are responsible for deciding whether a service fits you, for the capital you commit, and for checking the broker’s documents before you fund an account.",
        ],
      },
      {
        heading: "Community spaces",
        paragraphs: [
          "Telegram, YouTube, and Instagram have their own rules. Access to a VIP room follows a review and can be declined. A deposit range mentioned on the site is a description of an account-funding step, not a fee collected by this website.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "Pages, services, and these terms can change. The version on the site at the time you use it is the one that applies to that visit. If you do not accept the terms, do not use the site or submit an enquiry.",
        ],
      },
    ],
  },
  risk: {
    eyebrow: "Risk",
    title: "Risk disclosure",
    description:
      "Trading forex and leveraged products with Wall Street Telugu’s community can result in the loss of your capital.",
    blocks: [
      {
        heading: "Capital at risk",
        paragraphs: [
          "Trading forex and leveraged products involves significant risk, including the possible loss of your entire investment. Leverage increases the speed of both gains and losses. You should not commit money you cannot afford to lose.",
        ],
      },
      {
        heading: "Past performance",
        paragraphs: [
          "All displayed trading results represent historical performance. Past performance is not indicative of future results. Client-reported figures, including a community size and historical examples in a range of about $10,000 to $67,000, are unverified on this website unless a specific record is marked verified.",
        ],
      },
      {
        heading: "Copy trading and VIP",
        paragraphs: [
          "Copy trading can replicate a strategy inside your own account. It does not remove market risk. Your results can differ because of settings, spreads, latency, rejections, and broker conditions. VIP access is subject to review and is not guaranteed. Shared setups are not instructions to trade.",
        ],
      },
      {
        heading: "Independent judgement",
        paragraphs: [
          "Education on this site explains market mechanics. It does not know your circumstances. Consider independent advice before you deposit funds or connect an account.",
        ],
      },
    ],
  },
};

export function Legal({ id }) {
  const document = documents[id];
  useDocumentMeta({
    title: `${document.title} — Wall Street Telugu`,
    description: document.description,
  });

  return (
    <>
      <PageHero eyebrow={document.eyebrow} title={document.title} lede={document.description} />
      <section className="py-16">
        <Container>
          <div className="prose-wst">
            {document.blocks.map((block) => (
              <section key={block.heading}>
                <h2>{block.heading}</h2>
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            <p>
              Questions can go through the <Link to="/contact">enquiry form</Link> or the Telegram
              community.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
