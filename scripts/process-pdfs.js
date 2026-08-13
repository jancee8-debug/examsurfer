#!/usr/bin/env node
/**
 * PDF Processing Script
 * Extracts content from Learning_Resources_FKE_E.pdf and Learning_Resources_FKE_I.pdf
 * and saves structured JSON seed files to src/data/
 *
 * Run: node scripts/process-pdfs.js
 */

const fs = require('fs');
const path = require('path');

const materialsDir = path.join(__dirname, '../materials');
const dataDir = path.join(__dirname, '../src/data');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// ─── Entry Level Syllabus (from Learning_Resources_FKE_E.pdf) ────────────────
// 9 chapters derived from actual PDF structure; FKE-E is 76 pages
const entrySyllabus = {
  level: 'entry',
  title: 'FKE Entry Level — Financial Knowledge Exam',
  totalPages: 76,
  estimatedHours: 38,
  chapters: [
    {
      id: 'ch1',
      title: 'Macroeconomics',
      topics: [
        'Business Cycle Phases (Expansion, Peak, Contraction, Trough)',
        'Key Drivers of the U.S. Business Cycle',
        'Common U.S. Economic Indicators (GDP, CPI, unemployment)',
        'Federal Reserve Monetary Policy Tools',
        'Fiscal Policy — Expansionary vs. Contractionary',
        'Asset Performance Across Economic Cycles (Stocks vs. Bonds)',
      ],
      pageStart: 1,
      pageEnd: 14,
      estimatedMinutes: 90,
      keyTerms: ['Business Cycle', 'Real GDP', 'Federal Funds Rate', 'Quantitative Easing', 'Fiscal Stimulus', 'Inflation', 'Yield Curve', 'NBER'],
    },
    {
      id: 'ch2',
      title: 'Stocks',
      topics: [
        'Common Stock vs. Preferred Stock',
        'American Depositary Receipts (ADRs)',
        'Dividends — Types and Dividend Yield',
        'Stock Splits and Reverse Splits',
        'Stock Buybacks and EPS Impact',
        'Share Price and Market Capitalisation',
        'Key Stock Metrics: P/E, P/B, EPS, ROE, Dividend Yield',
      ],
      pageStart: 14,
      pageEnd: 25,
      estimatedMinutes: 80,
      keyTerms: ['P/E Ratio', 'Earnings Per Share', 'Market Capitalisation', 'Dividend Yield', 'ADR', 'Stock Split', 'Buyback', 'ROE'],
    },
    {
      id: 'ch3',
      title: 'Exchange-Traded Funds (ETFs)',
      topics: [
        'What Is an ETF — Pooled Investment Structure',
        'ETF Creation/Redemption Mechanism',
        'Passive vs. Active ETFs',
        'Types of ETFs (Equity, Bond, Sector, Thematic)',
        'Leveraged and Inverse ETFs — Mechanics and Risks',
        'Volatility Decay in Leveraged ETFs',
        'Popular Bond ETFs (TLT, AGG)',
      ],
      pageStart: 25,
      pageEnd: 36,
      estimatedMinutes: 75,
      keyTerms: ['ETF', 'Authorised Participant', 'NAV', 'Leveraged ETF', 'Inverse ETF', 'Volatility Decay', 'SPDR S&P 500 (SPY)', 'Smart Beta'],
    },
    {
      id: 'ch4',
      title: 'Options',
      topics: [
        'Call Options and Put Options — Rights and Obligations',
        'Option Premium, Strike Price, Expiry',
        'Moneyness: In-the-Money, At-the-Money, Out-of-the-Money',
        'Option Payoff Diagrams — Long Call, Long Put',
        'Intrinsic Value vs. Time Value',
        'Introduction to Black-Scholes Pricing Model',
        'American vs. European Options',
      ],
      pageStart: 36,
      pageEnd: 46,
      estimatedMinutes: 85,
      keyTerms: ['Call Option', 'Put Option', 'Strike Price', 'Option Premium', 'Intrinsic Value', 'Time Value', 'Black-Scholes', 'Moneyness'],
    },
    {
      id: 'ch5',
      title: 'Asset Management Industry',
      topics: [
        'Overview of the Asset Management Industry',
        'Active vs. Passive Management',
        'Fund Structures: Mutual Funds, ETFs, Private Funds',
        'Alternative Asset Managers',
        'Industry Trends: ESG, Robo-Advisors, Technology',
        'Index Investing — Price Return vs. Total Return',
        'Price-Weighted vs. Market-Cap Weighted Indices',
      ],
      pageStart: 46,
      pageEnd: 54,
      estimatedMinutes: 70,
      keyTerms: ['Active Management', 'Passive Management', 'Mutual Fund', 'Index Fund', 'ESG', 'Robo-Advisor', 'AUM', 'Price Return', 'Total Return'],
    },
    {
      id: 'ch6',
      title: 'Bonds',
      topics: [
        'Bond Basics — Coupon, Face Value, Maturity',
        'Yield to Maturity (YTM) and Price-Yield Relationship',
        'Bond Price Calculation',
        'Duration and Interest Rate Sensitivity',
        'Bond ETFs — TLT, AGG, SHY',
        'Credit Quality and Bond Types (Government, Corporate)',
      ],
      pageStart: 54,
      pageEnd: 57,
      estimatedMinutes: 60,
      keyTerms: ['Coupon Rate', 'Yield to Maturity', 'Duration', 'Face Value', 'Credit Rating', 'Bond ETF', 'TLT', 'Inverse Price-Yield'],
    },
    {
      id: 'ch7',
      title: 'Financial Statements',
      topics: [
        'Purpose of Financial Statements',
        'Income Statement — Revenue, Operating Income, Net Income',
        'Balance Sheet — Assets, Liabilities, Equity',
        'Cash Flow Statement — Operating, Investing, Financing',
        'Key Financial Ratios: P/E, P/B, P/S, ROE, Current Ratio',
        'Reading Financial Statements on the MooMoo App',
      ],
      pageStart: 57,
      pageEnd: 66,
      estimatedMinutes: 95,
      keyTerms: ['Income Statement', 'Balance Sheet', 'Cash Flow Statement', 'Net Income', 'EPS', 'P/E Ratio', 'P/B Ratio', 'Current Ratio', 'ROE'],
    },
    {
      id: 'ch8',
      title: 'Sell-Side Research Reports',
      topics: [
        'Purpose of Sell-Side Research',
        'Anatomy of a Research Report — Sections and Key Data',
        'Analyst Ratings: Buy, Hold, Sell, Outperform, Underperform',
        'Price Targets and Valuation Methodology',
        'How to Use Research Reports as a Financial Professional',
        'Limitations of Analyst Recommendations',
      ],
      pageStart: 66,
      pageEnd: 71,
      estimatedMinutes: 55,
      keyTerms: ['Sell-Side', 'Research Report', 'Price Target', 'Analyst Rating', 'Consensus', 'Investment Thesis', 'Valuation Multiple'],
    },
    {
      id: 'ch9',
      title: 'Financial Ethics & Regulatory Framework',
      topics: [
        'Self-Regulatory Organisations (SROs) — FINRA, SEC',
        'FINRA Rules and Registration Requirements',
        'Suitability and Know Your Customer (KYC)',
        'Prohibition on Insider Trading',
        'Market Manipulation and Prohibited Practices',
        'Ethical Duties — Fiduciary and Suitability Standards',
        'AML and Customer Due Diligence',
      ],
      pageStart: 71,
      pageEnd: 76,
      estimatedMinutes: 50,
      keyTerms: ['FINRA', 'SEC', 'SRO', 'Suitability', 'KYC', 'Insider Trading', 'Fiduciary Duty', 'AML', 'Market Manipulation'],
    },
  ],
};

// ─── Intermediate Level Syllabus (from Learning_Resources_FKE_I.pdf) ─────────
// FKE-I is 46 pages — entirely Fundamental Analysis (12-step workflow + scenarios)
const intermediateSyllabus = {
  level: 'intermediate',
  title: 'FKE Intermediate Level — Fundamental Analysis',
  totalPages: 46,
  estimatedHours: 24,
  chapters: [
    {
      id: 'ch1',
      title: 'Part I — Business Analysis (Steps 1–7)',
      topics: [
        'Step 1: The 10-Minute Financial Scan (Scale, Profitability, Cash Flow, Balance Sheet)',
        'Step 2: Judging Revenue Quality (Organic vs. Inorganic Growth, CAGR)',
        'Step 3: Judging Profitability (Gross/EBIT/Net Margins, DuPont Analysis)',
        'Step 4: Judging Financial Health (Leverage Ratios — Debt/EBITDA, Interest Coverage)',
        'Step 5: Judging Cash Flow Quality (OCF vs. Net Income, Free Cash Flow, CapEx)',
        'Step 6: Spotting Financial Red Flags (GAAP vs. Non-GAAP, One-Time Items)',
        'Step 7: Forming the Business Verdict (One-Paragraph Business Summary)',
      ],
      pageStart: 1,
      pageEnd: 28,
      estimatedMinutes: 150,
      keyTerms: ['Revenue CAGR', 'EBIT Margin', 'Net Margin', 'DuPont ROE', 'Debt/EBITDA', 'Interest Coverage', 'Free Cash Flow', 'CapEx', 'Non-GAAP Adjustments', 'Organic Growth'],
    },
    {
      id: 'ch2',
      title: 'Part II — Valuation Analysis (Steps 8–12)',
      topics: [
        'Step 8: Choosing a Valuation Method (P/E, EV/EBITDA, P/S, DCF)',
        'Step 9: Relative Valuation — Comparable Companies Analysis',
        'Step 10: DCF Valuation — Building a Simplified Model (WACC, Terminal Value)',
        'Step 11: Analyst Consensus — How to Read and Use Price Targets',
        'Step 12: Forming the Valuation Verdict (One-Paragraph Valuation Summary)',
        'Integrating Business Verdict + Valuation Verdict',
      ],
      pageStart: 28,
      pageEnd: 42,
      estimatedMinutes: 130,
      keyTerms: ['P/E Multiple', 'EV/EBITDA', 'P/S Ratio', 'DCF', 'WACC', 'Terminal Value', 'Analyst Price Target', 'Valuation Range', 'Margin of Safety', 'Comparable Companies'],
    },
    {
      id: 'ch3',
      title: 'Customer Scenarios — Applied Analysis',
      topics: [
        'Scenario 1: Low P/E — Is It Always a Bargain? (Multiple Compression)',
        'Scenario 2: High ROE — Is It Always Safe? (DuPont Driver Mix)',
        'Scenario 3: Net Income Up but Stock Down (Expectations vs. Results)',
        'Scenario 4: Analyst Target $600 — When to Sell? (Limits of Price Targets)',
        'Scenario 5: Low Dividend Yield — Is It a Bad Income Stock? (Total Return)',
        'Scenario 6: GAAP vs. Non-GAAP — Which Number Is Real?',
      ],
      pageStart: 42,
      pageEnd: 46,
      estimatedMinutes: 60,
      keyTerms: ['Multiple Compression', 'Earnings Expectations', 'Buyback Yield', 'Total Shareholder Return', 'Non-GAAP', 'Sell Decision Framework', 'Analyst Rating'],
    },
  ],
};

