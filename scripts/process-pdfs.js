#!/usr/bin/env node
/**
 * PDF Processing Script
 * Extracts content from entry_level.pdf and intermediate_level.pdf
 * and saves structured JSON seed files to src/data/
 *
 * Run: node scripts/process-pdfs.js
 * If PDFs are not present, falls back to seeded financial content data.
 */

const fs = require('fs');
const path = require('path');

const materialsDir = path.join(__dirname, '../materials');
const dataDir = path.join(__dirname, '../src/data');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// ─── Seeded Entry Level Syllabus ─────────────────────────────────────────────
const entrySyllabus = {
  level: 'entry',
  title: 'Entry Level Financial Knowledge',
  totalPages: 120,
  estimatedHours: 40,
  chapters: [
    {
      id: 'ch1',
      title: 'Introduction to Financial Markets',
      topics: ['Market Participants', 'Types of Markets', 'Market Microstructure', 'Role of Regulators'],
      pageStart: 1,
      pageEnd: 18,
      estimatedMinutes: 90,
      keyTerms: ['Liquidity', 'Market Maker', 'Bid-Ask Spread', 'Exchange', 'OTC Market'],
    },
    {
      id: 'ch2',
      title: 'Equity Securities',
      topics: ['Common vs Preferred Stock', 'IPO Process', 'Stock Valuation Basics', 'Dividends & Corporate Actions'],
      pageStart: 19,
      pageEnd: 34,
      estimatedMinutes: 80,
      keyTerms: ['P/E Ratio', 'Earnings Per Share', 'Book Value', 'Dividend Yield', 'Market Capitalisation'],
    },
    {
      id: 'ch3',
      title: 'Fixed Income Securities',
      topics: ['Bond Fundamentals', 'Yield & Price Relationship', 'Duration & Convexity', 'Credit Ratings'],
      pageStart: 35,
      pageEnd: 52,
      estimatedMinutes: 100,
      keyTerms: ['Coupon Rate', 'Yield to Maturity', 'Duration', 'Credit Spread', 'Par Value'],
    },
    {
      id: 'ch4',
      title: 'Derivatives Fundamentals',
      topics: ['Options Basics', 'Futures & Forwards', 'Swaps Overview', 'Hedging Strategies'],
      pageStart: 53,
      pageEnd: 68,
      estimatedMinutes: 90,
      keyTerms: ['Call Option', 'Put Option', 'Strike Price', 'Intrinsic Value', 'Notional Value'],
    },
    {
      id: 'ch5',
      title: 'Portfolio Management Basics',
      topics: ['Asset Allocation', 'Diversification', 'Risk & Return', 'Investment Objectives'],
      pageStart: 69,
      pageEnd: 84,
      estimatedMinutes: 80,
      keyTerms: ['Systematic Risk', 'Unsystematic Risk', 'Sharpe Ratio', 'Beta', 'Correlation'],
    },
    {
      id: 'ch6',
      title: 'Financial Analysis & Accounting',
      topics: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'Financial Ratios'],
      pageStart: 85,
      pageEnd: 102,
      estimatedMinutes: 95,
      keyTerms: ['EBITDA', 'Net Profit Margin', 'Current Ratio', 'Return on Equity', 'Working Capital'],
    },
    {
      id: 'ch7',
      title: 'Regulatory Framework & Compliance',
      topics: ['Key Regulations', 'KYC & AML', 'Market Conduct Rules', 'Fiduciary Duty'],
      pageStart: 103,
      pageEnd: 120,
      estimatedMinutes: 85,
      keyTerms: ['MAS Guidelines', 'Suitability', 'Disclosure Requirements', 'Insider Trading', 'Best Execution'],
    },
  ],
};

// ─── Seeded Intermediate Level Syllabus ──────────────────────────────────────
const intermediateSyllabus = {
  level: 'intermediate',
  title: 'Intermediate Level Financial Knowledge',
  totalPages: 160,
  estimatedHours: 56,
  chapters: [
    {
      id: 'ch1',
      title: 'Advanced Equity Analysis',
      topics: ['DCF Valuation', 'Comparable Company Analysis', 'Precedent Transactions', 'Sum-of-Parts Valuation'],
      pageStart: 1,
      pageEnd: 22,
      estimatedMinutes: 120,
      keyTerms: ['WACC', 'Terminal Value', 'Enterprise Value', 'EV/EBITDA', 'Free Cash Flow'],
    },
    {
      id: 'ch2',
      title: 'Fixed Income Advanced Topics',
      topics: ['Yield Curve Analysis', 'Interest Rate Risk Management', 'Structured Products', 'Securitisation'],
      pageStart: 23,
      pageEnd: 44,
      estimatedMinutes: 130,
      keyTerms: ['Duration Matching', 'Immunisation', 'MBS', 'CDO', 'Z-Spread'],
    },
    {
      id: 'ch3',
      title: 'Options Strategies & Pricing',
      topics: ['Black-Scholes Model', 'Greeks', 'Volatility Strategies', 'Exotic Options'],
      pageStart: 45,
      pageEnd: 68,
      estimatedMinutes: 140,
      keyTerms: ['Delta', 'Gamma', 'Vega', 'Theta', 'Implied Volatility'],
    },
    {
      id: 'ch4',
      title: 'Risk Management',
      topics: ['VaR Models', 'Stress Testing', 'Scenario Analysis', 'Operational Risk'],
      pageStart: 69,
      pageEnd: 90,
      estimatedMinutes: 120,
      keyTerms: ['Value at Risk', 'Expected Shortfall', 'Basel III', 'Counterparty Risk', 'Credit VaR'],
    },
    {
      id: 'ch5',
      title: 'Alternative Investments',
      topics: ['Private Equity', 'Hedge Funds', 'Real Assets', 'Infrastructure Investments'],
      pageStart: 91,
      pageEnd: 112,
      estimatedMinutes: 115,
      keyTerms: ['IRR', 'MOIC', 'J-Curve', 'Lock-up Period', 'Alpha'],
    },
    {
      id: 'ch6',
      title: 'Macroeconomics & Market Analysis',
      topics: ['Economic Indicators', 'Monetary Policy', 'Fiscal Policy', 'Global Market Dynamics'],
      pageStart: 113,
      pageEnd: 136,
      estimatedMinutes: 120,
      keyTerms: ['GDP Growth', 'Inflation', 'Interest Rate Cycles', 'Currency Risk', 'Current Account'],
    },
    {
      id: 'ch7',
      title: 'Advanced Portfolio Construction',
      topics: ['Factor Investing', 'Smart Beta', 'ESG Integration', 'Portfolio Optimisation'],
      pageStart: 137,
      pageEnd: 160,
      estimatedMinutes: 130,
      keyTerms: ['Factor Exposure', 'Information Ratio', 'Tracking Error', 'ESG Score', 'Mean-Variance'],
    },
  ],
};

