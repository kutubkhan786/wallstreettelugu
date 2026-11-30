export const articles = [
  {
    slug: "what-is-forex",
    level: "Beginner",
    minutes: 6,
    title: "What the forex market actually is",
    summary:
      "A plain description of the over-the-counter currency market, who takes part, and what a retail account is buying and selling.",
    sections: [
      {
        heading: "Currencies, not a single exchange",
        paragraphs: [
          "Forex is the market where one currency is exchanged for another. It does not live on one stock exchange. Banks, funds, companies, and retail traders deal through a network of dealers and platforms, which is why it is called over the counter.",
          "Prices are quoted as a pair. EUR/USD is the number of US dollars that buy one euro. If the price rises, the euro has strengthened against the dollar. If it falls, the euro has weakened.",
        ],
      },
      {
        heading: "Why the market is open so often",
        paragraphs: [
          "The week runs from the Sydney open on Sunday evening through the New York close on Friday, in local market time. Liquidity moves with the business day in Asia, then London, then New York.",
          "A retail account does not call a bank desk. It places orders with a broker, usually on margin. Margin lets a small deposit control a larger position. That is the source of both the attraction and the risk: losses are magnified in the same way gains are.",
        ],
      },
      {
        heading: "A limit worth keeping",
        paragraphs: [
          "No description of the market is a forecast. A busy session can be quiet. A familiar pattern can fail. The point of this reading is to make the mechanics clear before any money is committed.",
          "A method, a community, or a copy system does not entitle anyone to a result. Read the risk disclosure before you size a trade.",
        ],
      },
    ],
  },
  {
    slug: "how-pairs-are-quoted",
    level: "Beginner",
    minutes: 7,
    title: "How pairs, pips, and position size fit together",
    summary:
      "Base and quote currencies, the pip, and why the cash value of a move depends on the size of the position.",
    sections: [
      {
        heading: "Base and quote",
        paragraphs: [
          "In a pair, the first currency is the base and the second is the quote. A price of 1.1000 on EUR/USD means one euro costs 1.1000 dollars. You are always long one currency and short the other.",
          "The spread is the gap between the price to buy and the price to sell. It is a real cost. Around news, or in a thin session, that gap can widen, and a stop can be filled at a worse price than the one on the ticket.",
        ],
      },
      {
        heading: "The pip",
        paragraphs: [
          "For most major pairs a pip is the fourth decimal place, 0.0001. For pairs quoted in Japanese yen it is usually the second decimal place, 0.01. Many platforms also show a fractional pip, one extra digit, which is not a new unit of meaning.",
          "A pip has no fixed dollar value. It depends on the pair and on how large the position is. That is why two people can be “right” about direction and end the day with very different results: the size, not the story, sets the money.",
        ],
      },
      {
        heading: "A useful habit",
        paragraphs: [
          "Before caring about a target, write down what one pip is worth on the position you intend to hold, and how many pips sit between the entry and the point where the idea is wrong. The product of those two numbers is the amount at risk.",
          "If that amount is uncomfortable, the position is too large. Changing the story does not change the arithmetic.",
        ],
      },
    ],
  },
  {
    slug: "market-sessions",
    level: "Intermediate",
    minutes: 6,
    title: "Sessions, and why New York is the reference day",
    summary:
      "How the trading day travels from Asia to London to New York, and what the New York session is in clock time.",
    sections: [
      {
        heading: "Three business days, one chart",
        paragraphs: [
          "Sydney and Tokyo carry the Asian morning. London brings the European banks and, with them, most of the day’s depth in the European pairs. New York overlaps London in the early US morning and then carries the afternoon alone.",
          "The overlap is often the busiest part of the day, because two centres are pricing the same market. “Often” is the right word. A calendar, a holiday, or a quiet data print can empty a session that looked important yesterday.",
        ],
      },
      {
        heading: "The New York clock",
        paragraphs: [
          "The New York session is generally treated as about 08:00 to 17:00 America/New_York. Daylight saving shifts the overlap with London by an hour on the European clock. Confirm the current local time rather than memorising a single GMT figure.",
          "The New York session is the centre of the live work. The schedule and the sessions themselves are on the YouTube channel.",
        ],
      },
      {
        heading: "Using a session without turning it into a rule",
        paragraphs: [
          "A session is a context: who is at work, which data is due, how wide the spread tends to be. It is not a strategy. Entering at 08:00 because the clock says so is still a guess.",
          "Read the calendar first. Scheduled data can reprice a pair in seconds, and the spread you saw a minute earlier may not be the spread you are filled on.",
        ],
      },
    ],
  },
  {
    slug: "reading-candlesticks",
    level: "Intermediate",
    minutes: 6,
    title: "Reading a candlestick without inventing a signal",
    summary:
      "Open, high, low, and close, and the limit of what a single candle can say.",
    sections: [
      {
        heading: "Four prices",
        paragraphs: [
          "A candlestick compresses a period into four numbers: the first trade, the last trade, the highest trade, and the lowest trade. The body is the distance from open to close. The wicks are the extremes beyond that body.",
          "A tall body means the period closed far from where it opened. A long wick means the market went somewhere and was rejected before the period ended. Both are descriptions of the past, not instructions.",
        ],
      },
      {
        heading: "What people overlay on top",
        paragraphs: [
          "Names such as hammer, engulfing, and doji are shorthand for those four prices. The shorthand is useful for talking about a chart. It becomes misleading when the name is treated as a reason to enter.",
          "The same shape means different things in a quiet Asian hour and in the minute after a US data print. Location, news, and the higher-timeframe direction all change the reading. The candle does not carry that context inside itself.",
        ],
      },
      {
        heading: "A disciplined use",
        paragraphs: [
          "Use candles to see where a period started, where it was rejected, and where it finished. Mark the level that would prove the idea wrong. Then size the trade from that distance, not from the hope attached to the pattern name.",
          "Screenshots of past candles, including any published by this community, are records of what already happened. They are study material. They are not a template that the next session is obliged to repeat.",
        ],
      },
    ],
  },
  {
    slug: "risk-and-position-size",
    level: "Advanced",
    minutes: 8,
    title: "Risk, leverage, and the only number that compounds",
    summary:
      "Why position size decides the outcome of a method, and how leverage changes the speed of a loss.",
    sections: [
      {
        heading: "Risk is a quantity",
        paragraphs: [
          "A trading idea is a hypothesis. The risk is the money that hypothesis can consume before you abandon it. Professionals write that number down first and derive the position from it. Amateurs choose the position because it looks meaningful, then discover the risk afterwards.",
          "A common study rule is to define a small fraction of the account that a single idea is allowed to lose, then place the stop where the idea is actually wrong, then calculate the size that makes those two facts agree. If the size is awkwardly small, the idea is too far from its invalidation, or the account is too small for that idea.",
        ],
      },
      {
        heading: "Leverage is a speed setting",
        paragraphs: [
          "Leverage does not improve the probability of being right. It changes how fast a move becomes a large percentage of the account. A one-percent move against a heavily leveraged position can erase a deposit. The platform will not wait for the original thesis to “play out” if the margin runs out.",
          "Stops are requests, not guarantees. In a fast market the fill can be beyond the stop. Planning as if the stop were a hard wall understates the risk. Planning with a smaller size is the practical answer.",
        ],
      },
      {
        heading: "Sequences, not single trades",
        paragraphs: [
          "Any method that has an edge still loses, often in clusters. The account has to be sized so that a cluster is a drawdown, not an ending. That is a mathematical requirement, not a motivational one.",
          "Historical profits, including client-submitted examples on this site, describe finished trades. They say nothing reliable about the next cluster. The risk disclosure is the standing version of that sentence.",
        ],
      },
    ],
  },
  {
    slug: "how-copy-trading-works",
    level: "Advanced",
    minutes: 7,
    title: "How copy trading works, and what it does not remove",
    summary:
      "The path from a source strategy to a connected account, and the reasons the two results can diverge.",
    sections: [
      {
        heading: "What is being copied",
        paragraphs: [
          "Copy trading links your account to a source strategy so that trades can be opened and closed in your account according to settings you choose. The stated minimum capital for this community’s copy offering is $2,000. You fund your own account.",
          "The system can place the trades for you. It cannot decide whether the risk fits your life, your timeline, or the amount you deposited. Those choices stay with the account holder.",
        ],
      },
      {
        heading: "Why the results are not identical",
        paragraphs: [
          "Two accounts copying the same source can diverge. The reasons are ordinary: a different broker’s spread, a different execution speed, a different balance, a different size multiplier, a trade rejected because of margin, or a connection that was off for an hour.",
          "A profitable month on a source statement is a historical record of that account. It is not a schedule for yours. Drawdowns travel through the copy link as readily as gains.",
        ],
      },
      {
        heading: "A sensible set of questions",
        paragraphs: [
          "Before connecting, ask what the maximum historical decline was, what size multiplier you intend to use, what happens if the connection drops, and how you will turn the copy off. If those answers are vague, leave the account unconnected.",
          "Wall Street Telugu can explain the joining steps. The explanation is not a warranty. Capital in a copied strategy is capital at risk, including the risk of losing all of it.",
        ],
      },
    ],
  },
];

export function getArticle(slug) {
  return articles.find((article) => article.slug === slug);
}
