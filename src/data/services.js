export const services = [
  {
    id: "community",
    index: "01",
    title: "Free Trading Community",
    summary:
      "Market updates, trading discussions, educational content and access to selected live trading sessions.",
    cta: "Join free Telegram",
    action: "telegram",
    paragraphs: [
      "The free community is the front door. Members gather for market updates, trading discussion, educational posts, and selected live sessions during the New York day.",
      "Conversation in the group is general commentary. It is not a personal recommendation, and it is not an instruction to place a trade.",
    ],
    points: [
      "Market updates and open discussion",
      "Educational posts alongside the YouTube channel",
      "Selected live New York session access, announced on the channel",
      "A path into VIP, copy trading, or education if you want to go further",
    ],
  },
  {
    id: "vip",
    index: "02",
    title: "VIP Trading",
    summary:
      "Premium trade setups, market analysis and exclusive trading community access.",
    cta: "Explore VIP access",
    action: "enquire",
    enquireService: "VIP Trading",
    paragraphs: [
      "VIP is a smaller room for premium trade setups, market analysis, and community access after a review. Sending an enquiry does not confirm a place.",
      "The joining path starts with a brokerage account opened through the referral link issued during the enquiry. This website does not take that deposit.",
    ],
    points: [
      "Premium setups and written market analysis",
      "Access only after the stated review",
      "Broker deposit described as $300–$500, subject to eligibility and the broker’s own rules",
      "No promise of acceptance, fills, or returns",
    ],
  },
  {
    id: "copy",
    index: "03",
    title: "Copy Trading",
    summary:
      "Connect an eligible trading account to the copy trading system and automatically replicate trades according to your selected settings.",
    cta: "Start copy trading",
    action: "enquire",
    enquireService: "Copy Trading",
    paragraphs: [
      "Copy trading connects an eligible account so it can replicate trades according to the settings you choose. The stated minimum starting capital is $2,000.",
      "Your account stays yours. Spreads, latency, sizing, and broker conditions can make the result differ from the source strategy. The market risk stays in the account.",
    ],
    points: [
      "Open an eligible account and fund it yourself",
      "Connect it and set the copy parameters",
      "Minimum stated capital of $2,000",
      "Ongoing monitoring remains your responsibility",
    ],
  },
  {
    id: "education",
    index: "04",
    title: "Forex Education",
    summary:
      "Learn forex trading through structured educational resources, courses and practical market analysis.",
    cta: "Start learning",
    action: "education",
    paragraphs: [
      "Education on this site is structured reading: beginner mechanics, session context, candlesticks, risk, and a plain explanation of copy trading. YouTube carries the video lessons.",
      "The material explains how the market works. It is not a signal service and it does not tell you what to buy or sell.",
    ],
    points: [
      "Guides grouped as beginner, intermediate, and advanced",
      "Guides for beginners, intermediate ideas, and a closer look at risk",
      "Each article stands on public market knowledge",
      "Risk sits inside the curriculum, not after it",
    ],
  },
];

export const vipSteps = [
  {
    index: "01",
    title: "Open the account",
    body: "Open a trading account with the referral link issued when you enquire. The link is shared at that step and is not published on this page.",
  },
  {
    index: "02",
    title: "Verify and fund",
    body: "Complete account verification and the applicable deposit, stated as $300–$500, subject to eligibility and the broker’s requirements.",
  },
  {
    index: "03",
    title: "Submit details",
    body: "Send the account details requested for verification. Submission is a request, not a confirmation.",
  },
  {
    index: "04",
    title: "Access after approval",
    body: "VIP community access follows approval. A completed form does not guarantee a place or a trading result.",
  },
];

export const copySteps = [
  {
    index: "01",
    title: "Open an eligible account",
    body: "Use a trading account that the copy system can connect to. Eligibility is confirmed during the enquiry.",
  },
  {
    index: "02",
    title: "Fund the account",
    body: "Deposit capital you can afford to risk. The stated minimum starting capital is $2,000.",
  },
  {
    index: "03",
    title: "Connect the system",
    body: "Link the account to the copy trading system using the steps you are given.",
  },
  {
    index: "04",
    title: "Set the copy rules",
    body: "Choose the settings that control how trades are replicated, including size.",
  },
  {
    index: "05",
    title: "Monitor the account",
    body: "Watch the account, the open risk, and the activity. Automation does not replace that review.",
  },
];