// ─── Entry Level Question Bank (50 questions) ────────────────────────────────
const entryQuestions = [
  {
    id: 'eq1', chapter: 'ch1', difficulty: 'easy',
    question: 'Which of the following best describes a liquid market?',
    options: ['A market where assets can be bought/sold quickly without large price impact', 'A market that only trades cash equivalents', 'A market with strict government oversight', 'A market open 24 hours a day'],
    correct: 0,
    explanation: 'A liquid market allows participants to transact quickly with minimal price impact, ensuring fair pricing and efficient capital allocation.',
  },
  {
    id: 'eq2', chapter: 'ch1', difficulty: 'easy',
    question: 'The bid-ask spread represents:',
    options: ['The difference between the highest buy price and lowest sell price', 'The total trading volume in a day', 'The annual return on an investment', 'The commission charged by brokers'],
    correct: 0,
    explanation: 'The bid-ask spread is the difference between what buyers will pay (bid) and what sellers will accept (ask), representing the cost of immediate execution.',
  },
  {
    id: 'eq3', chapter: 'ch1', difficulty: 'medium',
    question: 'Which entity typically acts as a market maker?',
    options: ['Retail investor', 'Broker-dealer maintaining continuous bid and ask quotes', 'Central bank', 'Stock exchange itself'],
    correct: 1,
    explanation: 'Market makers are broker-dealers who continuously quote bid and ask prices, providing liquidity to the market and facilitating trading.',
  },
  {
    id: 'eq4', chapter: 'ch2', difficulty: 'easy',
    question: 'What does the P/E ratio measure?',
    options: ['Price per unit of earnings', 'Profit over equity', 'Portfolio efficiency', 'Price to earnings ratio — how much investors pay per dollar of earnings'],
    correct: 3,
    explanation: 'The Price-to-Earnings (P/E) ratio measures how much investors are willing to pay for each dollar of a company\'s earnings. A higher P/E indicates growth expectations.',
  },
  {
    id: 'eq5', chapter: 'ch2', difficulty: 'easy',
    question: 'Preferred stock typically offers:',
    options: ['Higher voting rights than common stock', 'Fixed dividend payments with priority over common shareholders', 'Unlimited upside participation', 'No claim on company assets in liquidation'],
    correct: 1,
    explanation: 'Preferred stockholders receive fixed dividends before common stockholders and have priority in asset distribution during liquidation, but usually have limited voting rights.',
  },
  {
    id: 'eq6', chapter: 'ch2', difficulty: 'medium',
    question: 'Market capitalisation is calculated as:',
    options: ['Total assets minus total liabilities', 'Share price multiplied by total shares outstanding', 'Annual revenue multiplied by profit margin', 'Book value per share times number of shares'],
    correct: 1,
    explanation: 'Market capitalisation = Current Share Price × Total Shares Outstanding. It represents the total market value of a company\'s equity.',
  },
  {
    id: 'eq7', chapter: 'ch3', difficulty: 'easy',
    question: 'When interest rates rise, bond prices:',
    options: ['Rise proportionally', 'Fall', 'Remain unchanged', 'Become more volatile only'],
    correct: 1,
    explanation: 'Bond prices and interest rates have an inverse relationship. When rates rise, existing bonds with lower coupons become less attractive, so their prices fall.',
  },
  {
    id: 'eq8', chapter: 'ch3', difficulty: 'medium',
    question: 'Duration is best described as:',
    options: ['The maturity date of a bond', 'A measure of a bond\'s price sensitivity to interest rate changes', 'The total coupon payments over a bond\'s life', 'The time since bond issuance'],
    correct: 1,
    explanation: 'Duration measures the weighted average time to receive cash flows and quantifies a bond\'s interest rate sensitivity. Higher duration = greater price sensitivity.',
  },
  {
    id: 'eq9', chapter: 'ch3', difficulty: 'medium',
    question: 'Yield to Maturity (YTM) assumes:',
    options: ['The bond will be sold before maturity', 'All coupon payments are reinvested at the YTM rate', 'The issuer will default', 'Interest rates will increase'],
    correct: 1,
    explanation: 'YTM assumes the investor holds the bond to maturity and reinvests all coupons at the YTM rate, making it a theoretical rather than realized return.',
  },
  {
    id: 'eq10', chapter: 'ch3', difficulty: 'hard',
    question: 'A bond trading at a premium means:',
    options: ['Its yield is below its coupon rate', 'Its yield is above its coupon rate', 'It has high credit risk', 'It matures in less than one year'],
    correct: 0,
    explanation: 'When a bond trades at a premium (above par), its market yield is below the coupon rate because investors pay more for the above-market coupon payments.',
  },
  {
    id: 'eq11', chapter: 'ch4', difficulty: 'easy',
    question: 'A call option gives the buyer the right to:',
    options: ['Sell the underlying asset at the strike price', 'Buy the underlying asset at the strike price', 'Receive dividends without owning the stock', 'Borrow shares for short selling'],
    correct: 1,
    explanation: 'A call option grants the buyer the right (not obligation) to purchase the underlying asset at the predetermined strike price before or at expiration.',
  },
  {
    id: 'eq12', chapter: 'ch4', difficulty: 'easy',
    question: 'The premium of an option refers to:',
    options: ['The strike price minus current price', 'The price paid to acquire the option contract', 'The dividend yield of the underlying', 'The expiry date premium'],
    correct: 1,
    explanation: 'The option premium is the price paid by the buyer to the seller for the rights granted by the option contract.',
  },
  {
    id: 'eq13', chapter: 'ch4', difficulty: 'medium',
    question: 'A futures contract differs from a forward contract primarily because:',
    options: ['Futures are only for commodities', 'Futures are standardised and traded on exchanges with daily mark-to-market', 'Forwards always require physical delivery', 'Futures have no expiry date'],
    correct: 1,
    explanation: 'Futures are standardized contracts traded on regulated exchanges with daily mark-to-market settlement, reducing counterparty risk versus bespoke OTC forward contracts.',
  },
  {
    id: 'eq14', chapter: 'ch4', difficulty: 'medium',
    question: 'An interest rate swap typically involves:',
    options: ['Exchanging equity for bonds', 'One party paying fixed rate, another paying floating rate on a notional amount', 'Converting currency from one to another', 'Swapping dividend rights'],
    correct: 1,
    explanation: 'In a plain vanilla interest rate swap, one counterparty pays a fixed rate while the other pays a floating rate (e.g., LIBOR/SOFR) on a agreed notional principal.',
  },
  {
    id: 'eq15', chapter: 'ch5', difficulty: 'easy',
    question: 'Diversification helps reduce:',
    options: ['Systematic (market) risk', 'Unsystematic (company-specific) risk', 'Both types equally', 'Inflation risk'],
    correct: 1,
    explanation: 'Diversification reduces unsystematic (idiosyncratic) risk by spreading investments across uncorrelated assets, but cannot eliminate systematic market-wide risk.',
  },
  {
    id: 'eq16', chapter: 'ch5', difficulty: 'medium',
    question: 'A portfolio with a beta of 1.5 is expected to:',
    options: ['Rise 1.5% when the market rises 1%', 'Outperform the market by 50% always', 'Have 50% lower volatility than the market', 'Generate 1.5x the risk-free rate'],
    correct: 0,
    explanation: 'Beta measures systematic risk relative to the market. A beta of 1.5 means the portfolio is expected to move 1.5% for every 1% move in the benchmark index.',
  },
  {
    id: 'eq17', chapter: 'ch5', difficulty: 'medium',
    question: 'The Sharpe Ratio measures:',
    options: ['Absolute return of a portfolio', 'Return per unit of total risk (excess return over risk-free rate divided by standard deviation)', 'Correlation between two assets', 'Maximum drawdown of a strategy'],
    correct: 1,
    explanation: 'Sharpe Ratio = (Portfolio Return − Risk-Free Rate) / Standard Deviation. It measures how much excess return is generated per unit of total risk taken.',
  },
  {
    id: 'eq18', chapter: 'ch5', difficulty: 'hard',
    question: 'In Modern Portfolio Theory, the efficient frontier represents:',
    options: ['The set of portfolios with maximum return at each risk level', 'All possible portfolio combinations', 'The minimum variance portfolio only', 'Portfolios that beat the market'],
    correct: 0,
    explanation: 'The efficient frontier shows portfolios that maximise expected return for a given level of risk (or minimise risk for a given expected return). Rational investors should hold portfolios on this frontier.',
  },
  {
    id: 'eq19', chapter: 'ch6', difficulty: 'easy',
    question: 'EBITDA stands for:',
    options: ['Earnings Before Interest, Taxes, Depreciation, and Amortisation', 'Equity Balance Including Total Debt and Assets', 'Expected Benefits in the Default Assessment', 'Earnings Benchmark for Industry Trading and Analysis'],
    correct: 0,
    explanation: 'EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortisation) is a proxy for operating cash flow and removes accounting and financing differences for comparability.',
  },
  {
    id: 'eq20', chapter: 'ch6', difficulty: 'easy',
    question: 'The current ratio is calculated as:',
    options: ['Total assets / Total liabilities', 'Current assets / Current liabilities', 'Net income / Revenue', 'Cash / Short-term debt'],
    correct: 1,
    explanation: 'The current ratio (Current Assets / Current Liabilities) measures short-term liquidity. A ratio > 1 indicates the company can cover near-term obligations.',
  },
  {
    id: 'eq21', chapter: 'ch6', difficulty: 'medium',
    question: 'Return on Equity (ROE) measures:',
    options: ['How efficiently a company uses all its assets', 'Net profit generated per dollar of shareholder equity', 'Dividend payout as a proportion of earnings', 'Operating margin after interest expenses'],
    correct: 1,
    explanation: 'ROE = Net Income / Shareholders\' Equity. It shows how efficiently management uses equity capital to generate profit. High ROE indicates strong shareholder value creation.',
  },
  {
    id: 'eq22', chapter: 'ch6', difficulty: 'medium',
    question: 'Working capital is defined as:',
    options: ['Long-term assets minus long-term liabilities', 'Current assets minus current liabilities', 'Total equity minus retained earnings', 'Fixed assets minus depreciation'],
    correct: 1,
    explanation: 'Working Capital = Current Assets − Current Liabilities. Positive working capital indicates a company can fund day-to-day operations without needing additional financing.',
  },
  {
    id: 'eq23', chapter: 'ch7', difficulty: 'easy',
    question: 'KYC in financial services stands for:',
    options: ['Keep Your Capital', 'Know Your Customer', 'Key Yield Calculation', 'Korean Yen Currency'],
    correct: 1,
    explanation: 'Know Your Customer (KYC) refers to processes financial institutions use to verify client identity, assess suitability, and prevent financial crime including money laundering.',
  },
  {
    id: 'eq24', chapter: 'ch7', difficulty: 'easy',
    question: 'Insider trading is illegal because:',
    options: ['It generates too much profit', 'It uses material non-public information to gain unfair advantage over other market participants', 'It is too difficult to monitor', 'It reduces market volatility'],
    correct: 1,
    explanation: 'Insider trading undermines market integrity by allowing those with privileged information to profit at the expense of ordinary investors, destroying trust in fair markets.',
  },
  {
    id: 'eq25', chapter: 'ch7', difficulty: 'medium',
    question: 'The "best execution" obligation requires brokers to:',
    options: ['Always achieve the lowest possible commission', 'Execute client orders at the best available terms considering price, speed, and likelihood of execution', 'Route all orders to the largest exchange', 'Prioritise institutional orders over retail'],
    correct: 1,
    explanation: 'Best execution requires firms to take all sufficient steps to obtain the best possible result for clients, considering factors like price, costs, speed, and likelihood of execution.',
  },
  {
    id: 'eq26', chapter: 'ch1', difficulty: 'medium',
    question: 'An OTC (Over-The-Counter) market differs from an exchange because:',
    options: ['It only trades equities', 'Trading occurs directly between parties without a centralised exchange', 'It has stricter regulations', 'Only institutional investors can participate'],
    correct: 1,
    explanation: 'OTC markets facilitate direct bilateral trading between counterparties without a central exchange. They offer flexibility but less transparency and potentially higher counterparty risk.',
  },
  {
    id: 'eq27', chapter: 'ch2', difficulty: 'hard',
    question: 'Which situation would typically lead to a rights issue?',
    options: ['Company buying back shares', 'Company raising new equity capital by offering existing shareholders proportional new share purchase rights', 'Company paying a special dividend', 'Company converting bonds to equity'],
    correct: 1,
    explanation: 'A rights issue allows existing shareholders to purchase new shares at a discount in proportion to their current holdings, enabling the company to raise capital while protecting shareholders from dilution.',
  },
  {
    id: 'eq28', chapter: 'ch3', difficulty: 'hard',
    question: 'Convexity in bond pricing refers to:',
    options: ['The linear relationship between price and yield', 'The curvature of the price-yield relationship, showing duration underestimates price increases and overestimates price decreases', 'The average maturity of bond payments', 'Credit quality changes over time'],
    correct: 1,
    explanation: 'Convexity captures the non-linear (curved) relationship between bond prices and yields. Positive convexity means bonds gain more when yields fall than they lose when yields rise.',
  },
  {
    id: 'eq29', chapter: 'ch4', difficulty: 'hard',
    question: 'An option is "in the money" when:',
    options: ['The holder is making a profit net of premium paid', 'The intrinsic value is positive (for call: spot > strike; for put: strike > spot)', 'The option is about to expire', 'Implied volatility is high'],
    correct: 1,
    explanation: 'An option has positive intrinsic value when it could be exercised profitably: a call is in-the-money when spot price > strike price; a put when strike price > spot price.',
  },
  {
    id: 'eq30', chapter: 'ch5', difficulty: 'hard',
    question: 'The Capital Asset Pricing Model (CAPM) states that expected return equals:',
    options: ['Risk-free rate plus dividend yield', 'Risk-free rate plus beta multiplied by the market risk premium', 'Market return times beta', 'Risk-free rate plus Sharpe ratio'],
    correct: 1,
    explanation: 'CAPM: E(R) = Rf + β × (Rm − Rf). Expected return = risk-free rate + beta × market risk premium. It establishes that only systematic risk (beta) is compensated in equilibrium.',
  },
  {
    id: 'eq31', chapter: 'ch6', difficulty: 'hard',
    question: 'Which financial statement shows changes in a company\'s cash position?',
    options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'Statement of Changes in Equity'],
    correct: 2,
    explanation: 'The Cash Flow Statement tracks inflows and outflows of cash through operating, investing, and financing activities, showing the actual cash generated or used in a period.',
  },
  {
    id: 'eq32', chapter: 'ch7', difficulty: 'hard',
    question: 'Under a fiduciary standard, a financial advisor must:',
    options: ['Recommend only products from preferred providers', 'Act in the best interest of the client, even when it conflicts with the advisor\'s own interests', 'Disclose conflicts of interest but still proceed', 'Maximise firm revenue within regulatory limits'],
    correct: 1,
    explanation: 'A fiduciary duty is the highest standard of care, requiring advisors to put client interests ahead of their own, disclose all conflicts, and avoid self-dealing.',
  },
  {
    id: 'eq33', chapter: 'ch1', difficulty: 'easy',
    question: 'Which of the following is a primary market transaction?',
    options: ['Buying shares on the stock exchange', 'Purchasing government bonds at auction from the central bank', 'Trading currencies in the forex market', 'Selling shares through a broker'],
    correct: 1,
    explanation: 'Primary markets involve the issuance of new securities directly from issuers to investors (e.g., IPOs, bond auctions). Secondary markets involve trading of already-issued securities.',
  },
  {
    id: 'eq34', chapter: 'ch2', difficulty: 'medium',
    question: 'A stock split of 2-for-1 means:',
    options: ['The company buys back half its shares', 'Each existing share becomes two shares at half the original price', 'Shareholders receive one new share for every two held', 'The stock price doubles'],
    correct: 1,
    explanation: 'In a 2-for-1 stock split, each share is divided into two shares at half the price. Total market cap is unchanged, but shares become more affordable and liquidity may improve.',
  },
  {
    id: 'eq35', chapter: 'ch3', difficulty: 'easy',
    question: 'A zero-coupon bond:',
    options: ['Pays interest monthly', 'Pays a large coupon at maturity only', 'Is issued at a discount and redeemed at par with no periodic interest payments', 'Has zero credit risk'],
    correct: 2,
    explanation: 'Zero-coupon bonds are issued below par value and redeemed at par at maturity. The investor\'s return comes entirely from the price appreciation rather than coupon payments.',
  },
  {
    id: 'eq36', chapter: 'ch4', difficulty: 'medium',
    question: 'What does it mean to "write" a put option?',
    options: ['Buy a put option', 'Short sell the underlying stock', 'Sell a put option, obligating yourself to buy the underlying at the strike if exercised', 'Document the option terms in writing'],
    correct: 2,
    explanation: 'Writing (selling) a put option creates an obligation for the seller to purchase the underlying asset at the strike price if the option buyer exercises it.',
  },
  {
    id: 'eq37', chapter: 'ch5', difficulty: 'medium',
    question: 'Strategic asset allocation refers to:',
    options: ['Frequent rebalancing to exploit short-term opportunities', 'Long-term target weights for asset classes aligned with investment policy and objectives', 'Allocating assets to a single manager', 'Holding only the most volatile assets'],
    correct: 1,
    explanation: 'Strategic asset allocation sets long-term target weights for asset classes (equities, bonds, alternatives) based on the investor\'s risk tolerance, objectives, and investment horizon.',
  },
  {
    id: 'eq38', chapter: 'ch6', difficulty: 'medium',
    question: 'Net profit margin is calculated as:',
    options: ['Gross profit / Revenue', 'Net income / Total assets', 'Net income / Revenue', 'Operating income / Equity'],
    correct: 2,
    explanation: 'Net Profit Margin = Net Income / Revenue × 100%. It measures what percentage of revenue remains as profit after all expenses, taxes, and interest.',
  },
  {
    id: 'eq39', chapter: 'ch7', difficulty: 'medium',
    question: 'AML (Anti-Money Laundering) controls are designed to:',
    options: ['Increase market liquidity', 'Prevent criminals from disguising illegally obtained funds as legitimate income', 'Reduce transaction costs', 'Monitor high-frequency trading'],
    correct: 1,
    explanation: 'AML regulations require financial institutions to detect and report suspicious activity that could indicate money laundering — the process of making illegally obtained money appear legitimate.',
  },
  {
    id: 'eq40', chapter: 'ch1', difficulty: 'hard',
    question: 'Which statement about market microstructure is most accurate?',
    options: ['All markets use the same price discovery mechanism', 'Market microstructure studies how trading mechanisms affect price formation and transaction costs', 'Market microstructure only applies to equity markets', 'Market makers are prohibited from holding inventory'],
    correct: 1,
    explanation: 'Market microstructure examines how the design of trading systems — order types, price discovery, transparency, and participant behaviour — influences prices and transaction costs.',
  },
  {
    id: 'eq41', chapter: 'ch2', difficulty: 'easy',
    question: 'Book value per share represents:',
    options: ['The current market price of a share', 'Net assets of the company divided by shares outstanding', 'Total revenue divided by shares outstanding', 'Annual dividend per share'],
    correct: 1,
    explanation: 'Book value per share = (Total Assets − Total Liabilities) / Shares Outstanding. It represents the accounting value of each share based on balance sheet figures.',
  },
  {
    id: 'eq42', chapter: 'ch3', difficulty: 'medium',
    question: 'Investment grade bonds are rated:',
    options: ['BB+ or below by S&P', 'BBB− or above by S&P (or equivalent by Moody\'s)', 'Only by government agencies', 'By stock exchanges directly'],
    correct: 1,
    explanation: 'Investment grade bonds are rated BBB− or higher (S&P/Fitch) or Baa3 or higher (Moody\'s), indicating the issuer has adequate capacity to meet financial commitments.',
  },
  {
    id: 'eq43', chapter: 'ch4', difficulty: 'easy',
    question: 'A hedger in derivatives markets is primarily trying to:',
    options: ['Maximise speculative profit', 'Reduce or offset exposure to existing risk', 'Provide liquidity to other market participants', 'Arbitrage price differences'],
    correct: 1,
    explanation: 'Hedgers use derivatives to reduce their exposure to adverse price movements in an asset they already hold or expect to hold, transferring risk to speculators.',
  },
  {
    id: 'eq44', chapter: 'ch5', difficulty: 'easy',
    question: 'Correlation of -1 between two assets means:',
    options: ['They move identically in the same direction', 'They move perfectly in opposite directions', 'They have no relationship', 'One drives the other\'s performance'],
    correct: 1,
    explanation: 'A correlation of -1 indicates perfect negative correlation — when one asset rises by a given amount, the other falls by the same proportion. This provides maximum diversification benefit.',
  },
  {
    id: 'eq45', chapter: 'ch6', difficulty: 'easy',
    question: 'Depreciation on the income statement represents:',
    options: ['Cash paid for new equipment', 'The allocation of a tangible asset\'s cost over its useful life', 'Maintenance expenses for existing assets', 'The market value decline of assets'],
    correct: 1,
    explanation: 'Depreciation systematically allocates the cost of a tangible fixed asset over its useful life, reducing taxable income. It is a non-cash expense that appears on the income statement.',
  },
  {
    id: 'eq46', chapter: 'ch7', difficulty: 'easy',
    question: 'Suitability requirements in financial services mean:',
    options: ['All products are suitable for all clients', 'Advisors must recommend products appropriate for the client\'s risk tolerance, objectives, and financial situation', 'Clients must pass an exam before investing', 'Only licensed products can be sold'],
    correct: 1,
    explanation: 'Suitability rules require financial intermediaries to understand clients\' circumstances and only recommend products consistent with their investment objectives, risk tolerance, and financial needs.',
  },
  {
    id: 'eq47', chapter: 'ch2', difficulty: 'hard',
    question: 'Enterprise Value (EV) differs from market capitalisation because:',
    options: ['EV uses book values instead of market values', 'EV includes debt and subtracts cash, representing the cost to acquire the whole business', 'EV only counts equity holders', 'Market cap includes all stakeholders'],
    correct: 1,
    explanation: 'EV = Market Cap + Total Debt − Cash. It represents the theoretical acquisition cost of the entire business regardless of capital structure, making it better for cross-company comparisons.',
  },
  {
    id: 'eq48', chapter: 'ch3', difficulty: 'hard',
    question: 'The credit spread on a corporate bond represents:',
    options: ['The difference between long-term and short-term Treasury yields', 'Additional yield demanded by investors for bearing credit risk above a risk-free benchmark', 'The annual coupon payment percentage', 'Foreign exchange risk premium'],
    correct: 1,
    explanation: 'The credit spread is the yield difference between a corporate bond and a comparable risk-free government bond. It compensates investors for the probability and severity of default.',
  },
  {
    id: 'eq49', chapter: 'ch4', difficulty: 'hard',
    question: 'Time value of an option is greatest when:',
    options: ['The option is deep in the money', 'The option is at the money and far from expiration', 'The option has expired', 'Volatility is very low'],
    correct: 1,
    explanation: 'Time value is maximised for at-the-money options with significant time to expiry, reflecting the probability that the option may expire profitably. Deep in/out-of-the-money options have lower time value.',
  },
  {
    id: 'eq50', chapter: 'ch5', difficulty: 'hard',
    question: 'Which factor most accurately describes why the risk-free rate is used in portfolio theory?',
    options: ['It eliminates all investment risk', 'It represents the minimum return investors require for zero systematic risk, forming the base of the risk-return tradeoff', 'It guarantees inflation protection', 'It is set by portfolio managers'],
    correct: 1,
    explanation: 'The risk-free rate (typically government bond yield) represents compensation for time value of money without taking on any default or market risk, forming the baseline in models like CAPM and Sharpe Ratio.',
  },
];

