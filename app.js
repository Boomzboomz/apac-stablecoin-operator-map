(function () {
  "use strict";

  /* ------------------------------------------------------------------ data */
  var AS_OF = "2026-12-21";
  var ND = "Not publicly disclosed";

  // Every source in the research file. kind: official | issuer | undefined (secondary)
  var SOURCES = {
    themigration: ["The Migration: USDC market cap (20 Dec 2026)", "https://themigration.org/assets/usdc/"],
    usyc: ["Crypto Briefing: Circle USYC", "https://cryptobriefing.com/circle-usyc-largest-tokenized-treasury-product/"],
    stableregistry: ["Stable Registry: USDC vs USDG", "https://stableregistry.com/compare/usdc-vs-usdg/"],
    cryptoeconomy: ["Crypto Economy: USDC, USDG and EBA data", "https://crypto-economy.com/circles-usdc-holds-95-of-europes-regulated-stablecoin-market-eba-data-shows/"],
    xusd: ["CryptoCoin.News: StraitsX XUSD", "https://cryptocoin.news/stablecoins/straitsx-xusd/"],
    xsgd: ["CryptoCoin.News: XSGD", "https://cryptocoin.news/stablecoins/xsgd/"],
    monad: ["Fintech News Singapore: StraitsX on Monad in 2027", "https://fintechnews.sg/138322/digitalassets/straitsx-xsgd-xusd-monad-2027/"],
    hkrulebook: ["Stablecoin Rulebook: Hong Kong’s first licences (updated 15 Dec 2026)", "https://stablecoinrulebook.com/hong-kong-stablecoins-ordinance-first-licences/"],
    anchorpoint: ["Anchorpoint: ChinaAMC and HKDAP announcement (18 Sep 2026, PDF)", "https://anchorpoint.hk/uploads/2026/09/ChinaAMC-Completes-Hong-Kongs-First-Investment-Use-Case-Enabled-by-HKDAP-for-Digital-Fund-Transactions.pdf", "issuer"],
    jproutes: ["Pro Innovation: Japan stablecoin issuer routes (23 Sep 2026)", "https://www.pro-innovation.net/blogs/posts/japan-stablecoin-issuer-routes-2026"],
    franklin33: ["Crypto Briefing: Franklin Templeton at $3.3B", "https://cryptobriefing.com/franklin-templeton-tokenized-t-bills-3-3-billion/"],
    franklindbs: ["Franklin Templeton: Singapore fund with DBS (10 Nov 2025)", "https://www.franklintempleton.com.sg/press-releases/franklin-templeton-collaborates-with-dbs-bank-to-launch-singapores-first-tokenized-retail-fund", "issuer"],
    castle: ["Castle Labs: Tokenized Treasuries", "https://castlelabs.io/research/tokenized-treasuries"],
    cryptonews: ["CryptoNews.net: BUIDL", "https://cryptonews.net/news/finance/33900244/"],
    rwatracker: ["RWA Tracker", "https://www.rwatracker.app/"],
    rwaf: ["RWAF: Ondo Finance, RWA issuers (Dec 2026)", "https://www.rwaf.xyz/research/ondo-finance-rwa-issuers-dec-2026/"],
    ledger: ["Ledger Insights: 24/7 trading of retail tokenised MMFs in Hong Kong", "https://www.ledgerinsights.com/hong-kong-launches-regulated-24-7-trading-of-retail-tokenized-money-market-funds/"],
    catalyx: ["Catalyx: Standard Chartered tokenised MMFs", "https://tokenization.catalyx.solutions/use-cases/standard-chartered-tokenized-money-market-funds"],
    cammf: ["RWA.xyz: CAMMF", "https://app.rwa.xyz/assets/CAMMF"],
    mas: ["MAS media release (1 Sep 2026)", "https://www.mas.gov.sg/news/media-releases/2026/mas-consults-on-legislative-amendments-to-implement-stablecoin-regulatory-framework", "official"],
    sgrulebook: ["Stablecoin Rulebook: MAS consultation", "https://stablecoinrulebook.com/singapore-stablecoin-framework-mas-consultation/"],
    rsm: ["RSM Singapore: what P015-2026 proposes", "https://www.rsm.global/singapore/insights/mas-regulated-stablecoins-what-p015-2026-proposes-and-what-prepare"],
    lawasia: ["Law.asia: Hong Kong licensing regime", "https://law.asia/hong-kong-stablecoin-licensing-regime/"],
    theblock: ["The Block: Japan trust-type tax reporting proposal (18 Dec 2026)", "https://www.theblock.co/news/regulation/2026-12-18-japan-tax-reporting-trust-type-stablecoins-456092"],
    achivx: ["Achivx: Japan PSA register overview (Nov 2026)", "https://achivx.org/regulation/japan/"],
    maxbit: ["MaxBit / DefiLlama: stablecoin supply (20 Dec 2026)", "https://maxbit.cc/stablecoin-market-cap"],
    insider: ["Stablecoin Insider: stablecoin corridors in Asia (6 Oct 2026)", "https://stablecoininsider.org/stablecoin-corridors-in-asia/"],
    amlzone: ["AML Zone: UAE licensing guide (updated 26 Nov 2026)", "https://amlzone.com/blog/stablecoin-licence-uae"],
    regalert: ["RegAlert: UAE guide (2026)", "https://regalert.today/guides/stablecoins/AE"],
    regwatch: ["RegWatch: GENIUS Act tracker (2 Oct 2026)", "https://www.regwatch.io/blog/genius-act-implementation-tracker"],
    gid: ["Global Investor Daily: GENIUS Act effective date", "https://globalinvestordaily.com/688/"],
    fdic: ["FDIC board memo on the GENIUS Act (PDF)", "https://www.fdic.gov/board/board-memo-genius-ppsi.pdf", "official"],
    fti: ["FTI Treasury: policy implications", "https://www.ftitreasury.com/stablecoins-treasury-policy/"],
    remit: ["RemitRoutes: World Bank remittance cost report", "https://remitroutes.com/blog/world-bank-remittance-cost-report-2026"],
    bis: ["BIS Working Paper No. 1385 (19 Oct 2026)", "https://www.bis.org/publications/working-paper-1385-competing-rails-crossborder-payments-banks-fintechs-and-stablecoins", "official"],
    dollars: ["DollarsAndSense: overseas PayNow transfers", "https://dollarsandsense.sg/duitnow-promptpay-upi-guide-overseas-paynow-transfers/"],
    abs: ["Association of Banks in Singapore: e-payment methods (PDF)", "https://abs.org.sg/docs/library/overview-of-all-e-payment-methods.pdf", "official"],
    hitpay: ["HitPay: PromptPay", "https://hitpayapp.com/sg/promptpay"]
  };

  var SOURCE_GROUPS = [
    ["Stablecoin operators", ["themigration", "usyc", "stableregistry", "cryptoeconomy", "xusd", "xsgd", "monad", "hkrulebook", "anchorpoint", "jproutes"]],
    ["Tokenised fund operators", ["franklin33", "franklindbs", "castle", "cryptonews", "rwatracker", "rwaf", "ledger", "catalyx", "cammf"]],
    ["APAC regulation and stablecoin supply", ["mas", "sgrulebook", "rsm", "lawasia", "theblock", "achivx", "maxbit"]],
    ["Also in the research file, not used for a figure on this page", ["insider", "amlzone", "regalert", "regwatch", "gid", "fdic", "fti", "remit", "bis", "dollars", "abs", "hitpay"]]
  ];

  var GATES = {
    category: {
      label: "Category",
      options: [["stablecoin", "Institutional Stablecoin"], ["mmf", "Tokenised MMF"], ["dual", "Dual (Stablecoin + MMF)"]],
      pass: { stablecoin: "offers a stablecoin", mmf: "offers a tokenised MMF, Treasury or yield product", dual: "offers both a stablecoin and a tokenised fund" },
      fail: { stablecoin: "does not offer a stablecoin here", mmf: "does not offer a tokenised MMF, Treasury or yield product here", dual: "does not offer both a stablecoin and a tokenised fund here" }
    },
    jurisdiction: {
      label: "Jurisdiction",
      options: [["sg", "Singapore (MAS)"], ["hk", "Hong Kong (HKMA/SFC)"], ["jp", "Japan (FSA)"], ["global", "Global / Cross-Border APAC"]],
      pass: { sg: "has a cited MAS licence or MAS-regulated fund", hk: "has a cited HKMA licence or SFC-authorised fund", jp: "has a cited FSA registration or registered distributor", global: "has cited global reach, or a presence in more than one APAC jurisdiction" },
      fail: { sg: "has no cited MAS licence or MAS-regulated fund", hk: "has no cited HKMA licence or SFC-authorised fund", jp: "has no cited FSA registration or registered distributor", global: "has a cited presence in one APAC jurisdiction only" }
    },
    access: {
      label: "Access tier",
      options: [["inst", "Institutional Only"], ["retail", "Retail & Institutional"], ["nonus", "Non-US / APAC Eligible"]],
      pass: { inst: "has only institutional access cited", retail: "has a cited retail channel", nonus: "has cited APAC or non-US availability, without a full statement of investor classes" }
    }
  };

  var SG_CONTEXT = "MAS consulted on 1 Sep 2026 (P015-2026) on the law needed for its single-currency stablecoin framework. Stablecoins outside that framework remain regulated as digital payment tokens.";
  var HK_CONTEXT = "Hong Kong’s Stablecoins Ordinance has been in force since 1 Aug 2025. HKMA has said the total number of licences will remain “very limited”.";
  var JP_CONTEXT = "Japan’s amended Payment Services Act allows three issuer routes: banks, trust companies and fund transfer service providers.";

  // scale: [value or null, product, as-of]
  var OPERATORS = [
    { id: "circle", name: "Circle", product: "USDC & USYC", cat: ["stablecoin", "mmf", "dual"], jur: ["sg", "jp", "global"], access: "nonus",
      category: "Stablecoin (USDC) and tokenised Treasury fund (USYC)",
      regulator: "MAS Major Payment Institution licence (Singapore). In Japan, USDC is distributed by registered exchanges.",
      scale: [["$68.84B", "USDC market cap", "20 Dec 2026"], ["~$2.52B", "USYC on-chain value", "19 Dec 2026"]],
      rails: "USDC: 16 chains. USYC: BNB Chain, Ethereum and others.",
      accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "Singapore and Japan availability is cited, but not which investors may hold USYC.",
      facts: ["USDC’s on-chain market cap was $68.84B across 16 chains on 20 Dec 2026.", "USYC’s on-chain value was about $2.52B on 19 Dec 2026, roughly 20–22% of tracked on-chain Treasury exposure."],
      structure: ["USYC is a tokenised Treasury and short-duration yield fund, which Circle acquired through Hashnote.", "USDC reserve composition: not publicly disclosed in the cited sources."],
      footprint: ["Singapore: MAS Major Payment Institution licence.", "Japan: a second exchange registered to distribute USDC in Aug 2026."],
      sources: ["themigration", "usyc", "jproutes"] },
    { id: "paxos", name: "Paxos", product: "USDG (Global Dollar)", cat: ["stablecoin"], jur: ["sg"], access: "nonus",
      category: "Stablecoin",
      regulator: "MAS-regulated Major Payment Institution, through Paxos Digital Singapore Pte. Ltd.",
      scale: [["$1.5B+", "USDG market cap", "Dec 2026"]],
      rails: null, accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "Issuance from Singapore is cited, but not which investors may use it.",
      facts: ["USDG’s global market cap passed $1.5B and more than doubled in 2026."],
      structure: ["Issued by Paxos Digital Singapore Pte. Ltd. in partnership with the Global Dollar Network.", "Reserve composition: not publicly disclosed in the cited sources."],
      footprint: ["Singapore: the issuing entity is regulated by MAS.", SG_CONTEXT],
      sources: ["stableregistry", "cryptoeconomy"], context: ["mas"] },
    { id: "straitsx", name: "StraitsX", product: "XSGD & XUSD", cat: ["stablecoin"], jur: ["sg", "global"], access: "nonus",
      category: "Stablecoin (SGD and USD)",
      regulator: "MAS Major Payment Institution licences (Singapore)",
      scale: [["$37.1M", "XUSD supply", "Dec 2026"], [null, "XSGD supply", ""]],
      rails: "XUSD: BNB Smart Chain and Ethereum. Monad announced for 2027.",
      accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "ASEAN and APAC payment rails are cited, but not which investors may use them.",
      facts: ["XUSD supply was $37.1M in Dec 2026: $35.0M on BNB Smart Chain and $2.15M on Ethereum.", "StraitsX has announced an expansion to Monad in 2027."],
      structure: ["Two single-currency stablecoins: XSGD (Singapore dollar) and XUSD (US dollar).", "Reserve composition: not publicly disclosed in the cited sources."],
      footprint: ["Headquartered in Singapore, with ASEAN and APAC cross-border payment rails.", "MAS licences PS20200475, PS20200656, PS20200657 and PS20200658.", SG_CONTEXT],
      sources: ["xusd", "xsgd", "monad"], context: ["mas"] },
    { id: "hsbc", name: "HSBC", product: "HSBC RedCoin & HSBC Orion", cat: ["stablecoin"], jur: ["hk"], access: "retail",
      category: "Bank-issued stablecoin and tokenisation platform",
      regulator: "HKMA stablecoin issuer licence, granted 10 Apr 2026 (Hong Kong)",
      scale: [[null, "RedCoin supply", ""]],
      rails: "PayMe. Blockchain: not publicly disclosed.",
      accessText: "Retail users on PayMe. Institutional terms: not publicly disclosed.",
      accessWhy: "RedCoin launched for retail users on PayMe; institutional terms are not stated.",
      facts: ["One of the first two issuers licensed by HKMA, on 10 Apr 2026.", "Launched HSBC RedCoin for retail users on PayMe on 23 Oct 2026."],
      structure: ["RedCoin is issued by The Hongkong and Shanghai Banking Corporation Limited.", "HSBC Orion is the bank’s tokenisation platform. Its volume is not publicly disclosed in the cited sources.", "RedCoin reserve composition: not publicly disclosed in the cited sources."],
      footprint: ["Hong Kong: licensed under the Stablecoins Ordinance.", HK_CONTEXT],
      sources: ["hkrulebook"] },
    { id: "anchorpoint", name: "Anchorpoint Financial", product: "HKDAP", cat: ["stablecoin"], jur: ["hk"], access: "inst",
      category: "Stablecoin (HKD)",
      regulator: "HKMA stablecoin issuer licence, granted 10 Apr 2026 (Hong Kong)",
      scale: [[null, "HKDAP supply", ""]],
      rails: null, accessText: "Institutional beta access since 12 Aug 2026",
      accessWhy: "Only an institutional beta rollout is cited.",
      facts: ["One of the first two issuers licensed by HKMA, on 10 Apr 2026.", "Began the institutional beta rollout of HKDAP on 12 Aug 2026.", "Completed Hong Kong’s first digital fund investment use case in Sep 2026, with ChinaAMC, OSL HK and Standard Chartered."],
      structure: ["HKDAP is a licensed Hong Kong dollar stablecoin issued by Anchorpoint Financial Limited.", "Reserve composition: not publicly disclosed in the cited sources."],
      footprint: ["Hong Kong: licensed under the Stablecoins Ordinance.", HK_CONTEXT],
      sources: ["hkrulebook", "anchorpoint"] },
    { id: "jpyc", name: "JPYC Inc.", product: "JPYC", cat: ["stablecoin"], jur: ["jp"], access: "nonus",
      category: "Stablecoin (JPY)",
      regulator: "FSA-registered Fund Transfer Service Provider since 18 Aug 2025 (Japan)",
      scale: [[null, "JPYC supply", ""]],
      rails: null, accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "Issuance in Japan is cited, but not which investors may use it.",
      facts: ["Registered with Japan’s FSA on 18 Aug 2025.", "Began issuing its yen stablecoin on 27 Oct 2025."],
      structure: ["Issued through the fund transfer service provider route of the Payment Services Act.", "Reserve composition: not publicly disclosed in the cited sources."],
      footprint: ["Japan: FSA-registered.", JP_CONTEXT],
      sources: ["jproutes"] },
    { id: "franklin", name: "Franklin Templeton", product: "BENJI (FOBXX) & DBS Singapore retail fund", cat: ["mmf"], jur: ["sg", "global"], access: "retail",
      category: "Tokenised MMF",
      regulator: "MAS-regulated retail tokenised fund, with DBS Bank (Singapore)",
      scale: [["$3.3B", "Issuer holdings", "19 Dec 2026"], [null, "Singapore fund AUM", ""]],
      rails: "Multi-chain. Chain names: not publicly disclosed.",
      accessText: "Retail and institutional, through DBS in Singapore",
      accessWhy: "Retail and institutional access through DBS is cited.",
      facts: ["The largest tokenised Treasury issuer globally, with $3.3B in holdings on 19 Dec 2026.", "Announced Singapore’s first MAS-regulated tokenised retail money market fund with DBS Bank on 10 Nov 2025."],
      structure: ["The Singapore product is the Franklin Onchain U.S. Dollar Short-Term Money Market Fund.", "BENJI is the token linked to the FOBXX money market fund.", "Size of the Singapore fund: not publicly disclosed in the cited sources."],
      footprint: ["Singapore: retail and institutional access through DBS Bank.", "Global: multi-chain distribution."],
      sources: ["franklin33", "franklindbs"] },
    { id: "blackrock", name: "BlackRock", product: "BUIDL", cat: ["mmf"], jur: ["global"], access: "inst",
      category: "Tokenised liquidity / MMF",
      regulator: null, regulatorNote: "No APAC licence is cited. Singapore and Hong Kong institutional desks gain access through Securitize.",
      scale: [["$2.08B", "BUIDL AUM", "Dec 2026"], ["$2.38B", "BUIDL AUM", "Nov 2026"]],
      rails: "Ethereum and other chains, through Securitize",
      accessText: "Qualified Purchasers and institutions only",
      accessWhy: "It is limited to Qualified Purchasers and institutions.",
      jurNote: { sg: "Singapore institutional desks can gain access through Securitize.", hk: "Hong Kong institutional desks can gain access through Securitize." },
      facts: ["AUM ranged from $2.08B to $2.38B across Nov–Dec 2026.", "DeFi and institutional allocators use BUIDL as underlying collateral or reserves."],
      structure: ["Full name: BlackRock USD Institutional Digital Liquidity Fund, offered through Securitize.", "Fixed net asset value of $1.00."],
      footprint: ["Global institutional access, including Singapore and Hong Kong desks through Securitize.", "APAC licence: not publicly disclosed in the cited sources."],
      sources: ["castle", "cryptonews"] },
    { id: "ondo", name: "Ondo Finance", product: "USDY & OUSG", cat: ["mmf"], jur: ["global"], access: "nonus",
      category: "Tokenised US Treasury and yield assets",
      regulator: null, regulatorNote: "No APAC licence is cited. USDY is structured for non-US investors.",
      scale: [["$2.68B", "USDY and OUSG combined", "20 Dec 2026"]],
      rails: null, accessText: "USDY: non-US investors, including APAC. OUSG eligibility: not publicly disclosed.",
      accessWhy: "USDY is for non-US investors, including APAC; OUSG eligibility is not stated.",
      facts: ["Combined yield assets were $2.68B on 20 Dec 2026.", "USDY accounted for about $2.37B and OUSG for $313.2M, held across 77 wallets."],
      structure: ["OUSG is backed by money market funds from BlackRock (BUIDL), Franklin Templeton (BENJI), Fidelity, WisdomTree and FundBridge.", "USDY is structured specifically for non-US investors."],
      footprint: ["Global distribution outside the US, including APAC and Europe.", "APAC licence: not publicly disclosed in the cited sources."],
      sources: ["rwatracker", "rwaf"] },
    { id: "chinaamc", name: "ChinaAMC (Hong Kong) & Standard Chartered", product: "HKD & USD Digital Money Market Funds", cat: ["mmf"], jur: ["hk"], access: "retail",
      category: "Tokenised MMF (HKD and USD)",
      regulator: "SFC-authorised fund (Hong Kong)",
      scale: [[null, "Fund AUM", ""]],
      rails: "Libeara infrastructure; PantherTrade trading. Blockchain: not publicly disclosed.",
      accessText: "Retail and institutional",
      accessWhy: "The funds are described as retail and institutional.",
      facts: ["The HKD Digital Money Market Fund launched on 28 Feb 2025 as APAC’s first retail tokenised fund.", "24/7 regulated retail trading began on PantherTrade, part of Futu Holdings, on 26 Oct 2026.", "Completed Hong Kong’s first fund transaction settled in HKDAP, with OSL HK and Anchorpoint, in Sep 2026."],
      structure: ["Standard Chartered is tokenisation agent and custodian, using Libeara infrastructure.", "Launch date of the USD fund: not publicly disclosed in the cited sources."],
      footprint: ["Hong Kong: SFC-authorised."],
      sources: ["ledger", "catalyx", "cammf", "anchorpoint"] }
  ];
  var byId = {};
  OPERATORS.forEach(function (o) { byId[o.id] = o; });

  var NEWS_CATS = [["stablecoin", "Stablecoin"], ["mmf", "Tokenised MMF"], ["regulation", "Regulation"]];
  // date: YYYY-MM-DD, or YYYY-MM where the source gives only a month
  var NEWS = [
    ["2026-12-20", "Circle USDC market cap stands at $68.84B", "On-chain market cap across 16 chains.", ["stablecoin"], ["circle"], ["themigration", "maxbit"]],
    ["2026-12-20", "Ondo yield assets reach a combined $2.68B", "USDY accounts for about $2.37B and OUSG for $313.2M.", ["mmf"], ["ondo"], ["rwatracker", "rwaf"]],
    ["2026-12-19", "Franklin Templeton becomes the largest tokenised Treasury issuer at $3.3B", "It overtook Circle and Securitize.", ["mmf"], ["franklin"], ["franklin33"]],
    ["2026-12-19", "Circle USYC on-chain value stands at about $2.52B", "Roughly 20–22% of tracked on-chain Treasury exposure.", ["mmf"], ["circle"], ["usyc"]],
    ["2026-12-18", "Japan’s ruling parties propose easier tax reporting for trust-type stablecoins", "The change is meant to let trust-type stablecoins circulate openly on-chain. It is a proposal, not yet law.", ["stablecoin", "regulation"], [], ["theblock"]],
    ["2026-10-26", "ChinaAMC tokenised fund opens to 24/7 retail trading on PantherTrade", "PantherTrade is part of Futu Holdings. The trading is regulated.", ["mmf"], ["chinaamc"], ["ledger"]],
    ["2026-10-23", "HSBC launches RedCoin for retail users on PayMe", "HSBC is one of HKMA’s first two licensed issuers.", ["stablecoin"], ["hsbc"], ["hkrulebook"]],
    ["2026-09-18", "ChinaAMC fund transaction settles in HKDAP, a Hong Kong first", "Announced with Anchorpoint, OSL HK and Standard Chartered.", ["stablecoin", "mmf"], ["chinaamc", "anchorpoint"], ["anchorpoint"]],
    ["2026-09-01", "MAS consults on law to implement its stablecoin framework", "Consultation paper P015-2026 proposes amendments to the Payment Services Act 2019.", ["stablecoin", "regulation"], [], ["mas", "sgrulebook", "rsm"]],
    ["2026-08-12", "Anchorpoint begins institutional beta access to HKDAP", "The rollout followed its April licence from HKMA.", ["stablecoin"], ["anchorpoint"], ["hkrulebook"]],
    ["2026-08", "Second exchange in Japan registers to distribute USDC", "The FSA also set up a dedicated division for crypto-assets and stablecoins.", ["stablecoin", "regulation"], ["circle"], ["jproutes", "achivx"]],
    ["2026-06", "First trust-type yen stablecoin issued by a Japanese trust bank", "The trust route is one of three open to issuers in Japan.", ["stablecoin"], [], ["jproutes", "achivx"]],
    ["2026-04-10", "HKMA grants its first two stablecoin issuer licences", "They went to Anchorpoint Financial Limited and The Hongkong and Shanghai Banking Corporation Limited (HSBC).", ["stablecoin", "regulation"], ["hsbc", "anchorpoint"], ["hkrulebook", "lawasia"]],
    ["2025-11-10", "Franklin Templeton and DBS announce Singapore’s first tokenised retail fund", "The Franklin Onchain U.S. Dollar Short-Term Money Market Fund is regulated by MAS.", ["mmf"], ["franklin"], ["franklindbs"]],
    ["2025-10-27", "JPYC begins issuing its yen stablecoin", "Issued under Japan’s Payment Services Act.", ["stablecoin"], ["jpyc"], ["jproutes"]],
    ["2025-08-18", "JPYC registers as a Fund Transfer Service Provider", "Registration with the FSA preceded issuance by about ten weeks.", ["stablecoin", "regulation"], ["jpyc"], ["jproutes"]],
    ["2025-08-01", "Hong Kong’s Stablecoins Ordinance takes effect", "Issuing a fiat-referenced stablecoin in Hong Kong now requires an HKMA licence.", ["stablecoin", "regulation"], [], ["hkrulebook", "lawasia"]],
    ["2025-02-28", "ChinaAMC launches its HKD Digital Money Market Fund", "APAC’s first retail tokenised fund, with Standard Chartered as tokenisation agent and custodian.", ["mmf"], ["chinaamc"], ["ledger", "catalyx"]]
  ].map(function (n) { return { date: n[0], title: n[1], text: n[2], cats: n[3], ops: n[4], sources: n[5] }; });

  var CHART = [
    { op: "franklin", label: "Franklin Templeton", sub: "Issuer total", bars: [[3.3, "$3.3B", "19 Dec 2026"]] },
    { op: "ondo", label: "Ondo Yield Assets", sub: "USDY and OUSG", bars: [[2.68, "$2.68B", "20 Dec 2026"]] },
    { op: "circle", label: "Circle USYC", sub: "Single product", bars: [[2.52, "~$2.52B", "19 Dec 2026"]] },
    { op: "blackrock", label: "BlackRock BUIDL", sub: "Single product", bars: [[2.38, "$2.38B", "Nov 2026"], [2.08, "$2.08B", "Dec 2026"]] }
  ];

  /* --------------------------------------------------------------- helpers */
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }
  var MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  function fmtDate(d) { var p = d.split("-"); return (p[2] ? +p[2] + " " : "") + MONTHS[p[1] - 1] + " " + p[0]; }
  function link(id) { var s = SOURCES[id]; return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(s[0]) + "</a>"; }
  function sourceItem(id) {
    var s = SOURCES[id];
    var kind = s[2] === "official" ? '<span class="kind kind-official">Official</span>' : s[2] === "issuer" ? '<span class="kind">Issuer</span>' : "";
    return "<li>" + link(id) + kind + '<span class="url">' + esc(s[1]) + "</span></li>";
  }
  function optionLabel(gate, value) {
    return GATES[gate].options.filter(function (o) { return o[0] === value; })[0][1];
  }
  var undisclosed = '<span class="undisclosed">' + ND + "</span>";

  /* ---------------------------------------------------------- activity log */
  var LOG_KEY = "apac-operator-map.activity.v1";
  function readLog() {
    try { var v = JSON.parse(localStorage.getItem(LOG_KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function log(entries) {
    var at = new Date().toISOString();
    var all = readLog().concat(entries.map(function (e) { return { at: at, action: e[0], operators: e[1] }; }));
    try { localStorage.setItem(LOG_KEY, JSON.stringify(all.slice(-200))); } catch (e) { /* storage blocked: skip logging */ }
    renderLog();
  }
  function renderLog() {
    var entries = readLog();
    $("log-count").textContent = entries.length ? plural(entries.length, "entry").replace("entrys", "entries") + ", newest first." : "No entries yet.";
    $("log-list").innerHTML = entries.slice().reverse().map(function (e) {
      var names = (Array.isArray(e.operators) ? e.operators : []).map(function (id) { return byId[id] ? byId[id].name : id; }).join(", ");
      return "<li>" + esc(new Date(e.at).toLocaleString("en-GB")) + " · " + esc(e.action) + ": " + esc(names) + "</li>";
    }).join("");
    $("log-clear").hidden = !entries.length;
  }

  /* --------------------------------------------------------------- filters */
  var state = { category: "", jurisdiction: "", access: "", q: "", open: "", newsCat: "", newsOp: "" };

  function searchFields(o) {
    return [
      ["name", o.name], ["product", o.product], ["category", o.category],
      ["licensing", (o.regulator || "") + " " + (o.regulatorNote || "")],
      ["scale", o.scale.map(function (s) { return (s[0] || ND) + " " + s[1] + " " + s[2]; }).join(" ")],
      ["chains and rails", o.rails || ND], ["access", o.accessText],
      ["verified facts", o.facts.join(" ")], ["structure", o.structure.join(" ")], ["APAC footprint", o.footprint.join(" ")]
    ];
  }
  function terms() { return state.q.toLowerCase().split(/\s+/).filter(Boolean); }
  // Returns the fields that matched, or null when any term is missing.
  function keywordHits(o) {
    var t = terms(), hits = [], all = true;
    var fields = searchFields(o).map(function (f) { return [f[0], f[1].toLowerCase()]; });
    t.forEach(function (term) {
      var found = fields.filter(function (f) { return f[1].indexOf(term) !== -1; });
      if (!found.length) all = false;
      else if (hits.indexOf(found[0][0]) === -1) hits.push(found[0][0]);
    });
    return all ? hits : null;
  }
  function passesGate(o, gate, value) {
    if (!value) return true;
    if (gate === "category") return o.cat.indexOf(value) !== -1;
    if (gate === "jurisdiction") return o.jur.indexOf(value) !== -1;
    return o.access === value;
  }
  function passesAll(o, skip) {
    return Object.keys(GATES).every(function (g) { return g === skip || passesGate(o, g, state[g]); }) && keywordHits(o) !== null;
  }
  function failReasons(o) {
    var out = [];
    Object.keys(GATES).forEach(function (g) {
      var v = state[g];
      if (passesGate(o, g, v)) return;
      if (g === "access") out.push("Access tier is " + optionLabel(g, o.access) + ", not " + optionLabel(g, v) + ". " + o.accessWhy);
      else out.push(GATES[g].label + ": " + GATES[g].fail[v] + "." + (o.jurNote && o.jurNote[v] ? " " + o.jurNote[v] : ""));
    });
    if (keywordHits(o) === null) out.push("Keyword “" + state.q + "” does not appear in its entry.");
    return out.join(" ");
  }
  function activeGates() { return Object.keys(GATES).filter(function (g) { return state[g]; }); }

  function renderPills() {
    document.querySelectorAll("[data-gate]").forEach(function (box) {
      var g = box.getAttribute("data-gate");
      var pool = OPERATORS.filter(function (o) { return passesAll(o, g); });
      var opts = [["", "All"]].concat(GATES[g].options);
      if (!box.children.length) {
        box.innerHTML = opts.map(function (o) {
          return '<button type="button" class="filter-pill" data-value="' + o[0] + '">' + esc(o[1]) + ' <span class="n"></span></button>';
        }).join("");
      }
      Array.prototype.forEach.call(box.children, function (b) {
        var v = b.getAttribute("data-value");
        b.setAttribute("aria-pressed", String(state[g] === v));
        b.querySelector(".n").textContent = pool.filter(function (o) { return passesGate(o, g, v); }).length;
      });
    });
  }

  /* ----------------------------------------------------------------- table */
  var CHEVRON = '<svg class="chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

  function scaleCell(o) {
    return o.scale.map(function (s) {
      return '<div class="scale-item">' + (s[0] ? "<b>" + esc(s[0]) + "</b>" : undisclosed) +
        "<small>" + esc(s[1]) + (s[2] ? ", " + esc(s[2]) : "") + "</small></div>";
    }).join("");
  }
  function rowHtml(o) {
    var open = state.open === o.id;
    var why = activeGates().map(function (g) { return GATES[g].pass[state[g]]; });
    var hits = keywordHits(o);
    if (hits && hits.length) why.push("has “" + state.q + "” in its " + hits.join(" and "));
    var cells = [
      ["Category", esc(o.category)],
      ["Licensing", o.regulator ? esc(o.regulator) : undisclosed + "<br>" + esc(o.regulatorNote)],
      ["Scale / AUM", "<div>" + scaleCell(o) + "</div>", "num"],
      ["Chains / rails", o.rails ? esc(o.rails) : undisclosed],
      ["Access", esc(o.accessText)]
    ];
    return '<tr role="row" class="op-row' + (open ? " is-open" : "") + '" data-op="' + o.id + '">' +
      '<th role="rowheader" scope="row" class="op-cell"><strong>' + esc(o.name) + "</strong><small>" + esc(o.product) + "</small>" +
      (why.length ? '<p class="why">Matches: ' + esc(why.join("; ")) + ".</p>" : "") + "</th>" +
      cells.map(function (c) { return '<td role="cell" data-label="' + c[0] + '"' + (c[2] ? ' class="' + c[2] + '"' : "") + "><div>" + c[1] + "</div></td>"; }).join("") +
      '<td role="cell"><button type="button" class="text-button inspect" aria-expanded="' + open + '" aria-label="' + (open ? "Close " : "Inspect ") + esc(o.name) + '"' + (open ? ' aria-controls="detail-' + o.id + '"' : "") + ">" + CHEVRON + (open ? "Close" : "Inspect") + "</button></td></tr>" +
      (open ? detailHtml(o) : "");
  }
  function detailHtml(o) {
    function sec(title, items) { return "<section><h3>" + title + "</h3><ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></section>"; }
    var news = NEWS.filter(function (n) { return n.ops.indexOf(o.id) !== -1; }).length;
    return '<tr role="row" class="detail-row" id="detail-' + o.id + '"><td role="cell" colspan="7"><div class="detail"><div>' +
      sec("Verified facts", o.facts) + sec("Reserve and product structure", o.structure) + "</div><div>" + sec("APAC footprint", o.footprint) +
      '<section><h3>Sources</h3><ul class="source-list">' + o.sources.concat(o.context || []).map(sourceItem).join("") + "</ul></section>" +
      (news ? '<section><button type="button" class="text-button" data-news="' + o.id + '">See ' + plural(news, "dated development") + "</button></section>" : "") +
      "</div></div></td></tr>";
  }

  function renderTable() {
    var shown = OPERATORS.filter(function (o) { return passesAll(o); });
    var hidden = OPERATORS.filter(function (o) { return shown.indexOf(o) === -1; });
    if (state.open && shown.indexOf(byId[state.open]) === -1) state.open = "";

    var parts = activeGates().map(function (g) { return GATES[g].label + ": " + optionLabel(g, state[g]); });
    if (state.q) parts.push("Keyword: “" + state.q + "”");
    $("summary").innerHTML = "<strong>Showing " + shown.length + " of " + OPERATORS.length + " operators</strong>" +
      (parts.length ? " matching " + esc(parts.join(" and ")) + "." : ". No filters are set.");
    $("gate-notes").innerHTML = activeGates().map(function (g) {
      return "<li>" + esc(optionLabel(g, state[g])) + " means the operator " + esc(GATES[g].pass[state[g]]) + ".</li>";
    }).join("");
    $("reset").hidden = !parts.length;

    $("rows").innerHTML = shown.map(rowHtml).join("");
    document.querySelector(".op-table").hidden = !shown.length;
    $("empty").hidden = !!shown.length;
    if (!shown.length) $("empty").textContent = "No operator passes every filter. Set one filter back to All, or see below why each was filtered out.";

    $("excluded").hidden = !hidden.length;
    $("excluded-h").textContent = "Why " + plural(hidden.length, "operator") + (hidden.length === 1 ? " was" : " were") + " filtered out";
    $("excluded-list").innerHTML = hidden.map(function (o) { return "<li><strong>" + esc(o.name) + "</strong>: " + esc(failReasons(o)) + "</li>"; }).join("");
    return { shown: shown, hidden: hidden };
  }

  var lastLogged = "", logTimer;
  function update() {
    renderPills();
    var r = renderTable();
    renderExportNote();
    clearTimeout(logTimer);
    logTimer = setTimeout(function () {
      var ids = function (a) { return a.map(function (o) { return o.id; }); };
      var key = ids(r.shown).join();
      if (key === lastLogged) return;
      lastLogged = key;
      var entries = [];
      if (r.shown.length) entries.push(["shown", ids(r.shown)]);
      if (r.hidden.length) entries.push(["filtered", ids(r.hidden)]);
      log(entries);
    }, 400);
  }

  function toggle(id, focus) {
    state.open = state.open === id ? "" : id;
    renderTable();
    if (state.open) log([["opened", [id]]]);
    if (focus) document.querySelector('[data-op="' + id + '"] .inspect').focus({ preventScroll: true });
  }
  function clearFilters() {
    state.category = state.jurisdiction = state.access = state.q = "";
    $("q").value = "";
  }
  function openFromChart(id) {
    hideTip();
    if (!passesAll(byId[id])) clearFilters();
    state.open = "";
    update();
    toggle(id, true);
    document.querySelector('[data-op="' + id + '"]').scrollIntoView({ block: "start" });
  }

  /* ----------------------------------------------------------------- chart */
  var tip = $("tooltip");
  function showTip(html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(x + 12, document.documentElement.clientWidth - w - 8)) + "px";
    tip.style.top = (y + h + 20 > window.innerHeight ? y - h - 12 : y + 14) + "px";
  }
  function hideTip() { tip.hidden = true; }

  function renderChart() {
    var box = $("chart"), W = Math.round(box.clientWidth);
    if (!W) return;
    var narrow = W < 560, left = narrow ? 0 : 160, right = narrow ? 142 : 150, barH = 20, max = 3.3;
    var x = function (v) { return left + v / max * (W - left - right); };
    var y = 4, body = "";
    CHART.forEach(function (r) {
      var top = y;
      if (narrow) {
        body += '<text class="bar-label" x="0" y="' + (y + 13) + '">' + r.label + '<tspan dx="6" style="font-weight:400;fill:var(--ink-secondary)">' + r.sub + "</tspan></text>";
        y += 20;
      } else {
        var mid = y + (r.bars.length * (barH + 4) - 4) / 2;
        body += '<text class="bar-label" x="0" y="' + (mid - 1) + '">' + r.label + '</text><text x="0" y="' + (mid + 14) + '">' + r.sub + "</text>";
      }
      r.bars.forEach(function (b, i) {
        var x1 = x(b[0]), earlier = r.bars.length > 1 && i === 0;
        body += '<g class="bar' + (earlier ? " earlier" : "") + '" tabindex="0" role="button" data-op="' + r.op + '" data-tip="' + esc("<strong>" + r.label + ": " + b[1] + "</strong>" + r.sub + ", " + b[2]) +
          '" aria-label="' + r.label + ", " + b[1] + ", " + b[2] + '. Open operator.">' +
          '<rect class="hit" x="' + (left + 1) + '" y="' + (y - 2) + '" width="' + (W - left - 2) + '" height="' + (barH + 4) + '"/>' +
          '<path class="fill" d="M' + left + " " + y + "H" + (x1 - 4) + "a4 4 0 0 1 4 4v" + (barH - 8) + "a4 4 0 0 1-4 4H" + left + 'z"/>' +
          '<text class="bar-value" x="' + (x1 + 8) + '" y="' + (y + 15) + '">' + b[1] + '<tspan dx="6" style="font-weight:400;font-size:12px;fill:var(--ink-secondary)">' + b[2] + "</tspan></text></g>";
        y += barH + 4;
      });
      y = Math.max(y, top + 32) + (narrow ? 12 : 16);
    });
    var H = y - 8;
    box.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" height="' + H + '" role="group" aria-label="Bar chart of tokenised Treasury and MMF scale in US$ billions">' + body +
      (narrow ? "" : '<line class="base" x1="' + left + '" x2="' + left + '" y1="0" y2="' + (H - 4) + '"/>') + "</svg>";
  }

  /* ------------------------------------------------------------------ news */
  function newsMatches() {
    return NEWS.filter(function (n) {
      return (!state.newsCat || n.cats.indexOf(state.newsCat) !== -1) && (!state.newsOp || n.ops.indexOf(state.newsOp) !== -1);
    });
  }
  function catLabel(c) { return NEWS_CATS.filter(function (x) { return x[0] === c; })[0][1]; }

  function renderNews() {
    var list = newsMatches();
    $("news-cats").innerHTML || ($("news-cats").innerHTML = [["", "All"]].concat(NEWS_CATS).map(function (c) {
      return '<button type="button" class="filter-pill" data-cat="' + c[0] + '">' + c[1] + "</button>";
    }).join(""));
    document.querySelectorAll("[data-cat]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === state.newsCat)); });
    $("news-op").value = state.newsOp;

    var parts = [];
    if (state.newsCat) parts.push("category " + catLabel(state.newsCat));
    if (state.newsOp) parts.push("operator " + byId[state.newsOp].name);
    $("news-summary").innerHTML = "<strong>Showing " + list.length + " of " + NEWS.length + " developments</strong>" + (parts.length ? " matching " + esc(parts.join(" and ")) : ", newest first") + ".";

    $("news-list").innerHTML = list.map(function (n) {
      return '<li><time class="news-date" datetime="' + n.date + '">' + fmtDate(n.date) + (n.date.length < 10 ? "<small>Day not given</small>" : "") + "</time>" +
        "<div><h3>" + esc(n.title) + "</h3><p>" + esc(n.text) + '</p><div class="news-links">' + n.sources.map(link).join("") + "</div></div>" +
        '<div class="news-tags">' + n.cats.map(function (c) { return '<span class="badge badge-neutral">' + catLabel(c) + "</span>"; }).join("") + "</div></li>";
    }).join("");
    $("news-empty").hidden = !!list.length;
    if (!list.length) {
      var any = state.newsOp && NEWS.some(function (n) { return n.ops.indexOf(state.newsOp) !== -1; });
      $("news-empty").textContent = state.newsOp && !any
        ? "The cited sources give no dated development for " + byId[state.newsOp].name + ". Its figures are in the comparison table."
        : "No development matches both filters. Set the category or operator back to All.";
    }
    renderExportNote();
  }

  function renderExportNote() {
    var ops = OPERATORS.filter(function (o) { return passesAll(o); }).length;
    $("export-note").textContent = "The export holds the " + plural(newsMatches().length, "development") + " listed here and the " + plural(ops, "operator") + " passing the filters in the comparison table, with source links.";
  }

  function exportJson() {
    function src(ids) { return ids.map(function (id) { return { title: SOURCES[id][0], url: SOURCES[id][1] }; }); }
    function gate(g) { return state[g] ? optionLabel(g, state[g]) : "All"; }
    var data = {
      title: "APAC Institutional Stablecoin & Tokenised MMF Operator Map",
      dataAsOf: AS_OF,
      exportedAt: new Date().toISOString(),
      filters: {
        operators: { category: gate("category"), jurisdiction: gate("jurisdiction"), accessTier: gate("access"), keyword: state.q || null },
        developments: { category: state.newsCat ? catLabel(state.newsCat) : "All", operator: state.newsOp ? byId[state.newsOp].name : "All" }
      },
      operators: OPERATORS.filter(function (o) { return passesAll(o); }).map(function (o) {
        return {
          id: o.id, operator: o.name, product: o.product, category: o.category,
          regulator: o.regulator || ND, regulatorNote: o.regulatorNote || null,
          jurisdictions: o.jur.map(function (j) { return optionLabel("jurisdiction", j); }),
          accessTier: optionLabel("access", o.access), access: o.accessText,
          scale: o.scale.map(function (s) { return { measure: s[1], value: s[0] || ND, asOf: s[2] || null }; }),
          chainsAndRails: o.rails || ND, facts: o.facts, structure: o.structure, apacFootprint: o.footprint,
          sources: src(o.sources.concat(o.context || []))
        };
      }),
      developments: newsMatches().map(function (n) {
        return { date: n.date, datePrecision: n.date.length < 10 ? "month" : "day", title: n.title, detail: n.text,
          categories: n.cats.map(catLabel), operators: n.ops.map(function (id) { return byId[id].name; }), sources: src(n.sources) };
      })
    };
    var url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    var a = document.createElement("a");
    a.href = url; a.download = "apac-operator-map-" + AS_OF + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------------------------------------------------------------- events */
  document.querySelectorAll("[data-gate]").forEach(function (box) {
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      state[box.getAttribute("data-gate")] = b.getAttribute("data-value");
      update();
    });
  });
  $("q").addEventListener("input", function () { state.q = this.value.trim(); update(); });
  $("reset").addEventListener("click", function () { clearFilters(); update(); $("q").focus(); });

  $("rows").addEventListener("click", function (e) {
    var n = e.target.closest("[data-news]");
    if (n) {
      state.newsOp = n.getAttribute("data-news"); state.newsCat = "";
      renderNews();
      $("news").scrollIntoView({ block: "start" });
      $("news-op").focus({ preventScroll: true });
      return;
    }
    var row = e.target.closest(".op-row");
    if (!row || e.target.closest("a") || String(window.getSelection())) return;
    toggle(row.getAttribute("data-op"), true);
  });

  var chart = $("chart");
  chart.addEventListener("click", function (e) { var b = e.target.closest(".bar"); if (b) openFromChart(b.getAttribute("data-op")); });
  chart.addEventListener("keydown", function (e) {
    var b = e.target.closest(".bar");
    if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFromChart(b.getAttribute("data-op")); }
  });
  chart.addEventListener("pointermove", function (e) {
    var b = e.target.closest(".bar");
    if (b && e.pointerType !== "touch") showTip(b.getAttribute("data-tip"), e.clientX, e.clientY); else hideTip();
  });
  chart.addEventListener("pointerleave", hideTip);
  window.addEventListener("scroll", hideTip, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(renderChart).observe(chart);

  $("news-cats").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    state.newsCat = b.getAttribute("data-cat"); renderNews();
  });
  $("news-op").innerHTML = '<option value="">All operators</option>' + OPERATORS.map(function (o) {
    return '<option value="' + o.id + '">' + esc(o.name) + " (" + NEWS.filter(function (n) { return n.ops.indexOf(o.id) !== -1; }).length + ")</option>";
  }).join("");
  $("news-op").addEventListener("change", function () { state.newsOp = this.value; renderNews(); });
  $("export").addEventListener("click", exportJson);
  $("log-clear").addEventListener("click", function () {
    try { localStorage.removeItem(LOG_KEY); } catch (e) { /* storage blocked */ }
    renderLog();
  });

  /* ------------------------------------------------------------------ init */
  $("source-groups").innerHTML = SOURCE_GROUPS.map(function (g) {
    return "<section><h3>" + g[0] + "</h3><ul>" + g[1].map(sourceItem).join("") + "</ul></section>";
  }).join("");
  renderLog();
  renderNews();
  renderChart();
  update();
})();