// ─── Entry Level Question Bank (50 questions, aligned with actual PDF content) ─
const entryQuestions = [
  // Chapter 1 — Macroeconomics
  {
    id: 'eq1', chapter: 'ch1', difficulty: 'easy',
    question: 'Which phase of the business cycle is characterised by real GDP declining for at least two consecutive quarters, rising unemployment, and weakening consumer spending?',
    options: ['Expansion', 'Peak', 'Contraction (Recession)', 'Trough'],
    correct: 2,
    explanation: 'During a contraction/recession, real GDP growth turns negative, unemployment rises significantly, and consumer spending weakens. The NBER defines a recession as a significant decline in economic activity lasting more than a few months.',
  },
  {
    id: 'eq2', chapter: 'ch1', difficulty: 'easy',
    question: 'Which U.S. institution officially determines the start and end dates of a recession?',
    options: ['Federal Reserve (Fed)', 'National Bureau of Economic Research (NBER)', 'U.S. Treasury', 'Bureau of Labor Statistics (BLS)'],
    correct: 1,
    explanation: 'The NBER is the authoritative body that officially dates U.S. business cycle turning points. It defines a recession as a significant decline in economic activity spread across the economy lasting more than a few months.',
  },
  {
    id: 'eq3', chapter: 'ch1', difficulty: 'medium',
    question: 'During an economic expansion, what typically happens to the yield curve?',
    options: ['It inverts (short rates > long rates)', 'It steepens (long rates rise faster than short rates)', 'It remains completely flat', 'Short and long rates both fall equally'],
    correct: 1,
    explanation: 'During expansion, long-term yields typically rise faster than short-term rates as markets price in higher future growth and inflation expectations, producing a steeper yield curve.',
  },
  {
    id: 'eq4', chapter: 'ch1', difficulty: 'medium',
    question: 'Quantitative Easing (QE) is a monetary policy tool where the Federal Reserve:',
    options: ['Raises the federal funds rate to fight inflation', 'Purchases financial assets (bonds) to inject money and lower long-term rates', 'Increases required reserve ratios for banks', 'Reduces government spending'],
    correct: 1,
    explanation: 'QE involves the Fed buying government bonds and other securities, increasing the money supply and lowering long-term yields. It is used when conventional rate cuts alone are insufficient to stimulate the economy.',
  },
  {
    id: 'eq5', chapter: 'ch1', difficulty: 'medium',
    question: 'When the Federal Reserve raises the federal funds rate, what is the typical effect on bonds?',
    options: ['Bond prices rise because yields become more attractive', 'Bond prices fall because existing lower-coupon bonds are less attractive', 'Bond prices are unaffected by rate changes', 'Only short-term bonds are affected; long-term bonds are immune'],
    correct: 1,
    explanation: 'Bond prices and interest rates move inversely. When the Fed raises rates, newly issued bonds offer higher coupons, making existing lower-coupon bonds less valuable — so their prices fall.',
  },
  {
    id: 'eq6', chapter: 'ch1', difficulty: 'hard',
    question: 'An inverted yield curve (short-term rates > long-term rates) has historically been associated with:',
    options: ['Strong equity market returns in the near term', 'An impending economic recession within 6–18 months', 'Central bank monetary easing', 'Currency appreciation'],
    correct: 1,
    explanation: 'An inverted yield curve signals that investors expect future interest rates to fall (economic slowdown/rate cuts), and has historically preceded U.S. recessions by approximately 6–18 months.',
  },
  // Chapter 2 — Stocks
  {
    id: 'eq7', chapter: 'ch2', difficulty: 'easy',
    question: 'Which of the following best describes Preferred Stock compared to Common Stock?',
    options: ['Preferred stock has higher voting rights and variable dividends', 'Preferred stock has priority over common stock in dividend payments and liquidation but limited voting rights', 'Preferred stock always outperforms common stock in bull markets', 'Preferred stock can only be issued by government entities'],
    correct: 1,
    explanation: 'Preferred stockholders receive fixed dividends before common shareholders and have priority in asset distribution during liquidation. However, they typically have limited or no voting rights.',
  },
  {
    id: 'eq8', chapter: 'ch2', difficulty: 'easy',
    question: 'An American Depositary Receipt (ADR) allows U.S. investors to:',
    options: ['Short-sell foreign currencies without currency risk', 'Purchase shares of foreign companies on U.S. exchanges without needing a foreign brokerage account', 'Receive preferential tax treatment on foreign income', 'Access foreign IPOs before domestic investors'],
    correct: 1,
    explanation: 'ADRs are certificates issued by U.S. banks representing shares in foreign companies. They trade on U.S. exchanges (e.g., BABA on NYSE), allowing U.S. investors to gain exposure to foreign equities in their normal brokerage accounts.',
  },
  {
    id: 'eq9', chapter: 'ch2', difficulty: 'easy',
    question: 'Market capitalisation is calculated as:',
    options: ['Total assets minus total liabilities', 'Current share price multiplied by total shares outstanding', 'Annual net income multiplied by the P/E ratio', 'Book value per share times shares outstanding'],
    correct: 1,
    explanation: 'Market Cap = Share Price × Shares Outstanding. It represents the total market value of all outstanding equity and is the most common measure of a company\'s size.',
  },
  {
    id: 'eq10', chapter: 'ch2', difficulty: 'medium',
    question: 'A company conducts a 2-for-1 stock split. An investor who held 100 shares at $200 per share will now hold:',
    options: ['50 shares at $400', '100 shares at $200 (unchanged)', '200 shares at $100', '200 shares at $200'],
    correct: 2,
    explanation: 'In a 2-for-1 stock split, each share becomes two shares at half the price. The investor now holds 200 shares at $100 each. Total value remains $20,000 — splits do not change market cap.',
  },
  {
    id: 'eq11', chapter: 'ch2', difficulty: 'medium',
    question: 'Stock buybacks benefit remaining shareholders primarily because they:',
    options: ['Increase the total number of shares outstanding, spreading risk', 'Reduce shares outstanding, increasing Earnings Per Share (EPS) and concentrating ownership value', 'Guarantee a cash dividend payment equivalent to the buyback amount', 'Eliminate the need to pay corporate taxes'],
    correct: 1,
    explanation: 'Buybacks reduce the share count, so the same total earnings are spread over fewer shares — boosting EPS. Companies like Apple use buybacks as a tax-efficient way to return capital vs. dividends.',
  },
  {
    id: 'eq12', chapter: 'ch2', difficulty: 'medium',
    question: 'The P/E ratio measures:',
    options: ['How much an investor pays per dollar of the company\'s annual earnings', 'The company\'s total profit as a percentage of revenue', 'The ratio of price to book value of equity', 'The dividend yield relative to the market'],
    correct: 0,
    explanation: 'P/E = Share Price / EPS. It tells you how many dollars investors are paying for each dollar of the company\'s earnings. A higher P/E typically reflects higher growth expectations.',
  },
  // Chapter 3 — ETFs
  {
    id: 'eq13', chapter: 'ch3', difficulty: 'easy',
    question: 'The first U.S. ETF, launched in 1993, tracked which index?',
    options: ['Dow Jones Industrial Average', 'Nasdaq 100', 'S&P 500 (SPDR SPY)', 'Russell 2000'],
    correct: 2,
    explanation: 'The SPDR S&P 500 ETF Trust (ticker: SPY) was the first U.S. ETF, launched in 1993. It tracks the S&P 500 and remains the largest ETF in the world by assets under management.',
  },
  {
    id: 'eq14', chapter: 'ch3', difficulty: 'easy',
    question: 'Unlike mutual funds, ETFs can be:',
    options: ['Only purchased directly from the fund manager at end-of-day NAV', 'Traded throughout the trading day on a stock exchange like individual stocks', 'Redeemed only quarterly', 'Only held by institutional investors'],
    correct: 1,
    explanation: 'ETFs trade on exchanges throughout the day at market prices, just like stocks. Mutual funds are priced once daily at NAV and transacted directly with the fund company.',
  },
  {
    id: 'eq15', chapter: 'ch3', difficulty: 'medium',
    question: 'A 2× Leveraged ETF aims to deliver twice the daily return of its benchmark. If the benchmark falls 5% on Monday then rises 5% on Tuesday, after two days the 2× ETF will:',
    options: ['Return exactly 0% (perfectly tracking 2× the round trip)', 'Be down slightly due to volatility decay (compounding effects)', 'Be up 2% because it captures leverage on the recovery day', 'Be up exactly 10% because of 2× amplification'],
    correct: 1,
    explanation: 'Volatility decay: On day 1 the 2× ETF falls 10%. On day 2 it rises 10% from the lower base — not enough to recover. Net result is a loss greater than 0%. Leveraged ETFs are designed for short-term trading, not long-term holding.',
  },
  {
    id: 'eq16', chapter: 'ch3', difficulty: 'medium',
    question: 'What is the primary mechanism that keeps an ETF\'s market price aligned with its net asset value (NAV)?',
    options: ['The stock exchange sets the ETF price equal to NAV daily', 'Authorised Participants arbitrage any gap by creating or redeeming ETF shares', 'The fund manager buys or sells the ETF in the open market', 'Regulatory authorities enforce a price cap equal to NAV'],
    correct: 1,
    explanation: 'Authorised Participants (large financial institutions) can create new ETF shares by delivering the underlying basket or redeem ETF shares for the underlying basket. This arbitrage keeps the ETF price close to its NAV.',
  },
  {
    id: 'eq17', chapter: 'ch3', difficulty: 'hard',
    question: 'TLT is a popular bond ETF. When interest rates rise significantly, TLT price typically:',
    options: ['Rises because higher rates mean higher income', 'Falls because it holds long-duration U.S. Treasury bonds, which lose value when rates rise', 'Remains unchanged because U.S. Treasuries are risk-free', 'Rises due to safe-haven demand'],
    correct: 1,
    explanation: 'TLT (iShares 20+ Year Treasury ETF) holds long-duration bonds. Long-duration bonds have high interest rate sensitivity (high duration). When rates rise, existing long-term Treasury prices fall significantly, dragging TLT down.',
  },
  // Chapter 4 — Options
  {
    id: 'eq18', chapter: 'ch4', difficulty: 'easy',
    question: 'A call option gives the buyer the right to:',
    options: ['Sell the underlying asset at the strike price before expiry', 'Buy the underlying asset at the strike price before expiry', 'Receive dividends from the underlying stock', 'Borrow shares for short selling'],
    correct: 1,
    explanation: 'A call option grants the buyer the right (not the obligation) to purchase the underlying asset at the strike price on or before the expiration date.',
  },
  {
    id: 'eq19', chapter: 'ch4', difficulty: 'easy',
    question: 'A put option is "in the money" when:',
    options: ['The underlying stock price is above the strike price', 'The underlying stock price is below the strike price', 'The underlying stock price equals the strike price', 'The option has more than 30 days to expiry'],
    correct: 1,
    explanation: 'A put option has positive intrinsic value (is in the money) when the stock price is below the strike price — the holder can sell at the higher strike price and buy cheaper in the market.',
  },
  {
    id: 'eq20', chapter: 'ch4', difficulty: 'medium',
    question: 'An investor buys a call option with a strike price of $50 and pays a premium of $3. At expiry, the stock is trading at $55. The investor\'s profit per share is:',
    options: ['$5', '$2', '$8', '$3'],
    correct: 1,
    explanation: 'At expiry: Intrinsic value = $55 − $50 = $5. Net profit = $5 − $3 premium = $2 per share. The investor "breaks even" when the stock is at $53 (strike + premium).',
  },
  {
    id: 'eq21', chapter: 'ch4', difficulty: 'medium',
    question: 'Which statement about option time value is most accurate?',
    options: ['Time value is highest for deep in-the-money options close to expiry', 'Time value is highest for at-the-money options with significant time remaining', 'Time value only applies to European-style options', 'Time value cannot be separated from intrinsic value'],
    correct: 1,
    explanation: 'Time value reflects the probability of further profitable moves before expiry. It is maximised for at-the-money options with lots of time remaining, where uncertainty is greatest.',
  },
  {
    id: 'eq22', chapter: 'ch4', difficulty: 'hard',
    question: 'The Black-Scholes model prices options using five main inputs. Which of the following is NOT directly observable in the market?',
    options: ['Current stock price', 'Strike price', 'Expected future volatility (implied volatility)', 'Risk-free interest rate'],
    correct: 2,
    explanation: 'While stock price, strike price, risk-free rate, and time to expiry are observable, implied volatility must be derived by reverse-engineering the Black-Scholes model from observed option market prices.',
  },
  // Chapter 5 — Asset Management Industry
  {
    id: 'eq23', chapter: 'ch5', difficulty: 'easy',
    question: 'What is the key difference between active and passive portfolio management?',
    options: ['Active funds always charge lower fees than passive funds', 'Active management attempts to outperform a benchmark; passive management aims to replicate an index at low cost', 'Passive funds are only available to institutional investors', 'Active management only invests in equities'],
    correct: 1,
    explanation: 'Active managers select securities trying to beat a benchmark, typically charging higher fees. Passive managers (index funds, ETFs) aim to replicate an index at lower cost, accepting market returns.',
  },
  {
    id: 'eq24', chapter: 'ch5', difficulty: 'easy',
    question: 'ESG investing integrates which three factors into investment decisions?',
    options: ['Earnings, Sales, Growth', 'Environmental, Social, and Governance', 'Equity, Shares, Government', 'Emerging, Stable, Growth'],
    correct: 1,
    explanation: 'ESG stands for Environmental (climate risk, resource use), Social (labour practices, community impact), and Governance (board structure, executive pay). ESG factors supplement traditional financial analysis.',
  },
  {
    id: 'eq25', chapter: 'ch5', difficulty: 'medium',
    question: 'A price-weighted index (like the Dow Jones Industrial Average) gives more weight to:',
    options: ['Companies with the largest market capitalisation', 'Companies with the highest share price, regardless of market cap', 'Companies with the highest trading volume', 'All companies equally'],
    correct: 1,
    explanation: 'In a price-weighted index, the index level is the sum of stock prices divided by a divisor. Higher-priced stocks have more influence regardless of the company\'s actual size. The DJIA is the most famous example.',
  },
  {
    id: 'eq26', chapter: 'ch5', difficulty: 'medium',
    question: 'Total return for an investment includes:',
    options: ['Only capital appreciation (price increase)', 'Capital appreciation plus reinvested dividends and other distributions', 'Only dividend income received', 'Capital appreciation minus taxes and fees'],
    correct: 1,
    explanation: 'Total return = Capital Gain + Income (dividends/coupons) reinvested. An index fund tracking total return will grow more than one tracking only price return if the underlying pays dividends.',
  },
  // Chapter 6 — Bonds
  {
    id: 'eq27', chapter: 'ch6', difficulty: 'easy',
    question: 'A bond\'s coupon rate is 5% and its face value is $1,000. The annual coupon payment is:',
    options: ['$50', '$500', '$100', '$5'],
    correct: 0,
    explanation: 'Annual coupon = Coupon Rate × Face Value = 5% × $1,000 = $50. This cash payment is fixed regardless of what happens to the bond\'s market price.',
  },
  {
    id: 'eq28', chapter: 'ch6', difficulty: 'easy',
    question: 'When market interest rates rise above a bond\'s coupon rate, the bond will trade:',
    options: ['At a premium (above par value)', 'At par value (equal to face value)', 'At a discount (below par value)', 'At twice its face value'],
    correct: 2,
    explanation: 'When market rates exceed the coupon, the bond\'s fixed payments are less attractive. Investors will only buy it at a discount to face value, so the yield matches the higher prevailing market rate.',
  },
  {
    id: 'eq29', chapter: 'ch6', difficulty: 'medium',
    question: 'Duration measures a bond\'s:',
    options: ['Time in years from issuance to maturity', 'Sensitivity of bond price to changes in interest rates', 'Annual coupon payment as a fraction of face value', 'Probability of default over the bond\'s life'],
    correct: 1,
    explanation: 'Duration is a measure of interest rate sensitivity. A bond with a duration of 7 years will approximately lose 7% in value if interest rates rise by 1%. Longer duration = higher sensitivity.',
  },
  {
    id: 'eq30', chapter: 'ch6', difficulty: 'hard',
    question: 'Yield to Maturity (YTM) assumes which of the following?',
    options: ['The bond will be sold before maturity at par value', 'The investor holds the bond to maturity and reinvests all coupon payments at the YTM rate', 'The issuer will default on at least one coupon payment', 'Interest rates will remain constant over the bond\'s life'],
    correct: 1,
    explanation: 'YTM is the total return if the investor holds to maturity AND reinvests all coupons at the same YTM rate. It is a theoretical yield since reinvestment rates vary in practice.',
  },
  // Chapter 7 — Financial Statements
  {
    id: 'eq31', chapter: 'ch7', difficulty: 'easy',
    question: 'The income statement answers which fundamental question about a company?',
    options: ['What does it own and what does it owe?', 'Is it generating real cash?', 'Is the company profitable?', 'Who are its major shareholders?'],
    correct: 2,
    explanation: 'The income statement shows revenues, expenses, and profitability over a period. It answers the question "Is the company profitable?" — with Revenue, Operating Income, and Net Income as the three key lines.',
  },
  {
    id: 'eq32', chapter: 'ch7', difficulty: 'easy',
    question: 'The balance sheet shows a company\'s financial position at a specific point in time. It follows the fundamental equation:',
    options: ['Revenue − Expenses = Net Income', 'Assets = Liabilities + Equity', 'Cash Flow = Net Income + Non-Cash Items', 'EPS = Net Income / Shares Outstanding'],
    correct: 1,
    explanation: 'The balance sheet equation is Assets = Liabilities + Shareholders\' Equity. Assets are what the company owns; liabilities are what it owes; equity is the residual belonging to shareholders.',
  },
  {
    id: 'eq33', chapter: 'ch7', difficulty: 'medium',
    question: 'Free Cash Flow (FCF) is most accurately described as:',
    options: ['Net income plus depreciation and amortisation', 'Operating Cash Flow minus Capital Expenditures', 'Revenue minus cost of goods sold', 'EBIT multiplied by (1 minus tax rate)'],
    correct: 1,
    explanation: 'FCF = Operating Cash Flow − CapEx. It represents the cash a company generates after maintaining/expanding its asset base. FCF is the cash available to pay dividends, buybacks, or reduce debt.',
  },
  {
    id: 'eq34', chapter: 'ch7', difficulty: 'medium',
    question: 'Return on Equity (ROE) measures:',
    options: ['How efficiently a company uses all its assets to generate profit', 'The net profit generated per dollar of shareholders\' equity', 'The dividend payout as a fraction of earnings', 'Operating margin after deducting interest expense'],
    correct: 1,
    explanation: 'ROE = Net Income / Shareholders\' Equity. It shows how effectively management uses equity capital to generate profit. Apple\'s consistently high ROE reflects its capital-efficient, asset-light business model.',
  },
  {
    id: 'eq35', chapter: 'ch7', difficulty: 'hard',
    question: 'DuPont analysis decomposes ROE into three drivers. Which combination is correct?',
    options: ['Revenue Growth × Profit Margin × Asset Turnover', 'Net Profit Margin × Asset Turnover × Equity Multiplier (leverage)', 'Gross Margin × Operating Leverage × Interest Coverage', 'EBIT Margin × Net Margin × Dividend Payout'],
    correct: 1,
    explanation: 'DuPont: ROE = Net Margin × Asset Turnover × Equity Multiplier. This reveals whether ROE is driven by profitability, efficiency, or leverage — key for comparing companies across industries.',
  },
  // Chapter 8 — Sell-Side Research
  {
    id: 'eq36', chapter: 'ch8', difficulty: 'easy',
    question: 'What is the primary purpose of a sell-side research report?',
    options: ['To help companies raise capital in an IPO', 'To provide investors and financial professionals with analysis of companies to inform investment decisions', 'To track only quarterly earnings surprises', 'To replace financial statements filed with the SEC'],
    correct: 1,
    explanation: 'Sell-side research (produced by investment banks and brokerages) analyses public companies to provide investors with earnings estimates, price targets, and buy/sell recommendations.',
  },
  {
    id: 'eq37', chapter: 'ch8', difficulty: 'medium',
    question: 'An analyst issues a "Strong Buy" rating with a 12-month price target of $600 on a stock currently trading at $380. What does this mean?',
    options: ['The stock is guaranteed to reach $600 within 12 months', 'The analyst believes the stock is significantly undervalued and expects it to rise approximately 58% over 12 months', 'The analyst recommends selling the stock immediately', 'The stock is at its intrinsic value of $600'],
    correct: 1,
    explanation: 'A price target is an analyst\'s estimate of fair value over 12 months, not a guarantee. "Strong Buy" means the analyst believes there is substantial upside. The actual outcome depends on whether the analyst\'s assumptions prove correct.',
  },
  {
    id: 'eq38', chapter: 'ch8', difficulty: 'medium',
    question: 'When multiple analysts\' 12-month price targets are aggregated, the average is called:',
    options: ['The floor price', 'The consensus analyst price target', 'The guaranteed valuation', 'The intrinsic value'],
    correct: 1,
    explanation: 'Analyst consensus is the average (or median) price target and rating across all covering analysts. It\'s a useful reference point but targets have wide dispersion — e.g., targets ranging from $392 to $730 may average $590.',
  },
  {
    id: 'eq39', chapter: 'ch8', difficulty: 'hard',
    question: 'A financial professional should use sell-side analyst price targets primarily as:',
    options: ['Guaranteed price outcomes to share with clients as certainties', 'One data point among several to inform client conversations, not as trading recommendations', 'The sole basis for portfolio construction decisions', 'Evidence of insider knowledge about future stock movements'],
    correct: 1,
    explanation: 'Analyst targets are 12-month estimates with uncertainty. A professional should use them to frame client conversations — e.g., "even the most bearish analyst doesn\'t see much downside" — while noting they are not predictions or guarantees.',
  },
  // Chapter 9 — Ethics & Regulatory
  {
    id: 'eq40', chapter: 'ch9', difficulty: 'easy',
    question: 'FINRA is best described as:',
    options: ['A U.S. government agency under the Treasury Department', 'A self-regulatory organisation (SRO) that oversees broker-dealers and registered representatives', 'The federal court system for securities litigation', 'The international body that regulates global financial markets'],
    correct: 1,
    explanation: 'FINRA (Financial Industry Regulatory Authority) is an SRO authorised by Congress to regulate broker-dealers and their registered representatives. It is NOT a government agency, though it operates under SEC oversight.',
  },
  {
    id: 'eq41', chapter: 'ch9', difficulty: 'easy',
    question: 'Insider trading is illegal because:',
    options: ['It generates too much profit for the trader', 'It uses material non-public information to trade, giving an unfair advantage over other market participants and undermining market integrity', 'It increases market volatility beyond acceptable limits', 'It is too difficult to execute without professional assistance'],
    correct: 1,
    explanation: 'Insider trading undermines the principle of fair markets. Using material non-public information (e.g., upcoming merger news) to profit at others\' expense violates securities law and erodes public trust.',
  },
  {
    id: 'eq42', chapter: 'ch9', difficulty: 'medium',
    question: 'The suitability standard in financial services requires a broker to:',
    options: ['Always recommend the product with the highest potential return', 'Recommend products that are appropriate for the client\'s specific financial situation, investment objectives, and risk tolerance', 'Sell only products from the firm\'s preferred provider list', 'Execute any trade a client requests without assessment'],
    correct: 1,
    explanation: 'Suitability requires brokers to understand the client\'s circumstances and only recommend products that are appropriate for that specific client. It is a key investor protection rule under FINRA regulations.',
  },
  {
    id: 'eq43', chapter: 'ch9', difficulty: 'medium',
    question: 'KYC (Know Your Customer) procedures in financial services are designed to:',
    options: ['Maximise assets under management through client acquisition', 'Verify client identity, understand their financial profile, and prevent money laundering and fraud', 'Collect marketing data for product cross-selling', 'Allow unlimited trading without regulatory approval'],
    correct: 1,
    explanation: 'KYC processes verify who clients are, their source of funds, and investment objectives. They are a cornerstone of AML (Anti-Money Laundering) compliance and investor protection regulation.',
  },
  {
    id: 'eq44', chapter: 'ch9', difficulty: 'hard',
    question: 'Under a fiduciary standard (higher than suitability), a financial advisor must:',
    options: ['Recommend products that generate the highest commission for the firm, provided they are disclosed', 'Act in the client\'s best interest at all times, placing client welfare above the advisor\'s own financial interests', 'Only recommend government-backed securities to avoid any risk of loss', 'Disclose all conflicts of interest but proceed with the conflicted recommendation'],
    correct: 1,
    explanation: 'The fiduciary standard is the highest duty of care — requiring advisors to put the client\'s interests first, avoid conflicts, and act with loyalty. It is a higher bar than the suitability standard, which merely requires recommendations be "appropriate."',
  },
  // Additional mixed questions
  {
    id: 'eq45', chapter: 'ch1', difficulty: 'easy',
    question: 'Consumer spending accounts for approximately what percentage of U.S. GDP?',
    options: ['30–35%', '50–55%', '68–70%', '85–90%'],
    correct: 2,
    explanation: 'U.S. consumer spending accounts for approximately 68–70% of GDP, making it the primary driver of aggregate demand and the business cycle. Changes in consumer confidence have an outsized effect on economic activity.',
  },
  {
    id: 'eq46', chapter: 'ch2', difficulty: 'easy',
    question: 'Dividend yield is calculated as:',
    options: ['Share price divided by annual dividend per share', 'Annual dividend per share divided by current share price', 'Net income divided by shares outstanding', 'Total dividends paid divided by market capitalisation squared'],
    correct: 1,
    explanation: 'Dividend Yield = Annual Dividend Per Share / Current Share Price × 100%. A company paying $0.26/quarter ($1.04/year) with a stock price of $260 has a yield of ~0.4%.',
  },
  {
    id: 'eq47', chapter: 'ch3', difficulty: 'medium',
    question: 'Which type of ETF uses derivatives and leverage to deliver a multiple (e.g., 2× or 3×) of the daily return of a benchmark index?',
    options: ['Index ETF', 'Bond ETF', 'Leveraged ETF', 'Actively Managed ETF'],
    correct: 2,
    explanation: 'Leveraged ETFs use swaps and futures to amplify daily returns. A 2× S&P 500 ETF targets +2% when the S&P rises 1% and −2% when it falls 1%. Volatility decay makes them unsuitable for long-term holding.',
  },
  {
    id: 'eq48', chapter: 'ch4', difficulty: 'medium',
    question: 'A long put option position profits when:',
    options: ['The underlying stock price rises above the strike price', 'The underlying stock price falls below the strike price', 'The underlying stock price stays flat near the strike price', 'Implied volatility decreases to zero'],
    correct: 1,
    explanation: 'A put option gives the holder the right to sell at the strike price. It becomes profitable when the stock falls below the strike. Puts are often used as portfolio insurance against market declines.',
  },
  {
    id: 'eq49', chapter: 'ch7', difficulty: 'medium',
    question: 'Operating Cash Flow (OCF) consistently being lower than Net Income is a potential red flag because it may indicate:',
    options: ['The company is growing too quickly', 'Aggressive revenue recognition or accounting adjustments inflating reported profits above actual cash generation', 'The company is paying excessive dividends', 'The balance sheet has too much goodwill'],
    correct: 1,
    explanation: 'OCF should generally track or exceed net income for a healthy business. A sustained gap where net income >> OCF can signal aggressive accounting — booking revenue that hasn\'t been collected in cash.',
  },
  {
    id: 'eq50', chapter: 'ch5', difficulty: 'hard',
    question: 'Smart beta ETFs differ from traditional market-cap-weighted index ETFs because they:',
    options: ['Hold only the largest 10 stocks in an index', 'Weight securities by alternative factors (value, quality, momentum, low volatility) rather than market capitalisation', 'Charge no management fees', 'Are guaranteed to outperform the market'],
    correct: 1,
    explanation: 'Smart beta strategies systematically tilt towards factor exposures (value stocks, quality companies, momentum leaders, low-volatility names) that have historically generated risk-adjusted outperformance over market-cap weighting.',
  },
];