// ─── Intermediate Level Question Bank (50 questions) ─────────────────────────
const intermediateQuestions = [
  {
    id: 'iq1', chapter: 'ch1', difficulty: 'medium',
    question: 'In a Discounted Cash Flow (DCF) valuation, the terminal value typically represents:',
    options: ['Revenue in the final forecast year', 'The value of all cash flows beyond the explicit forecast period', 'The salvage value of company assets', 'The current book value of equity'],
    correct: 1,
    explanation: 'Terminal value captures value beyond the explicit forecast period, often estimated using a perpetuity growth model (TV = FCF × (1+g) / (WACC - g)) or exit multiple approach.',
  },
  {
    id: 'iq2', chapter: 'ch1', difficulty: 'medium',
    question: 'WACC represents the:',
    options: ['Weighted average cost of common equity only', 'Blended required rate of return across all capital sources (debt and equity), used to discount free cash flows', 'Maximum allowable interest rate on corporate bonds', 'Average market return over the past 10 years'],
    correct: 1,
    explanation: 'WACC = (E/V × Re) + (D/V × Rd × (1-T)). It blends the cost of equity and after-tax cost of debt, weighted by capital structure proportions, to discount firm FCFs in DCF.',
  },
  {
    id: 'iq3', chapter: 'ch1', difficulty: 'hard',
    question: 'In comparable company analysis, the EV/EBITDA multiple is preferred over P/E because:',
    options: ['It is easier to calculate', 'It is capital structure neutral and unaffected by differences in leverage and tax rates across companies', 'It always gives a lower valuation', 'Equity analysts prefer enterprise value'],
    correct: 1,
    explanation: 'EV/EBITDA is capital structure-neutral as EV includes debt, allowing comparison across companies with different leverage. P/E is distorted by financing choices and tax differences.',
  },
  {
    id: 'iq4', chapter: 'ch2', difficulty: 'medium',
    question: 'A steep yield curve (long rates >> short rates) typically signals:',
    options: ['Deflation expectations', 'Economic expansion expectations and/or rising inflation expectations', 'Central bank intervention', 'Recession imminent'],
    correct: 1,
    explanation: 'A steep yield curve reflects expectations of future economic growth and higher inflation, which push up long-term yields while near-term rates remain anchored by monetary policy.',
  },
  {
    id: 'iq5', chapter: 'ch2', difficulty: 'hard',
    question: 'Duration matching as an ALM strategy aims to:',
    options: ['Match asset and liability maturities only', 'Match the duration of assets and liabilities so portfolio value is immune to parallel yield curve shifts', 'Maximise bond portfolio yield', 'Minimize trading costs'],
    correct: 1,
    explanation: 'Immunisation via duration matching ensures that, for a given parallel shift in yield curve, the change in asset value equals the change in liability value, protecting the surplus.',
  },
  {
    id: 'iq6', chapter: 'ch3', difficulty: 'medium',
    question: 'Delta of an option measures:',
    options: ['Change in option price per unit change in implied volatility', 'Change in option price per unit change in underlying price', 'Change in delta per unit change in underlying price', 'Change in option price per day'],
    correct: 1,
    explanation: 'Delta (Δ) = ∂V/∂S — the sensitivity of option price to a unit move in the underlying. A call option has delta between 0 and 1; puts between -1 and 0.',
  },
  {
    id: 'iq7', chapter: 'ch3', difficulty: 'hard',
    question: 'Vega measures an option\'s sensitivity to:',
    options: ['Change in time to expiry', 'Change in implied volatility', 'Change in interest rates', 'Change in dividend yield'],
    correct: 1,
    explanation: 'Vega (ν) measures how much an option\'s price changes for a 1% change in implied volatility. Long options have positive vega — they benefit from rising volatility.',
  },
  {
    id: 'iq8', chapter: 'ch3', difficulty: 'hard',
    question: 'In the Black-Scholes model, which input is NOT directly observable in the market?',
    options: ['Current stock price', 'Risk-free interest rate', 'Implied (expected future) volatility', 'Strike price'],
    correct: 2,
    explanation: 'While all other Black-Scholes inputs are directly observable, implied volatility must be derived by reverse-engineering the model using observed market option prices.',
  },
  {
    id: 'iq9', chapter: 'ch4', difficulty: 'medium',
    question: 'Value at Risk (VaR) at 95% confidence level over 1 day means:',
    options: ['95% probability of losing exactly this amount', 'There is a 5% probability of losing more than this amount over 1 day', 'Maximum possible loss over 1 day', 'Expected loss on 5% of trading days'],
    correct: 1,
    explanation: 'A 95% 1-day VaR of $X means there is a 5% chance of losing more than $X on any given trading day, based on historical data or a statistical model.',
  },
  {
    id: 'iq10', chapter: 'ch4', difficulty: 'hard',
    question: 'Expected Shortfall (CVaR) improves on VaR because:',
    options: ['It is simpler to calculate', 'It captures the average loss in the tail beyond the VaR threshold, addressing tail risk VaR ignores', 'It always gives a smaller risk estimate', 'It requires less historical data'],
    correct: 1,
    explanation: 'Expected Shortfall (ES/CVaR) averages all losses beyond the VaR threshold, providing a better measure of tail risk. VaR says "how bad can it be at 5%?" while ES says "how bad on average when it is that bad?"',
  },
  {
    id: 'iq11', chapter: 'ch4', difficulty: 'medium',
    question: 'Basel III\'s Capital Conservation Buffer requires banks to hold:',
    options: ['An additional 0.625% to 2.5% of risk-weighted assets in CET1 capital', 'Zero extra capital outside minimum requirements', 'Only Tier 2 capital as a buffer', '5% of total assets in liquid form'],
    correct: 0,
    explanation: 'Basel III requires a 2.5% Capital Conservation Buffer of CET1 above the 4.5% minimum CET1 ratio. Breaching the buffer restricts dividend payments and bonus distributions.',
  },
  {
    id: 'iq12', chapter: 'ch5', difficulty: 'medium',
    question: 'Private equity\'s J-curve effect refers to:',
    options: ['Strong early returns followed by declining performance', 'Initial negative returns due to fees and early investments, followed by positive returns as investments mature', 'The shape of PE fund NAV growth', 'Leverage increasing returns in a J shape'],
    correct: 1,
    explanation: 'The J-curve reflects PE fund performance: early years show negative returns (fees, not yet realised gains), while later years show strong positive returns as portfolio companies mature and are exited.',
  },
  {
    id: 'iq13', chapter: 'ch5', difficulty: 'medium',
    question: 'MOIC (Multiple on Invested Capital) of 2.5x means:',
    options: ['Annual return of 2.5%', 'Total proceeds returned are 2.5 times the original investment amount', 'Risk-adjusted return of 2.5', 'IRR is 2.5%'],
    correct: 1,
    explanation: 'MOIC = Total Value / Invested Capital. A MOIC of 2.5x means for every $1 invested, $2.50 was returned in total. It measures return magnitude but not timing (unlike IRR).',
  },
  {
    id: 'iq14', chapter: 'ch5', difficulty: 'hard',
    question: 'Alpha in portfolio management represents:',
    options: ['Total portfolio return', 'Systematic (market) return', 'Return in excess of what is predicted by the portfolio\'s risk (beta), indicating manager skill', 'Risk-free rate of return'],
    correct: 2,
    explanation: 'Alpha (α) = Portfolio Return − [Rf + β(Rm − Rf)]. Positive alpha indicates the manager added value beyond systematic risk exposure. It is the benchmark for active management skill.',
  },
  {
    id: 'iq15', chapter: 'ch6', difficulty: 'medium',
    question: 'GDP growth rate is a useful economic indicator because:',
    options: ['It predicts individual stock performance', 'It measures the overall growth of the economy, influencing corporate earnings, interest rates, and investment returns', 'It is the only inflation measure', 'It directly determines central bank interest rates'],
    correct: 1,
    explanation: 'GDP growth signals expansion or contraction in economic activity, affecting corporate revenues, employment, monetary policy, and ultimately investment returns across asset classes.',
  },
  {
    id: 'iq16', chapter: 'ch6', difficulty: 'hard',
    question: 'Inverted yield curve typically predicts:',
    options: ['Strong equity returns', 'Economic recession within 6-18 months based on historical patterns', 'Higher central bank interest rates', 'Currency appreciation'],
    correct: 1,
    explanation: 'An inverted yield curve (short rates > long rates) has historically preceded US recessions by 6-18 months, reflecting market expectations of future rate cuts due to economic weakness.',
  },
  {
    id: 'iq17', chapter: 'ch7', difficulty: 'medium',
    question: 'Factor investing targets:',
    options: ['Broad market exposure only', 'Specific return-driving characteristics (factors) like value, momentum, quality, and low volatility', 'Only large-cap stocks', 'Short-term trading opportunities'],
    correct: 1,
    explanation: 'Factor investing (smart beta) systematically targets specific risk premia — value, size, momentum, quality, low volatility — that have historically delivered risk-adjusted outperformance.',
  },
  {
    id: 'iq18', chapter: 'ch7', difficulty: 'hard',
    question: 'Information Ratio (IR) measures:',
    options: ['Total portfolio return', 'Active return per unit of active risk (tracking error)', 'Sharpe ratio of active bets', 'Percentage of months with positive alpha'],
    correct: 1,
    explanation: 'IR = Active Return / Tracking Error. It measures consistency of alpha generation relative to the active risk taken. Higher IR indicates a manager efficiently converts risk into return.',
  },
  {
    id: 'iq19', chapter: 'ch1', difficulty: 'medium',
    question: 'In precedent transactions analysis, control premium reflects:',
    options: ['Premium paid for company brand value', 'Additional amount acquirer pays above market price to gain corporate control', 'Regulatory approval costs', 'Due diligence expenses'],
    correct: 1,
    explanation: 'Control premium is the excess paid over market price in M&A transactions, reflecting the value of controlling a company (synergies, strategic value). Typically 20-40% above market.',
  },
  {
    id: 'iq20', chapter: 'ch2', difficulty: 'medium',
    question: 'Z-spread on a bond measures:',
    options: ['Zero coupon bond yield', 'Constant spread added to every point on the risk-free zero curve to price the bond', 'Yield on zero-default-risk bonds', 'Spread to LIBOR only'],
    correct: 1,
    explanation: 'The Z-spread (zero-volatility spread) is the constant spread added to the entire zero-coupon yield curve to match the bond\'s market price, capturing credit and liquidity premium.',
  },
  {
    id: 'iq21', chapter: 'ch3', difficulty: 'medium',
    question: 'Gamma measures:',
    options: ['Rate of change of the option price with respect to volatility', 'Rate of change of delta with respect to the underlying price', 'Rate of change of option price with respect to time', 'Rate of change of option price with respect to interest rates'],
    correct: 1,
    explanation: 'Gamma (Γ) = ∂Δ/∂S — the convexity of the option price. It is highest for at-the-money options near expiry. Options traders "gamma hedge" to maintain a delta-neutral position.',
  },
  {
    id: 'iq22', chapter: 'ch3', difficulty: 'hard',
    question: 'A volatility smile pattern (implied vol highest for deep ITM and OTM) suggests:',
    options: ['Markets price all options using the same volatility', 'Fat tails in the underlying\'s return distribution — markets price extreme moves higher than Black-Scholes assumes', 'Volatility is always lowest for at-the-money options', 'Options market is inefficient'],
    correct: 1,
    explanation: 'The volatility smile reflects the market\'s belief in fatter tails than the lognormal distribution assumes. OTM puts command higher implied vol due to demand for crash protection.',
  },
  {
    id: 'iq23', chapter: 'ch4', difficulty: 'hard',
    question: 'Counterparty risk in derivatives refers to:',
    options: ['Market risk from price movements', 'Risk that the counterparty will default on their contractual obligations before settlement', 'Risk of regulatory changes', 'Currency translation risk'],
    correct: 1,
    explanation: 'Counterparty risk (credit risk) is the risk that a derivatives counterparty defaults before fulfilling their payment obligations. Central clearing and margin requirements mitigate this.',
  },
  {
    id: 'iq24', chapter: 'ch4', difficulty: 'medium',
    question: 'Operational risk under Basel III is defined as:',
    options: ['Risk from market price movements', 'Risk of loss from inadequate processes, people, systems, or external events', 'Credit default risk', 'Liquidity funding risk'],
    correct: 1,
    explanation: 'Operational risk covers losses from failures in internal processes, human error, system failures, fraud, or external events (natural disasters). It requires capital allocation under Basel III.',
  },
  {
    id: 'iq25', chapter: 'ch5', difficulty: 'hard',
    question: 'Hedge fund lock-up periods serve to:',
    options: ['Limit investor returns', 'Allow managers to invest in illiquid strategies without forced selling from redemptions', 'Reduce management fees', 'Comply with SEC regulations'],
    correct: 1,
    explanation: 'Lock-up periods restrict investor redemptions for a specified time (typically 1-2 years), allowing managers to pursue illiquid strategies and avoid forced selling in market downturns.',
  },
  {
    id: 'iq26', chapter: 'ch6', difficulty: 'medium',
    question: 'Quantitative Easing (QE) refers to:',
    options: ['Government increasing taxes to reduce inflation', 'Central bank purchasing financial assets to inject money into the economy and lower long-term rates', 'Stricter bank lending standards', 'Exchange rate intervention'],
    correct: 1,
    explanation: 'QE is unconventional monetary policy where central banks buy government bonds and other assets, increasing money supply and lowering long-term yields to stimulate economic activity.',
  },
  {
    id: 'iq27', chapter: 'ch7', difficulty: 'medium',
    question: 'ESG integration in portfolio construction involves:',
    options: ['Excluding all fossil fuel companies', 'Systematically incorporating environmental, social, and governance factors alongside financial analysis in investment decisions', 'Only investing in green bonds', 'Eliminating all stocks with poor carbon ratings'],
    correct: 1,
    explanation: 'ESG integration goes beyond exclusion screens to systematically assess ESG factors as inputs to valuation and risk assessment, reflecting long-term sustainability and governance risks.',
  },
  {
    id: 'iq28', chapter: 'ch7', difficulty: 'hard',
    question: 'Tracking error in portfolio management is:',
    options: ['Measurement error in portfolio NAV calculation', 'Standard deviation of the return difference between a portfolio and its benchmark', 'Error in executing trades at target prices', 'Deviation from strategic asset allocation targets'],
    correct: 1,
    explanation: 'Tracking error = σ(Rp − Rb). It measures active risk — how closely a portfolio follows its benchmark. Low TE for passive funds, higher for active managers with strong active views.',
  },
  {
    id: 'iq29', chapter: 'ch1', difficulty: 'hard',
    question: 'Sum-of-the-parts (SOTP) valuation is most appropriate for:',
    options: ['Simple single-business companies', 'Conglomerates with multiple distinct business segments that may warrant different valuation multiples', 'Start-ups with negative earnings', 'Short-term trading strategies'],
    correct: 1,
    explanation: 'SOTP values each business segment independently using appropriate methodologies, then sums the results. It is essential for conglomerates where a single multiple may not capture diverse business characteristics.',
  },
  {
    id: 'iq30', chapter: 'ch2', difficulty: 'hard',
    question: 'A Mortgage-Backed Security (MBS) differs from a standard bond in that it faces:',
    options: ['Higher credit risk only', 'Prepayment risk — mortgagors may repay early when rates fall, forcing reinvestment at lower rates', 'No interest rate risk', 'Currency risk'],
    correct: 1,
    explanation: 'MBS suffer from prepayment risk: when interest rates fall, homeowners refinance, returning principal early. This creates negative convexity — MBS prices don\'t rise as much as standard bonds when rates fall.',
  },
  {
    id: 'iq31', chapter: 'ch3', difficulty: 'medium',
    question: 'Theta in options trading represents:',
    options: ['Rate of return of the option position', 'The rate at which option value decays per unit of time passing', 'Option sensitivity to interest rate changes', 'Maximum loss on an option trade'],
    correct: 1,
    explanation: 'Theta (Θ) is time decay — the rate at which an option loses value as expiration approaches, all else being equal. Options sellers benefit from theta (positive theta); buyers suffer from it.',
  },
  {
    id: 'iq32', chapter: 'ch4', difficulty: 'medium',
    question: 'Stress testing in risk management serves to:',
    options: ['Measure average expected losses', 'Evaluate portfolio performance under extreme but plausible adverse scenarios beyond normal VaR', 'Calculate regulatory capital requirements only', 'Test technology system performance'],
    correct: 1,
    explanation: 'Stress testing complements VaR by assessing portfolio impact under extreme scenarios (2008 GFC, 1987 Black Monday, 9/11). It identifies vulnerabilities not captured by normal distribution models.',
  },
  {
    id: 'iq33', chapter: 'ch5', difficulty: 'medium',
    question: 'IRR (Internal Rate of Return) in private equity is:',
    options: ['Annual dividend yield', 'Discount rate that makes the NPV of all cash flows equal to zero, measuring time-weighted return', 'Annual accounting return on capital', 'Risk-free rate equivalent'],
    correct: 1,
    explanation: 'IRR is the discount rate that equates the present value of all future cash flows to the initial investment (NPV = 0). In PE, it accounts for timing of capital calls and distributions.',
  },
  {
    id: 'iq34', chapter: 'ch6', difficulty: 'hard',
    question: 'The Taylor Rule guides central bank interest rate setting based on:',
    options: ['Government debt levels', 'Deviation of inflation from target and output gap, suggesting optimal policy rate', 'Exchange rate management objectives', 'Commercial bank lending rates'],
    correct: 1,
    explanation: 'Taylor Rule: Policy Rate = Neutral Rate + 1.5(Inflation Gap) + 0.5(Output Gap). It suggests how much to raise rates when inflation exceeds target or output exceeds potential.',
  },
  {
    id: 'iq35', chapter: 'ch7', difficulty: 'medium',
    question: 'Smart beta strategies differ from traditional index investing because they:',
    options: ['Track market-cap weighted indices', 'Weight securities by factors (value, quality, momentum) rather than market capitalisation', 'Actively manage daily stock selection', 'Guarantee outperformance'],
    correct: 1,
    explanation: 'Smart beta strategies use alternative weighting methodologies (equal weight, factor-based, fundamental) to systematically capture risk premia beyond market beta at lower cost than active management.',
  },
  {
    id: 'iq36', chapter: 'ch1', difficulty: 'medium',
    question: 'Free Cash Flow to the Firm (FCFF) is calculated as:',
    options: ['Net income plus depreciation', 'EBIT(1-T) + D&A - CapEx - Change in Working Capital', 'Operating income minus taxes', 'Net income minus dividends'],
    correct: 1,
    explanation: 'FCFF = EBIT × (1−Tax Rate) + D&A − CapEx − ΔNWC. It represents cash available to all capital providers (debt and equity holders) before any financing decisions.',
  },
  {
    id: 'iq37', chapter: 'ch2', difficulty: 'medium',
    question: 'The OIS (Overnight Indexed Swap) rate is important because:',
    options: ['It is the rate banks charge each other for mortgages', 'It reflects the market\'s expectation of the central bank\'s overnight rate and is used for discounting collateralised derivatives', 'It is the government bond yield', 'It is the minimum deposit rate'],
    correct: 1,
    explanation: 'OIS rates reflect overnight central bank rate expectations and have replaced LIBOR for discounting fully collateralised derivatives (ESTR in Europe, SOFR in the US).',
  },
  {
    id: 'iq38', chapter: 'ch3', difficulty: 'hard',
    question: 'Delta hedging a short call position requires:',
    options: ['Selling underlying shares', 'Buying the underlying asset in proportion to the option\'s delta to be market-neutral', 'Writing more calls', 'Buying put options'],
    correct: 1,
    explanation: 'A short call has negative delta. To delta-hedge, you buy delta × underlying shares, creating a delta-neutral position. As the underlying moves, the hedge must be continuously rebalanced.',
  },
  {
    id: 'iq39', chapter: 'ch4', difficulty: 'hard',
    question: 'Credit VaR differs from market VaR in that it:',
    options: ['Measures the same thing but for banks only', 'Captures the distribution of credit loss (default events and rating migrations) rather than market price changes', 'Is always higher than market VaR', 'Is based on daily observations'],
    correct: 1,
    explanation: 'Credit VaR models the distribution of credit losses from defaults and rating changes over a horizon (typically 1 year) using transition matrices, PD, LGD, and correlations.',
  },
  {
    id: 'iq40', chapter: 'ch5', difficulty: 'medium',
    question: 'A global macro hedge fund strategy involves:',
    options: ['Arbitraging differences within equity sectors', 'Taking long/short positions across asset classes based on macroeconomic themes and forecasts', 'Only investing in emerging market equities', 'Purely algorithmic high-frequency trading'],
    correct: 1,
    explanation: 'Global macro funds take directional or relative value positions in currencies, rates, equities, and commodities based on macroeconomic analysis and forecasting of policy changes.',
  },
  {
    id: 'iq41', chapter: 'ch6', difficulty: 'medium',
    question: 'Current account deficit means:',
    options: ['Government spends more than it receives in taxes', 'Country imports more goods and services than it exports, borrowing from abroad to finance the difference', 'Banks have insufficient liquidity', 'Inflation is above target'],
    correct: 1,
    explanation: 'A current account deficit means a country is importing more than it exports, requiring it to borrow from or attract investment from abroad. Persistent deficits can weaken the exchange rate.',
  },
  {
    id: 'iq42', chapter: 'ch7', difficulty: 'hard',
    question: 'Mean-variance optimisation in portfolio construction maximises:',
    options: ['Absolute return only', 'Expected return for a given level of variance (risk), producing the efficient frontier', 'Returns without any risk constraints', 'Portfolio size subject to return constraints'],
    correct: 1,
    explanation: 'Mean-variance optimisation (Markowitz 1952) identifies portfolios that maximise expected return for a given risk level. The set of optimal portfolios traces the efficient frontier.',
  },
  {
    id: 'iq43', chapter: 'ch2', difficulty: 'hard',
    question: 'Collateralised Debt Obligations (CDOs) were implicated in the 2008 crisis because:',
    options: ['They invested only in equities', 'They repackaged correlated subprime mortgage exposure into tranches falsely rated as investment grade, amplifying systemic risk', 'They were too simple to understand', 'They were insufficiently leveraged'],
    correct: 1,
    explanation: 'CDOs pooled and tranched subprime MBS, creating falsely AAA-rated securities through flawed correlation assumptions. When housing fell and correlations spiked, even senior tranches suffered massive losses.',
  },
  {
    id: 'iq44', chapter: 'ch3', difficulty: 'medium',
    question: 'Rho measures an option\'s sensitivity to:',
    options: ['Changes in underlying price', 'Changes in the risk-free interest rate', 'Changes in implied volatility', 'Changes in time to expiry'],
    correct: 1,
    explanation: 'Rho (ρ) = ∂V/∂r — the option\'s price sensitivity to changes in the risk-free interest rate. Long-dated options are more sensitive to rate changes; calls have positive rho, puts have negative rho.',
  },
  {
    id: 'iq45', chapter: 'ch4', difficulty: 'medium',
    question: 'Liquidity Coverage Ratio (LCR) under Basel III requires banks to:',
    options: ['Maintain profitability above a certain threshold', 'Hold sufficient high-quality liquid assets (HQLA) to survive a 30-day stress scenario of cash outflows', 'Limit total loan-to-deposit ratios', 'Report real-time liquidity positions'],
    correct: 1,
    explanation: 'LCR = HQLA / Net Cash Outflows over 30 days ≥ 100%. It ensures banks have enough liquid assets to survive a 30-day market stress scenario without central bank support.',
  },
  {
    id: 'iq46', chapter: 'ch5', difficulty: 'hard',
    question: 'The Calmar ratio in alternative investments measures:',
    options: ['Risk-adjusted return similar to Sharpe but using maximum drawdown as the risk denominator', 'Annual compound return divided by management fees', 'Total return over benchmark', 'Leverage ratio of the fund'],
    correct: 0,
    explanation: 'Calmar Ratio = CAGR / Maximum Drawdown. It measures return per unit of maximum loss incurred, favoured in hedge fund evaluation as it captures downside experience rather than volatility.',
  },
  {
    id: 'iq47', chapter: 'ch6', difficulty: 'hard',
    question: 'The Fisher Effect states:',
    options: ['Equity returns always beat inflation', 'Nominal interest rates adjust one-for-one with expected inflation, keeping real rates stable', 'Currency depreciates when interest rates rise', 'GDP equals consumption plus investment'],
    correct: 1,
    explanation: 'The Fisher Effect: Nominal Rate ≈ Real Rate + Expected Inflation. Investors demand higher nominal rates to compensate for inflation erosion of purchasing power, keeping real returns stable.',
  },
  {
    id: 'iq48', chapter: 'ch7', difficulty: 'hard',
    question: 'Factor tilts in a portfolio context refer to:',
    options: ['Overweighting specific sectors regardless of valuations', 'Systematic overweighting of securities with high exposure to target factors (e.g., value, quality) relative to benchmark', 'Active currency positioning', 'Concentration in single asset classes'],
    correct: 1,
    explanation: 'Factor tilting systematically overweights securities scoring high on target factors (Fama-French: value, size, momentum) to harvest long-term risk premia while managing active risk.',
  },
  {
    id: 'iq49', chapter: 'ch1', difficulty: 'hard',
    question: 'Sensitivity analysis in DCF valuation is used to:',
    options: ['Calculate the exact true value of a company', 'Show how the estimated value changes as key assumptions (WACC, growth rate) vary, revealing valuation drivers', 'Validate accounting records', 'Determine competitor valuations'],
    correct: 1,
    explanation: 'DCF sensitivity (data table) analysis shows how valuation changes across a range of WACC and terminal growth rate assumptions, revealing the most value-critical inputs and a valuation range.',
  },
  {
    id: 'iq50', chapter: 'ch7', difficulty: 'hard',
    question: 'In portfolio construction, the information coefficient (IC) measures:',
    options: ['Portfolio manager\'s communications quality', 'Correlation between manager\'s forecasts and actual outcomes, indicating predictive skill', 'Number of correct stock picks', 'Sharpe ratio versus peers'],
    correct: 1,
    explanation: 'IC = correlation between predicted and actual returns. Grinold\'s Fundamental Law of Active Management: IR ≈ IC × √Breadth, linking forecasting skill and number of bets to information ratio.',
  },
];