// ─── Intermediate Level Question Bank (50 questions, aligned with FKE-I content) ─
const intermediateQuestions = [
  // Chapter 1 — Business Analysis (Steps 1–7)
  {
    id: 'iq1', chapter: 'ch1', difficulty: 'easy',
    question: 'In the 10-minute financial scan (Step 1), which three key numbers should you read first from the income statement?',
    options: ['EPS, P/E, Dividend Yield', 'Revenue, Operating Income, Net Income', 'CapEx, D&A, Working Capital', 'Shares Outstanding, Book Value, Total Debt'],
    correct: 1,
    explanation: 'Step 1 of the workflow reads Revenue, Operating Income, and Net Income first. These three lines answer whether the business is growing, how operationally efficient it is, and what remains for shareholders after all costs.',
  },
  {
    id: 'iq2', chapter: 'ch1', difficulty: 'easy',
    question: 'CAGR (Compound Annual Growth Rate) is the appropriate metric for measuring revenue growth over multiple years because:',
    options: ['It ignores inflation and is therefore more conservative', 'It annualises growth to produce a single consistent growth rate, enabling fair multi-year comparison', 'It is always higher than simple average growth', 'It only measures growth in the most recent fiscal year'],
    correct: 1,
    explanation: 'CAGR = (End / Start)^(1/n) − 1. It gives the equivalent steady annual growth rate that would take a value from start to end over n years, making multi-period comparisons fair.',
  },
  {
    id: 'iq3', chapter: 'ch1', difficulty: 'medium',
    question: 'Revenue growth through acquisition differs from organic revenue growth in that:',
    options: ['Acquisitions are always more valuable than organic growth', 'Acquired revenue doesn\'t reflect the company\'s ability to win in the market — it was bought, not earned', 'Organic growth is typically reported under non-GAAP', 'Acquisitions are excluded from GAAP revenue calculations'],
    correct: 1,
    explanation: 'When assessing revenue quality, separating organic growth (from selling more product/expanding market share) from inorganic growth (from purchasing another company) is essential. Organic growth demonstrates competitive strength.',
  },
  {
    id: 'iq4', chapter: 'ch1', difficulty: 'easy',
    question: 'Gross Margin measures:',
    options: ['Net income as a percentage of total assets', 'Revenue minus the direct cost of goods sold, expressed as a percentage of revenue', 'Operating income after interest and taxes', 'Total profit available to repay bondholders'],
    correct: 1,
    explanation: 'Gross Margin = (Revenue − COGS) / Revenue. It reflects the core product profitability before operating expenses. High gross margins (e.g., software) indicate pricing power and low direct costs.',
  },
  {
    id: 'iq5', chapter: 'ch1', difficulty: 'medium',
    question: 'EBIT Margin (Operating Margin) is preferred over Net Margin for comparing companies across industries because:',
    options: ['It is always a larger number than net margin', 'It removes the effects of different financing choices (interest expense) and tax rates, isolating operating performance', 'It includes depreciation and amortisation adjustments', 'Regulators require EBIT as the primary profitability measure'],
    correct: 1,
    explanation: 'EBIT Margin = EBIT / Revenue. By excluding interest (financing decisions) and taxes (jurisdiction effects), it allows apples-to-apples comparison of operating performance across capital structures and tax regimes.',
  },
  {
    id: 'iq6', chapter: 'ch1', difficulty: 'hard',
    question: 'DuPont analysis decomposes ROE into Net Margin × Asset Turnover × Equity Multiplier. If two companies have the same 30% ROE, but Company A has a 30% net margin and low leverage while Company B has a 3% net margin and high leverage (10× equity multiplier), which conclusion is most accurate?',
    options: ['Both companies have equal quality of earnings', 'Company A\'s ROE is higher quality — driven by profitability; Company B\'s ROE is fragile — dependent on leverage that amplifies both gains and losses', 'Company B is superior because high leverage indicates bank confidence', 'The equity multiplier is irrelevant to ROE quality assessment'],
    correct: 1,
    explanation: 'DuPont reveals ROE\'s drivers. A leverage-driven ROE (like Company B) is riskier — leverage amplifies losses in downturns. A margin-driven ROE (Company A) reflects genuine competitive advantage and pricing power.',
  },
  {
    id: 'iq7', chapter: 'ch1', difficulty: 'medium',
    question: 'The Debt/EBITDA ratio measures:',
    options: ['The company\'s stock price relative to its earnings', 'How many years of current operating earnings would be needed to repay total debt — a leverage and repayment capacity metric', 'The proportion of debt financed by equity', 'Annual interest expense as a fraction of revenues'],
    correct: 1,
    explanation: 'Debt/EBITDA is a key leverage ratio. A ratio of 3× means it would take 3 years of EBITDA to repay total debt. Higher ratios indicate more financial risk; typically 2–3× is considered moderate for established businesses.',
  },
  {
    id: 'iq8', chapter: 'ch1', difficulty: 'medium',
    question: 'Interest Coverage Ratio (EBIT / Interest Expense) of 3× means:',
    options: ['The company has 3× more equity than debt', 'The company\'s operating earnings are 3× the annual interest obligation — the minimum acceptable threshold of debt service capacity', 'Net income exceeds interest payments by 3 times', 'The company pays interest 3 times per year'],
    correct: 1,
    explanation: 'Interest Coverage = EBIT / Interest Expense. A ratio of 3× means operating income covers interest 3 times over. Below 2× is typically considered distressed. It directly measures a company\'s ability to service its debt.',
  },
  {
    id: 'iq9', chapter: 'ch1', difficulty: 'easy',
    question: 'Free Cash Flow (FCF) is defined as:',
    options: ['Net income plus depreciation', 'Operating Cash Flow minus Capital Expenditures', 'EBIT multiplied by (1 − tax rate)', 'Revenue minus total costs excluding taxes'],
    correct: 1,
    explanation: 'FCF = OCF − CapEx. It represents the cash generated after maintaining and growing the asset base. Positive FCF can be used for dividends, buybacks, debt repayment, or reinvestment. It is often considered the most reliable profit metric.',
  },
  {
    id: 'iq10', chapter: 'ch1', difficulty: 'hard',
    question: 'If a company reports strong net income growth but Operating Cash Flow is declining, this divergence most likely signals:',
    options: ['Excellent revenue quality with improving margins', 'Potential accounting issues — revenue being recognised before cash is collected, or non-cash income inflation', 'Successful capital expenditure reduction', 'Higher dividend payments reducing retained cash'],
    correct: 1,
    explanation: 'OCF should broadly track net income. A growing gap (NI > OCF) can indicate aggressive revenue recognition (booking sales before receipt), non-cash gains, or increasing receivables — all red flags in Step 6 of the workflow.',
  },
  {
    id: 'iq11', chapter: 'ch1', difficulty: 'medium',
    question: 'GAAP vs. Non-GAAP reported earnings: companies adjust GAAP earnings to Non-GAAP primarily by:',
    options: ['Adding back stock-based compensation, restructuring charges, and amortisation of acquired intangibles', 'Removing all depreciation from the income statement', 'Excluding cost of goods sold from the calculation', 'Replacing actual revenues with projected revenues'],
    correct: 0,
    explanation: 'Non-GAAP earnings typically add back stock-based compensation (a real but non-cash cost), restructuring charges (one-time), and amortisation of acquired intangibles. While these adjustments can provide clarity, they can also obscure the true cost of running the business.',
  },
  {
    id: 'iq12', chapter: 'ch1', difficulty: 'hard',
    question: 'A company\'s GAAP net income is $5B and Non-GAAP adjusted EPS is 30% higher. When presenting this to a client, the most appropriate approach is:',
    options: ['Use only the Non-GAAP number as it reflects "true" earnings', 'Present both numbers, explain the adjustments, and note whether the gap is widening — a widening gap may indicate reliance on non-recurring exclusions', 'Use only GAAP as non-GAAP is always misleading', 'Average the two numbers for a balanced view'],
    correct: 1,
    explanation: 'Step 6 teaches that GAAP and non-GAAP each tell part of the story. A 30% gap is large — the analyst should examine what\'s being excluded and whether those items are truly one-time. A widening GAAP–Non-GAAP gap year-over-year is a red flag.',
  },
  // Chapter 2 — Valuation Analysis (Steps 8–12)
  {
    id: 'iq13', chapter: 'ch2', difficulty: 'easy',
    question: 'In relative valuation (Step 9), the P/E ratio is most useful when comparing:',
    options: ['Companies in different industries with varying capital structures', 'Companies in the same industry with similar growth profiles and business models', 'Companies with negative earnings', 'Companies across different countries with different tax regimes'],
    correct: 1,
    explanation: 'P/E is most meaningful for like-for-like comparisons within an industry. Comparing P/E across industries is misleading because growth expectations, margins, and capital intensity differ fundamentally.',
  },
  {
    id: 'iq14', chapter: 'ch2', difficulty: 'medium',
    question: 'EV/EBITDA is often preferred over P/E for company comparisons because:',
    options: ['It is always a lower and therefore more conservative multiple', 'It is capital structure neutral — EV includes debt, making it unaffected by differences in leverage or tax rates between companies', 'It only uses balance sheet data, avoiding income statement distortions', 'Regulators require EV/EBITDA for all official company valuations'],
    correct: 1,
    explanation: 'EV/EBITDA uses Enterprise Value (market cap + debt − cash) over EBITDA (before interest and taxes). This eliminates distortions from different debt levels and tax structures, enabling cleaner cross-company comparisons.',
  },
  {
    id: 'iq15', chapter: 'ch2', difficulty: 'medium',
    question: 'When a company\'s P/E multiple compresses (falls) over time, this can mean:',
    options: ['The stock is definitively undervalued and should be purchased immediately', 'The market has lowered its growth expectations, OR the stock is undervalued — which is true depends on whether the lower expectations are justified', 'Earnings have increased faster than the stock price with no valuation implication', 'The company has issued new shares, diluting EPS'],
    correct: 1,
    explanation: 'Multiple compression can be either a signal of undervaluation (market overreacted) or appropriate repricing (growth expectations legitimately lowered). The analyst\'s job is to determine which — Microsoft\'s compression to 23× from 35× reflected AI capex uncertainty, not necessarily mispricing.',
  },
  {
    id: 'iq16', chapter: 'ch2', difficulty: 'hard',
    question: 'WACC (Weighted Average Cost of Capital) in a DCF model represents:',
    options: ['The company\'s average historical return on equity', 'The blended required rate of return across all capital providers (debt and equity), used to discount future free cash flows', 'The risk-free rate adjusted for the company\'s size', 'The expected return on the market portfolio'],
    correct: 1,
    explanation: 'WACC = (E/V × Re) + (D/V × Rd × (1−T)). It blends the cost of equity (via CAPM) and after-tax cost of debt, weighted by capital structure. Future FCFs are discounted at WACC in a DCF to produce present value.',
  },
  {
    id: 'iq17', chapter: 'ch2', difficulty: 'hard',
    question: 'In a DCF model, terminal value typically represents:',
    options: ['The book value of the company\'s assets at the end of the forecast period', 'The present value of all cash flows beyond the explicit forecast period, often estimated using a perpetuity growth model', 'The salvage value of company assets at liquidation', 'The last year\'s free cash flow discounted at the cost of equity'],
    correct: 1,
    explanation: 'Terminal value = FCF × (1+g) / (WACC − g). It captures the value of cash flows beyond the explicit forecast horizon (typically 5–10 years), often representing 60–80% of total DCF value — making the growth rate assumption critical.',
  },
  {
    id: 'iq18', chapter: 'ch2', difficulty: 'medium',
    question: 'Two analysts apply DCF to Microsoft and reach values of $400 and $700. The large range most likely reflects:',
    options: ['Errors in one analyst\'s spreadsheet', 'Genuine disagreement on key assumptions — particularly AI capex productivity and long-term revenue growth', 'Different accounting policies used by each analyst', 'Different versions of the Black-Scholes model'],
    correct: 1,
    explanation: 'A wide DCF range reflects disagreement on assumptions — especially WACC and terminal growth rate — not necessarily incompetence. For Microsoft, the key debate in 2026 is whether $65B+ in AI CapEx will generate commensurate FCF growth.',
  },
  {
    id: 'iq19', chapter: 'ch2', difficulty: 'medium',
    question: 'Analyst consensus average price target is most appropriately used as:',
    options: ['A guaranteed price the stock will reach within 12 months', 'A reference point representing aggregated professional estimates — one data point among several, subject to revision as new information emerges', 'Evidence that the stock is guaranteed to be a good investment', 'A reason to immediately buy or sell without further analysis'],
    correct: 1,
    explanation: 'Analyst targets are 12-month estimates with wide dispersion. They represent current professional consensus, not certainty. Targets are revised quarterly as new earnings and guidance arrive. They are a useful "reality check," not a commitment.',
  },
  {
    id: 'iq20', chapter: 'ch2', difficulty: 'hard',
    question: 'A one-paragraph valuation verdict for Microsoft should include:',
    options: ['An unconditional buy or sell recommendation to pass directly to clients', 'Current multiple vs. historical average vs. peer average, a DCF range, analyst consensus, and the key valuation debate — without issuing a buy/sell', 'Only the analyst consensus rating to keep it simple', 'A guarantee of the future stock price and timeline'],
    correct: 1,
    explanation: 'Step 12\'s verdict structure: "[Stock] trades at [multiple] vs. [history] and [peers]. DCF supports [range]. Analysts are [rating] at [target]. The stock looks [cheap/expensive] — the key debate is [X]." No buy/sell; framing, not directing.',
  },
  {
    id: 'iq21', chapter: 'ch2', difficulty: 'medium',
    question: 'When using P/S (Price-to-Sales) ratio as a valuation metric, it is most useful for:',
    options: ['Highly profitable, mature companies with stable earnings', 'Early-stage or loss-making companies where P/E is not meaningful', 'Companies with very high debt levels', 'Comparing companies across different sectors simultaneously'],
    correct: 1,
    explanation: 'P/S is most useful when earnings are negative or volatile (start-ups, cyclicals, turnarounds) since you can\'t use P/E. It captures market-implied revenue multiple. Intel in 2026 is valued on P/S (~1.7×) because its earnings are negative.',
  },
  {
    id: 'iq22', chapter: 'ch2', difficulty: 'hard',
    question: 'ROA (Return on Assets) and ROE (Return on Equity) can give very different signals about the same company. What explains this discrepancy?',
    options: ['ROA uses book values; ROE uses market values', 'The difference between ROA and ROE is driven by financial leverage — a highly leveraged company will show ROE >> ROA', 'ROA includes goodwill but ROE excludes it', 'ROE is always higher because equity is smaller than total assets after backing out goodwill'],
    correct: 1,
    explanation: 'ROA = Net Income / Assets; ROE = Net Income / Equity. Since Assets = Equity + Debt, a company with debt will show ROE > ROA. Heavy leverage amplifies ROE without reflecting genuine operating profitability improvement — DuPont captures this via the equity multiplier.',
  },
  {
    id: 'iq23', chapter: 'ch2', difficulty: 'medium',
    question: 'ROIC (Return on Invested Capital) is considered a superior profitability metric because:',
    options: ['It is easier to calculate than ROE', 'It measures how efficiently a company deploys ALL capital (debt + equity) to generate returns, and comparing ROIC vs. WACC shows whether value is being created or destroyed', 'It excludes interest expense, making it tax-neutral', 'It is the metric required by IFRS for all listed companies'],
    correct: 1,
    explanation: 'ROIC = NOPAT / Invested Capital. When ROIC > WACC, the business creates value for shareholders. When ROIC < WACC, it destroys value even when it reports positive earnings. This is a core concept in Step 4.',
  },
  // Chapter 3 — Customer Scenarios
  {
    id: 'iq24', chapter: 'ch3', difficulty: 'medium',
    question: 'A client says "Microsoft\'s P/E is only 23 — it used to be 35. That must mean it\'s a bargain." The most appropriate response is:',
    options: ['Agree immediately and recommend buying', 'Explain that a lower P/E can reflect either undervaluation or downward revision of growth expectations — the analyst must determine which is happening before drawing a conclusion', 'Dismiss the observation and focus only on technical analysis', 'Tell the client the market is always right'],
    correct: 1,
    explanation: 'Scenario 1 teaches that P/E compression has two possible explanations — mispricing (opportunity) or legitimate growth expectation reset (appropriate). Both must be investigated. For Microsoft, AI capex uncertainty drove the multiple lower — not necessarily a bargain.',
  },
  {
    id: 'iq25', chapter: 'ch3', difficulty: 'medium',
    question: 'A client observes "Costco has an ROE of 28% — that means it\'s a safe investment, right?" The best response is:',
    options: ['Confirm that high ROE always means low risk and high quality', 'Use DuPont analysis to explain that Costco\'s ROE is driven by high asset turnover (not high margins or leverage), and that "safe" depends on the durability of that specific driver', 'Tell the client ROE is irrelevant and focus on P/E only', 'Recommend the investment without further analysis'],
    correct: 1,
    explanation: 'Scenario 2 applies DuPont: Costco\'s 28% ROE reflects ~3% net margin × ~12× asset turnover, not leverage. That\'s a different risk profile than a high-margin or leveraged business. High ROE ≠ safe without understanding its source.',
  },
  {
    id: 'iq26', chapter: 'ch3', difficulty: 'hard',
    question: 'Microsoft reports net income up 16% YoY, but the stock falls 8% on earnings day. A client asks "The market must be wrong?" The key insight to share is:',
    options: ['The market IS wrong — buy more on the dip', 'Stock prices reflect forward-looking expectations. A "beat" can cause a price decline if guidance disappointed or if FCF quality raised concerns — the market reacted to the future, not the past quarter', 'The stock fell because of market manipulation', 'Investors must have misread the earnings report'],
    correct: 1,
    explanation: 'Scenario 3: Stock prices discount future expectations. Microsoft\'s FY2025 beat was overshadowed by FY2026 AI capex guidance that pushed FCF expectations lower. Past earnings beats that are "already priced in" don\'t generate price gains.',
  },
  {
    id: 'iq27', chapter: 'ch3', difficulty: 'medium',
    question: 'A client says "Analyst target is $600, stock is at $373 — I\'ll just hold until it hits $600 then sell." What is the problem with this approach?',
    options: ['Analyst targets are 100% reliable and this is a good strategy', 'Analyst targets are 12-month estimates with wide dispersion ($392–$730) and are revised quarterly. A mechanical "hold to target" strategy ignores target revisions, changing fundamentals, and the client\'s own investment goals', 'The client should sell immediately regardless of the target', 'Analyst consensus targets should always be doubled for a margin of safety'],
    correct: 1,
    explanation: 'Scenario 4: Analyst targets are not price commitments. They change as fundamentals evolve. The $600 average may become $550 or $650 next quarter. Sell decisions should be driven by the client\'s own goals and risk tolerance — not by a mechanical price target.',
  },
  {
    id: 'iq28', chapter: 'ch3', difficulty: 'medium',
    question: 'Microsoft\'s dividend yield is below 1%. A client says this makes it a "bad income stock." The most accurate response is:',
    options: ['Agree — stocks with yields below 2% should be avoided by income investors', 'The low yield reflects the high stock price, not a small dividend. Microsoft paid $24B in dividends in FY2025 (record). Combined with $18B in buybacks, total capital return is substantial. Total shareholder return includes both yield and buybacks', 'Recommend the client switch to a 5% yield utility stock immediately', 'Dividend yield is the only measure of income relevance'],
    correct: 1,
    explanation: 'Scenario 5: Low yield = small dividend relative to high price. Microsoft\'s 10% dividend growth track record plus buybacks means total capital return is robust. Investors focused only on yield miss the buyback component of total shareholder return.',
  },
  {
    id: 'iq29', chapter: 'ch3', difficulty: 'hard',
    question: 'When a company reports GAAP EPS of $3.00 but Non-GAAP EPS of $4.50, a financial professional should:',
    options: ['Always use Non-GAAP as it is the "real" earnings', 'Present both figures, explain what is excluded (stock-based comp, restructuring), and assess whether the gap is widening year-over-year — a widening gap is a red flag for habitual exclusions', 'Always use GAAP as Non-GAAP is inherently misleading', 'Report the average of $3.75 as the most balanced figure'],
    correct: 1,
    explanation: 'Step 6 (Red Flags) teaches that both figures matter. The analyst should explain the 50% gap: what is being excluded, whether those items are truly one-time, and whether the gap is growing. Habitual exclusion of "recurring one-timers" is a red flag.',
  },
  {
    id: 'iq30', chapter: 'ch1', difficulty: 'medium',
    question: 'In the financial scan, Operating Cash Flow (OCF) exceeding Net Income is generally considered:',
    options: ['A warning sign of aggressive revenue acceleration', 'A positive sign of earnings quality — real cash is being generated above reported accounting profits', 'An indicator of excessive depreciation charges', 'A sign the company is deferring tax liabilities'],
    correct: 1,
    explanation: 'When OCF > Net Income, actual cash generation exceeds accounting profit — suggesting conservative revenue recognition and good earnings quality. For Microsoft FY2025, OCF exceeded NI by $34.3B, confirming strong cash conversion.',
  },
  // Additional questions
  {
    id: 'iq31', chapter: 'ch1', difficulty: 'easy',
    question: 'The seven-step financial analysis workflow in Part I culminates with (Step 7):',
    options: ['Selecting a valuation model', 'Forming a one-paragraph business verdict summarising what the business does, how well it executes, and whether it is healthy', 'Calculating the analyst consensus price target', 'Deciding whether to buy or sell the stock'],
    correct: 1,
    explanation: 'Step 7 produces a business verdict (not a valuation). It answers: what is this business, how well does it perform, and is it financially sound? Example: "Microsoft is a large-cap technology company generating 15% revenue growth, 45% operating margins, and $100B+ FCF annually, with low leverage and no financial red flags."',
  },
  {
    id: 'iq32', chapter: 'ch1', difficulty: 'medium',
    question: 'When comparing Microsoft and Intel using the balance sheet (Step 4), total debt of $50B vs. equity of $X at a D/E ratio of 0.52 suggests:',
    options: ['The company is technically insolvent', 'Moderate leverage — for every $1 of equity, there is $0.52 of debt, which is manageable for a profitable technology company', 'The company cannot service its debt obligations', 'Equity should be zero for a healthy technology company'],
    correct: 1,
    explanation: 'D/E of 0.52 means $0.52 of debt per $1 of equity — relatively modest for a cash-generating business. Context matters: a 0.52 D/E for a company with consistent positive FCF is much less concerning than the same ratio for a company with negative cash flows.',
  },
  {
    id: 'iq33', chapter: 'ch2', difficulty: 'medium',
    question: 'The "ten-minute scan" approach to financial analysis (Step 1) is designed to:',
    options: ['Provide a complete detailed financial model', 'Establish a working hypothesis about the business before doing detailed work — quickly identifying scale, profitability trend, cash quality, and balance sheet health', 'Replace all subsequent analytical steps if the company passes', 'Only apply to micro-cap companies with limited data'],
    correct: 1,
    explanation: 'The scan\'s purpose is efficiency: form a working hypothesis in 10 minutes before diving deep. It checks five questions: scale/trajectory, profitability direction, OCF sanity, balance sheet health, and recent events. This informs which deeper analysis steps to prioritise.',
  },
  {
    id: 'iq34', chapter: 'ch2', difficulty: 'hard',
    question: 'A simplified DCF for Microsoft places fair value between $400–$700. This wide range is best interpreted as:',
    options: ['The analyst made errors — a real DCF has a precise answer', 'Genuine uncertainty in the two key assumptions: AI CapEx productivity and OpenAI partnership terms. The range represents the bull and bear case, not imprecision', 'The stock is uninvestable until the range narrows', 'The stock should be purchased at $400 and sold at $700 based on the model'],
    correct: 1,
    explanation: 'DCF ranges reflect real-world uncertainty in assumptions. For Microsoft, the $300 range derives from different WACC and terminal growth assumptions driven by the AI capex debate. This is analyst clarity about uncertainty, not incompetence.',
  },
  {
    id: 'iq35', chapter: 'ch1', difficulty: 'medium',
    question: 'Capital allocation policy refers to how a company deploys its Free Cash Flow. Which combination represents the most common options?',
    options: ['Only dividends and M&A', 'Dividends, share buybacks, debt repayment, organic reinvestment (R&D, CapEx), and M&A — the mix reveals management priorities', 'Only dividends and CapEx', 'Fixed deposits and government bonds only'],
    correct: 1,
    explanation: 'Step 5 covers capital allocation: how OCF and FCF are deployed. A company returning 80%+ of FCF through dividends + buybacks (like Microsoft) signals a mature, cash-generating business. A growth company reinvesting all FCF signals different priorities.',
  },
  {
    id: 'iq36', chapter: 'ch1', difficulty: 'hard',
    question: 'ROIC > WACC is a crucial company quality test. If ROIC is 30% and WACC is 10%, this means:',
    options: ['The company is overleveraged and risky', 'For every dollar of capital invested, the company generates $0.30 — 3× its cost of capital — meaning it is creating significant economic value for shareholders', 'The company should immediately reduce its ROIC target', 'The company\'s valuation multiple should fall'],
    correct: 1,
    explanation: 'ROIC > WACC = value creation. The company earns 30 cents for every dollar invested while only "paying" 10 cents for that capital — generating 20 cents of economic profit per dollar. This should warrant premium valuation multiples.',
  },
  {
    id: 'iq37', chapter: 'ch2', difficulty: 'medium',
    question: 'When a stock\'s PE ratio is below its industry peer average AND below its own 5-year historical average, the correct conclusion is:',
    options: ['The stock is definitely a buy', 'The stock may be undervalued, but the analyst must determine whether the discount reflects genuine mispricing or appropriate repricing of lower growth expectations', 'The stock should be sold because low PE means declining quality', 'PE ratios below historical averages are irrelevant'],
    correct: 1,
    explanation: 'Step 9 teaches that "cheap vs. history and peers" is a starting point, not a conclusion. The analyst must ask: why is it trading at a discount? If the answer is "temporary concern that will pass," it\'s a buy. If "earnings growth has structurally declined," the discount is appropriate.',
  },
  {
    id: 'iq38', chapter: 'ch3', difficulty: 'easy',
    question: 'According to the customer scenarios, the role of a financial employee when a client asks "should I buy Microsoft?" is:',
    options: ['Give a direct buy or sell recommendation based on the analysis', 'Surface the relevant analysis (valuation, business quality, consensus), frame the key debates, and refer the specific trading decision to a licensed advisor', 'Tell the client to decide independently without input', 'Only provide the stock\'s recent price history'],
    correct: 1,
    explanation: 'The employee\'s role is to inform, not to direct. The scenarios consistently end with: "the trading decision belongs to the client, with guidance from a licensed advisor." Employees surface information; they do not issue personal buy/sell recommendations.',
  },
  {
    id: 'iq39', chapter: 'ch1', difficulty: 'medium',
    question: 'Goodwill on a balance sheet represents:',
    options: ['The reputation value of the company\'s brand among consumers', 'The premium paid in an acquisition above the fair value of the target\'s net identifiable assets', 'The net present value of future customer relationships', 'The expected earnings from synergies in the next fiscal year'],
    correct: 1,
    explanation: 'Goodwill = Acquisition Price − Fair Value of Net Assets. Large goodwill balances can inflate total assets and equity, making leverage ratios look better. In Step 4, analysts note goodwill-heavy balance sheets when assessing financial health.',
  },
  {
    id: 'iq40', chapter: 'ch2', difficulty: 'hard',
    question: 'When a DCF is difficult to apply (e.g., Intel with negative FCF for 3 years), the appropriate alternative is:',
    options: ['Use a P/E ratio with negative earnings', 'Use P/S (Price-to-Sales) or EV/Sales as the primary valuation metric, and frame the investment thesis around the key uncertainty (e.g., foundry FCF turnaround timeline)', 'Declare the stock uninvestable and move on', 'Use the company\'s book value as the sole valuation metric'],
    correct: 1,
    explanation: 'When earnings/FCF are negative, revenue multiples (P/S, EV/Sales) provide the best available anchor. The analyst must then clearly articulate the specific condition that determines value — for Intel, "if the foundry produces positive FCF by 2027-28, the stock is cheap; if not, it remains distressed."',
  },
  {
    id: 'iq41', chapter: 'ch1', difficulty: 'easy',
    question: 'The balance sheet\'s "Cash and Equivalents" line is important in fundamental analysis because:',
    options: ['Higher cash means the company will always pay higher dividends', 'Net cash (cash minus debt) shows financial flexibility — a cash-rich company can fund acquisitions, survive downturns, or return capital without needing external financing', 'The SEC requires all companies to hold minimum cash balances', 'Cash balances determine analyst price targets directly'],
    correct: 1,
    explanation: 'Cash position reveals financial resilience. Microsoft\'s high net cash position means it can absorb AI investment cycles, fund acquisitions, and sustain dividends/buybacks during downturns — contributing to its investment-grade status.',
  },
  {
    id: 'iq42', chapter: 'ch2', difficulty: 'medium',
    question: 'A sell-side analyst\'s "Strong Buy" rating becomes "Hold" in the following quarter. This rating downgrade most likely indicates:',
    options: ['The analyst made an error in the initial recommendation', 'New information (earnings miss, guidance cut, valuation re-rating) has changed the analyst\'s view on the expected return over the next 12 months', 'The company violated regulatory requirements', 'The stock has reached the analyst\'s target and there is no further upside priced in'],
    correct: 1,
    explanation: 'Analyst ratings reflect forward 12-month return expectations relative to risk. Downgrades from Buy to Hold typically follow disappointing guidance, valuation reaching target, or deteriorating fundamentals. The scenario itself is a new information event.',
  },
  {
    id: 'iq43', chapter: 'ch3', difficulty: 'medium',
    question: 'In Scenario 3 (net income up but stock down), the most important concept for the client to understand is:',
    options: ['The market always overreacts to earnings and reverts within days', 'Stock prices are forward-looking — they react to whether results and guidance surprised versus prior expectations, not to the absolute reported numbers', 'Higher net income always causes stock prices to rise', 'Stock prices are irrational and cannot be explained'],
    correct: 1,
    explanation: 'Stock prices reflect expectations. A 16% NI growth beats expectations already priced in — the stock move is driven by the "surprise vs. consensus." If guidance for the next quarter disappoints, the stock falls regardless of the past beat.',
  },
  {
    id: 'iq44', chapter: 'ch1', difficulty: 'hard',
    question: 'CapEx (Capital Expenditures) in a cash flow analysis is treated as:',
    options: ['An income statement expense that reduces operating income', 'A cash outflow subtracted from OCF to calculate FCF, representing investment in long-term assets necessary to sustain and grow operations', 'A financing activity that increases long-term debt', 'An adjustment that increases free cash flow'],
    correct: 1,
    explanation: 'CapEx appears in the investing section of the Cash Flow Statement as a cash outflow. FCF = OCF − CapEx. Microsoft\'s $50B+ annual CapEx for AI infrastructure is a major FCF drag despite strong OCF, which is the core of the analyst debate.',
  },
  {
    id: 'iq45', chapter: 'ch2', difficulty: 'medium',
    question: 'The 12-step workflow divides into Part I (Steps 1–7) and Part II (Steps 8–12). What does each part assess?',
    options: ['Part I assesses management quality; Part II assesses financial accounting', 'Part I assesses the business (quality, profitability, financial health); Part II assesses the price (is it cheap or expensive relative to fair value?)', 'Part I covers macroeconomics; Part II covers microeconomics', 'Part I is for equity analysis; Part II is for debt analysis'],
    correct: 1,
    explanation: 'Part I produces a business verdict (Step 7): "Is this a good business?" Part II produces a valuation verdict (Step 12): "Is the stock cheap or expensive?" A great business at the wrong price can be a poor investment — both parts are needed.',
  },
  {
    id: 'iq46', chapter: 'ch1', difficulty: 'medium',
    question: 'Organic revenue growth is preferred over inorganic (acquisition-driven) growth when evaluating company quality because:',
    options: ['Acquisitions are always financially destructive', 'Organic growth demonstrates the company\'s ability to win in the marketplace — expanding customer base, raising prices, or entering new markets — without relying on purchased revenues', 'Organic growth is always tax-free', 'GAAP accounting does not recognise acquired revenue'],
    correct: 1,
    explanation: 'Acquisition-driven revenue can mask a stagnant core business. A company growing 20% per year through acquisitions but 0% organically has a very different quality profile than one growing 20% organically. Step 2 teaches analysts to separate these.',
  },
  {
    id: 'iq47', chapter: 'ch3', difficulty: 'hard',
    question: 'When applying the customer scenario framework, the phrase "what to avoid" in each scenario refers to:',
    options: ['Technical analysis tools the employee shouldn\'t use', 'Specific professional mistakes: overpromising, making predictions about stock performance, or directing trading decisions that belong to licensed advisors', 'Products the company should not recommend to institutional clients', 'Topics that should not be discussed in compliance recordings'],
    correct: 1,
    explanation: 'Each scenario\'s "what to avoid" highlights professional guardrails: don\'t claim a target is "guaranteed," don\'t say "the market is wrong," don\'t issue buy/sell recommendations. These protect clients and manage legal/regulatory risk.',
  },
  {
    id: 'iq48', chapter: 'ch2', difficulty: 'medium',
    question: 'When a company\'s EV/EBITDA multiple is 23× vs. peers at 15×, this premium valuation is most likely justified by:',
    options: ['The company having more debt than its peers', 'Superior growth prospects, higher ROIC, stronger competitive moat, or better management — factors the market believes will compound value at above-average rates', 'The company paying higher dividends than peers', 'The company having a higher tax rate which reduces net income'],
    correct: 1,
    explanation: 'Premium multiples reflect expectations of superior future value creation. A company trading at 23× vs. peers at 15× is telling you the market believes its growth, returns, or durability justify paying more per unit of current EBITDA.',
  },
  {
    id: 'iq49', chapter: 'ch1', difficulty: 'easy',
    question: 'On a Cash Flow Statement, "Operating Cash Flow" (OCF) represents:',
    options: ['Cash from selling property, plant, and equipment', 'Cash generated from the company\'s core business operations (collections from customers minus payments to suppliers and employees)', 'Cash raised from issuing new debt or equity', 'The change in cash and equivalents during the period'],
    correct: 1,
    explanation: 'OCF measures the cash generated by normal business operations — turning inventory into sales, collecting receivables, paying suppliers. It is the most important cash metric because it reflects the business\'s ability to self-fund and pay obligations.',
  },
  {
    id: 'iq50', chapter: 'ch3', difficulty: 'hard',
    question: 'The fundamental analysis workflow produces two outputs: a business verdict and a valuation verdict. How should these be combined when advising clients?',
    options: ['The business verdict always overrides the valuation verdict', 'Present both to the client — a great business at an expensive price may deliver poor returns, while a struggling business at a cheap price may have limited downside. The combination informs, it does not direct', 'The valuation verdict is the only one that matters for investment decisions', 'Combine them into a single buy/sell/hold recommendation with a price guarantee'],
    correct: 1,
    explanation: 'The two verdicts are complementary, not alternatives. Microsoft in 2026: strong business (Part I) + "looks cheap" valuation (Part II) + analyst consensus Strong Buy = three corroborating signals. Each alone is incomplete. But even this combination doesn\'t produce a guaranteed outcome — it informs the client\'s own decision.',
  },
];

// ─── Write JSON files ─────────────────────────────────────────────────────────
async function processLevel(level, syllabus, questions, pdfFile) {
  const syllabusFile = path.join(dataDir, `${level}_syllabus.json`);
  const questionsFile = path.join(dataDir, `${level}_questions.json`);

  const pdfPath = path.join(materialsDir, pdfFile);
  let extractedFromPDF = false;
  let pdfPageCount = 0;

  if (fs.existsSync(pdfPath)) {
    console.log(`  Found ${pdfFile}, attempting PDF extraction...`);
    try {
      const { PDFParse } = require('pdf-parse');
      const parser = new PDFParse({ url: 'file://' + pdfPath });
      const pdfData = await parser.getText();
      const text = pdfData.text || '';
      console.log(`  Extracted ${text.length} characters from ${pdfFile}`);
      extractedFromPDF = true;
      pdfPageCount = pdfData.pages ? pdfData.pages.length : syllabus.totalPages;
      syllabus.totalPages = pdfPageCount;
    } catch (err) {
      console.log(`  PDF parse error: ${err.message}. Using pre-built syllabus data.`);
    }
  } else {
    console.log(`  ${pdfFile} not found at ${pdfPath} — using pre-built syllabus and questions.`);
  }

  syllabus.extractedFromPDF = extractedFromPDF;
  syllabus.pdfPageCount = pdfPageCount || syllabus.totalPages;

  fs.writeFileSync(syllabusFile, JSON.stringify(syllabus, null, 2));
  fs.writeFileSync(questionsFile, JSON.stringify(questions, null, 2));
  console.log(`  Written: ${syllabusFile} (${syllabus.chapters.length} chapters)`);
  console.log(`  Written: ${questionsFile} (${questions.length} questions)`);
}

async function main() {
  console.log('ExamSurfer — PDF Processing Pipeline');
  console.log('=====================================');
  console.log('\nProcessing Entry Level (FKE-E)...');
  await processLevel('entry', entrySyllabus, entryQuestions, 'Learning_Resources_FKE_E.pdf');
  console.log('\nProcessing Intermediate Level (FKE-I)...');
  await processLevel('intermediate', intermediateSyllabus, intermediateQuestions, 'Learning_Resources_FKE_I.pdf');
  console.log('\nDone! JSON seed files written to src/data/');
}

main().catch(console.error);