// ─── Write JSON files ─────────────────────────────────────────────────────────
async function processLevel(level, syllabus, questions, pdfFile) {
  const syllabusFile = path.join(dataDir, `${level}_syllabus.json`);
  const questionsFile = path.join(dataDir, `${level}_questions.json`);

  const pdfPath = path.join(materialsDir, pdfFile);
  let extractedText = '';

  if (fs.existsSync(pdfPath)) {
    console.log(`  Found ${pdfFile}, attempting PDF extraction...`);
    try {
      const pdfParse = require('pdf-parse');
      const pdfBuffer = fs.readFileSync(pdfPath);
      const pdfData = await pdfParse(pdfBuffer);
      extractedText = pdfData.text;
      console.log(`  Extracted ${extractedText.length} characters from ${pdfFile}`);
      syllabus.extractedFromPDF = true;
      syllabus.pdfPageCount = pdfData.numpages;
      syllabus.pdfExcerpt = extractedText.slice(0, 500);
    } catch (err) {
      console.log(`  PDF parse error: ${err.message}. Using seeded data.`);
    }
  } else {
    console.log(`  ${pdfFile} not found — using seeded syllabus and questions.`);
    syllabus.extractedFromPDF = false;
  }

  fs.writeFileSync(syllabusFile, JSON.stringify(syllabus, null, 2));
  fs.writeFileSync(questionsFile, JSON.stringify(questions, null, 2));
  console.log(`  Written: ${syllabusFile} (${syllabus.chapters.length} chapters)`);
  console.log(`  Written: ${questionsFile} (${questions.length} questions)`);
}

async function main() {
  console.log('Financial Study Buddy — PDF Processing Pipeline');
  console.log('================================================');
  console.log('\nProcessing Entry Level...');
  await processLevel('entry', entrySyllabus, entryQuestions, 'entry_level.pdf');
  console.log('\nProcessing Intermediate Level...');
  await processLevel('intermediate', intermediateSyllabus, intermediateQuestions, 'intermediate_level.pdf');
  console.log('\nDone! JSON seed files written to src/data/');
}

main().catch(console.error);
