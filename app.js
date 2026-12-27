(function () {
  "use strict";

  /* ------------------------------------------------------------------ data */
  var AS_OF = "2026-12-21";
  var ND = "Not stated in cited sources";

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

  var NO_COVERAGE = "No operators in current verified register for this jurisdiction yet.";
  var GATES = {
    category: {
      label: "Category",
      options: [["stablecoin", "Institutional Stablecoin"], ["mmf", "Tokenised MMF"], ["dual", "Dual (Stablecoin + MMF)"]],
      pass: { stablecoin: "offers a stablecoin", mmf: "offers a tokenised MMF, Treasury or yield product", dual: "offers both a stablecoin and a tokenised fund" },
      fail: { stablecoin: "does not offer a stablecoin here", mmf: "does not offer a tokenised MMF, Treasury or yield product here", dual: "does not offer both a stablecoin and a tokenised fund here" }
    },
    jurisdiction: {
      label: "Jurisdiction",
      options: [["sg", "Singapore (MAS)"], ["hk", "Hong Kong (HKMA/SFC)"], ["jp", "Japan (FSA)"], ["uae", "UAE (CBUAE / VARA / ADGM)"], ["us", "United States (GENIUS Act)"], ["global", "Global / Cross-Border APAC"]],
      // Shown so coverage boundaries are visible; no operator in the verified register has a cited licence here yet.
      empty: { uae: NO_COVERAGE, us: NO_COVERAGE },
      pass: { sg: "has a cited MAS licence or MAS-regulated fund", hk: "has a cited HKMA licence or SFC-authorised fund", jp: "has a cited FSA registration or registered distributor", uae: "has a cited CBUAE, VARA or ADGM licence or registration", us: "has a cited US federal or state payment stablecoin licence", global: "has cited global reach, or a presence in more than one APAC jurisdiction" },
      fail: { sg: "has no cited MAS licence or MAS-regulated fund", hk: "has no cited HKMA licence or SFC-authorised fund", jp: "has no cited FSA registration or registered distributor", uae: "has no cited CBUAE, VARA or ADGM licence or registration. " + NO_COVERAGE, us: "has no cited US federal or state payment stablecoin licence. " + NO_COVERAGE, global: "has a cited presence in one APAC jurisdiction only" }
    },
    access: {
      label: "Access tier",
      options: [["inst", "Institutional Only"], ["retail", "Retail & Institutional"], ["nonus", "Non-US / APAC Eligible"]],
      pass: { inst: "has only institutional access cited", retail: "has a cited retail channel", nonus: "has cited APAC or non-US availability, without a full statement of investor classes" }
    },
    licence: {
      label: "APAC licence",
      options: [["cited", "APAC-licensed only"]],
      pass: { cited: "has a cited APAC licence, registration or authorised fund" },
      fail: { cited: "has no APAC licence, registration or authorised fund cited in the research file" }
    }
  };

  // Circle's MPI licence appears in research-sources.md, but the sources cited for Circle
  // (themigration, usyc, jproutes) are market-data and Japan-route sources, not licensing sources.
  // It is therefore modelled as "reported", never as "cited": it does not pass the APAC licence
  // or Singapore filters, is not counted as cited, and does not export as "Yes".
  var CIRCLE_MPI = "Reported; licensing register source not cited in current register.";
  var CIRCLE_MPI_NOTE = "Circle’s MAS Major Payment Institution licence is reported, but no licensing source is cited for it.";
  var SG_CONTEXT = "MAS consulted on 1 Sep 2026 (P015-2026) on the law needed for its single-currency stablecoin framework. Stablecoins outside that framework remain regulated as digital payment tokens.";
  var HK_CONTEXT = "Hong Kong’s Stablecoins Ordinance has been in force since 1 Aug 2025. HKMA has said the total number of licences will remain “very limited”.";
  var JP_CONTEXT = "Japan’s amended Payment Services Act allows three issuer routes: banks, trust companies and fund transfer service providers.";

  // scale: [value or null, product, as-of]
  // jur: jurisdictions substantiated by the cited sources (drives the Jurisdiction filter).
  // jurReported: jurisdictions where a licence is only reported, without a cited licensing source.
  var OPERATORS = [
    { id: "circle", name: "Circle", product: "USDC & USYC", cat: ["stablecoin", "mmf", "dual"], jur: ["jp", "global"], jurReported: ["sg"], access: "nonus",
      jurNote: { sg: CIRCLE_MPI_NOTE }, licenceNote: CIRCLE_MPI_NOTE,
      category: "Stablecoin (USDC) and tokenised Treasury fund (USYC)",
      regulator: "MAS Major Payment Institution licence (Singapore): " + CIRCLE_MPI + " In Japan, USDC is distributed by registered exchanges.",
      scale: [["$68.84B", "USDC market cap", "20 Dec 2026"], ["~$2.52B", "USYC on-chain value", "19 Dec 2026"]],
      rails: "USDC: 16 chains. USYC: BNB Chain, Ethereum and others.",
      accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "Singapore and Japan availability is cited, but not which investors may hold USYC.",
      facts: ["USDC’s on-chain market cap was $68.84B across 16 chains on 20 Dec 2026.", "USYC’s on-chain value was about $2.52B on 19 Dec 2026, roughly 20–22% of tracked on-chain Treasury exposure."],
      structure: ["USYC is a tokenised Treasury and short-duration yield fund, which Circle acquired through Hashnote.", "USDC reserve composition: not stated in cited sources."],
      footprint: ["Singapore: MAS Major Payment Institution licence (" + CIRCLE_MPI.charAt(0).toLowerCase() + CIRCLE_MPI.slice(1, -1) + ").", "Japan: a second exchange registered to distribute USDC in Aug 2026."],
      sources: ["themigration", "usyc", "jproutes"] },
    { id: "paxos", name: "Paxos", product: "USDG (Global Dollar)", cat: ["stablecoin"], jur: ["sg"], access: "nonus",
      category: "Stablecoin",
      regulator: "MAS-regulated Major Payment Institution, through Paxos Digital Singapore Pte. Ltd.",
      scale: [["$1.5B+", "USDG market cap", "Dec 2026"]],
      rails: null, accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "Issuance from Singapore is cited, but not which investors may use it.",
      facts: ["USDG’s global market cap passed $1.5B and more than doubled in 2026."],
      structure: ["Issued by Paxos Digital Singapore Pte. Ltd. in partnership with the Global Dollar Network.", "Reserve composition: not stated in cited sources."],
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
      structure: ["Two single-currency stablecoins: XSGD (Singapore dollar) and XUSD (US dollar).", "Reserve composition: not stated in cited sources."],
      footprint: ["Headquartered in Singapore, with ASEAN and APAC cross-border payment rails.", "MAS licences PS20200475, PS20200656, PS20200657 and PS20200658.", SG_CONTEXT],
      sources: ["xusd", "xsgd", "monad"], context: ["mas"] },
    { id: "hsbc", name: "HSBC", product: "HSBC RedCoin & HSBC Orion", cat: ["stablecoin"], jur: ["hk"], access: "retail",
      category: "Bank-issued stablecoin and tokenisation platform",
      regulator: "HKMA stablecoin issuer licence, granted 10 Apr 2026 (Hong Kong)",
      scale: [[null, "RedCoin supply", ""]],
      rails: "PayMe. Blockchain: not stated in cited sources.",
      accessText: "Retail users on PayMe. Institutional terms: not stated in cited sources.",
      accessWhy: "RedCoin launched for retail users on PayMe; institutional terms are not stated.",
      facts: ["One of the first two issuers licensed by HKMA, on 10 Apr 2026.", "Launched HSBC RedCoin for retail users on PayMe on 23 Oct 2026."],
      structure: ["RedCoin is issued by The Hongkong and Shanghai Banking Corporation Limited.", "HSBC Orion is the bank’s tokenisation platform. Its volume is not stated in cited sources.", "RedCoin reserve composition: not stated in cited sources."],
      footprint: ["Hong Kong: licensed under the Stablecoins Ordinance.", HK_CONTEXT],
      sources: ["hkrulebook"] },
    { id: "anchorpoint", name: "Anchorpoint Financial", product: "HKDAP", cat: ["stablecoin"], jur: ["hk"], access: "inst",
      category: "Stablecoin (HKD)",
      regulator: "HKMA stablecoin issuer licence, granted 10 Apr 2026 (Hong Kong)",
      scale: [[null, "HKDAP supply", ""]],
      rails: null, accessText: "Institutional beta access since 12 Aug 2026",
      accessWhy: "Only an institutional beta rollout is cited.",
      facts: ["One of the first two issuers licensed by HKMA, on 10 Apr 2026.", "Began the institutional beta rollout of HKDAP on 12 Aug 2026.", "Completed Hong Kong’s first digital fund investment use case in Sep 2026, with ChinaAMC, OSL HK and Standard Chartered."],
      structure: ["HKDAP is a licensed Hong Kong dollar stablecoin issued by Anchorpoint Financial Limited.", "Reserve composition: not stated in cited sources."],
      footprint: ["Hong Kong: licensed under the Stablecoins Ordinance.", HK_CONTEXT],
      sources: ["hkrulebook", "anchorpoint"] },
    { id: "jpyc", name: "JPYC Inc.", product: "JPYC", cat: ["stablecoin"], jur: ["jp"], access: "nonus",
      category: "Stablecoin (JPY)",
      regulator: "FSA-registered Fund Transfer Service Provider since 18 Aug 2025 (Japan)",
      scale: [[null, "JPYC supply", ""]],
      rails: null, accessText: "Investor eligibility: " + ND.toLowerCase(),
      accessWhy: "Issuance in Japan is cited, but not which investors may use it.",
      facts: ["Registered with Japan’s FSA on 18 Aug 2025.", "Began issuing its yen stablecoin on 27 Oct 2025."],
      structure: ["Issued through the fund transfer service provider route of the Payment Services Act.", "Reserve composition: not stated in cited sources."],
      footprint: ["Japan: FSA-registered.", JP_CONTEXT],
      sources: ["jproutes"] },
    { id: "franklin", name: "Franklin Templeton", product: "BENJI (FOBXX) & DBS Singapore retail fund", cat: ["mmf"], jur: ["sg", "global"], access: "retail",
      category: "Tokenised MMF",
      regulator: "MAS-regulated retail tokenised fund, with DBS Bank (Singapore)",
      scale: [["$3.3B", "Issuer holdings", "19 Dec 2026"], [null, "Singapore fund AUM", ""]],
      rails: "Multi-chain. Chain names: not stated in cited sources.",
      accessText: "Retail and institutional, through DBS in Singapore",
      accessWhy: "Retail and institutional access through DBS is cited.",
      facts: ["The largest tokenised Treasury issuer globally, with $3.3B in holdings on 19 Dec 2026.", "Announced Singapore’s first MAS-regulated tokenised retail money market fund with DBS Bank on 10 Nov 2025."],
      structure: ["The Singapore product is the Franklin Onchain U.S. Dollar Short-Term Money Market Fund.", "BENJI is the token linked to the FOBXX money market fund.", "Size of the Singapore fund: not stated in cited sources."],
      footprint: ["Singapore: retail and institutional access through DBS Bank.", "Global: multi-chain distribution."],
      sources: ["franklin33", "franklindbs"] },
    { id: "blackrock", name: "BlackRock", product: "BUIDL", cat: ["mmf"], jur: ["global"], access: "inst",
      category: "Tokenised liquidity / MMF",
      regulator: null, regulatorNote: "No APAC licence is cited. Singapore and Hong Kong institutional desks gain access through Securitize.",
      scale: [["$2.08B–$2.38B", "BUIDL AUM, reported range (not a trend)", "Nov–Dec 2026"]],
      rails: "Ethereum and other chains, through Securitize",
      accessText: "Qualified Purchasers and institutions only",
      accessWhy: "It is limited to Qualified Purchasers and institutions.",
      jurNote: { sg: "Singapore institutional desks can gain access through Securitize.", hk: "Hong Kong institutional desks can gain access through Securitize." },
      facts: ["AUM is reported as a range of $2.08B–$2.38B for Nov–Dec 2026. The source gives one range with no month attached to either end, so it shows no direction of change.", "DeFi and institutional allocators use BUIDL as underlying collateral or reserves."],
      structure: ["Full name: BlackRock USD Institutional Digital Liquidity Fund, offered through Securitize.", "Fixed net asset value of $1.00."],
      footprint: ["Global institutional access, including Singapore and Hong Kong desks through Securitize.", "APAC licence: not stated in cited sources."],
      sources: ["castle", "cryptonews"] },
    { id: "ondo", name: "Ondo Finance", product: "USDY & OUSG", cat: ["mmf"], jur: ["global"], access: "nonus",
      category: "Tokenised US Treasury and yield assets",
      regulator: null, regulatorNote: "No APAC licence is cited. USDY is structured for non-US investors.",
      scale: [["$2.68B", "USDY and OUSG combined", "20 Dec 2026"]],
      rails: null, accessText: "USDY: non-US investors, including APAC. OUSG eligibility: not stated in cited sources.",
      accessWhy: "USDY is for non-US investors, including APAC; OUSG eligibility is not stated.",
      facts: ["Combined yield assets were $2.68B on 20 Dec 2026.", "USDY accounted for about $2.37B and OUSG for $313.2M, held across 77 wallets."],
      structure: ["OUSG is backed by money market funds from BlackRock (BUIDL), Franklin Templeton (BENJI), Fidelity, WisdomTree and FundBridge.", "USDY is structured specifically for non-US investors."],
      footprint: ["Global distribution outside the US, including APAC and Europe.", "APAC licence: not stated in cited sources."],
      sources: ["rwatracker", "rwaf"] },
    { id: "chinaamc", name: "ChinaAMC (Hong Kong) & Standard Chartered", product: "HKD & USD Digital Money Market Funds", cat: ["mmf"], jur: ["hk"], access: "retail",
      category: "Tokenised MMF (HKD and USD)",
      regulator: "SFC-authorised fund (Hong Kong)",
      scale: [[null, "Fund AUM", ""]],
      rails: "Libeara infrastructure; PantherTrade trading. Blockchain: not stated in cited sources.",
      accessText: "Retail and institutional",
      accessWhy: "The funds are described as retail and institutional.",
      facts: ["The HKD Digital Money Market Fund launched on 28 Feb 2025 as APAC’s first retail tokenised fund.", "24/7 regulated retail trading began on PantherTrade, part of Futu Holdings, on 26 Oct 2026.", "Completed Hong Kong’s first fund transaction settled in HKDAP, with OSL HK and Anchorpoint, in Sep 2026."],
      structure: ["Standard Chartered is tokenisation agent and custodian, using Libeara infrastructure.", "Launch date of the USD fund: not stated in cited sources."],
      footprint: ["Hong Kong: SFC-authorised."],
      sources: ["ledger", "catalyx", "cammf", "anchorpoint"] }
  ];
  // Prototype-free map; look up untrusted ids (URL, storage, DOM) only through opById.
  var byId = Object.create(null);
  OPERATORS.forEach(function (o) { byId[o.id] = o; });
  function opById(id) {
    return typeof id === "string" && Object.prototype.hasOwnProperty.call(byId, id) ? byId[id] : null;
  }

  /* ---------------------------------------------- institutional due diligence
     Structured fields, filled ONLY where a source in research-sources.md
     states the value. null renders as "Not stated in cited sources"; the optional
     note says, in plain words, what the cited sources do and do not say.
     link: [sourceId, note] points to the cited source that reports the
     licence. None of the cited sources is a regulator's own register entry. */
  var DD_FIELDS = [
    ["entity", "Licensed entity"],
    ["link", "Licence / register link"],
    ["custodian", "Custodian / reserve trustee"],
    ["sla", "Redemption SLA (T+0 / T+1)"],
    ["minimum", "Institutional minimum"],
    ["attestation", "Attestation / audit cadence"],
    ["rails", "Bank settlement rails"]
  ];
  var HK_LINK_NOTE = "Secondary report of the HKMA licence granted on 10 Apr 2026. The HKMA register URL itself is not in the cited sources.";
  // last_verified: every record was checked against research-sources.md, retrieved 21 Dec 2026.
  // sourceTier: strongest kind of source behind the operator's own record (not regulatory context).
  // licence: "cited"    an APAC licence, registration or authorised fund is stated by a source cited for the operator;
  //          "reported" a licence is reported in the research file, but no cited source substantiates it;
  //          "none"     no APAC licence is cited.
  // Only "cited" passes the APAC licence filter, counts as cited and exports as "Yes".
  var LICENCE_STATUS = {
    cited: { label: "Yes", csv: "Yes" },
    reported: { label: "Reported; licensing source not cited", csv: "No (reported; licensing source not cited)",
      title: "A licence is reported in the research file, but no source cited for this operator substantiates it" },
    none: { label: "No cited APAC licence", csv: "No (no cited APAC licence)",
      title: "The research file cites no APAC licence, registration or authorised fund for this operator" }
  };
  var DD = {
    circle: { tier: "Secondary", licence: "reported",
      entity: [null, "A MAS Major Payment Institution licence is reported in the research file, but not the name of the licensed entity."],
      link: [null, "No licence number or register link is cited for the MAS licence. " + CIRCLE_MPI + " The sources cited for Circle (USDC market cap, USYC and Japan issuer routes) are not licensing sources."],
      custodian: [null, "USDC reserve custodians are not named in the cited sources."] },
    paxos: { tier: "Secondary", licence: "cited",
      entity: ["Paxos Digital Singapore Pte. Ltd.", "Cited as the MAS-regulated Major Payment Institution entity that issues USDG."],
      link: [null, "No licence number or register link is cited."] },
    straitsx: { tier: "Secondary", licence: "cited",
      entity: [null, "Four MAS Major Payment Institution licences are cited, but not the name of the licensed entity."],
      link: [null, "Licence numbers PS20200475, PS20200656, PS20200657 and PS20200658 are cited without a register link."],
      rails: [null, "ASEAN and APAC cross-border payment rails are mentioned, but no bank settlement rail is named."] },
    hsbc: { tier: "Secondary", licence: "cited",
      entity: ["The Hongkong and Shanghai Banking Corporation Limited", "Licensed by HKMA under the Stablecoins Ordinance on 10 Apr 2026."],
      link: ["hkrulebook", HK_LINK_NOTE],
      rails: [null, "Retail distribution through PayMe is cited; bank settlement rails are not."] },
    anchorpoint: { tier: "Issuer", licence: "cited",
      entity: ["Anchorpoint Financial Limited", "Licensed by HKMA under the Stablecoins Ordinance on 10 Apr 2026."],
      link: ["hkrulebook", HK_LINK_NOTE],
      rails: [null, "One fund transaction settled in HKDAP (Sep 2026) is cited; bank settlement rails are not."] },
    jpyc: { tier: "Secondary", licence: "cited",
      entity: ["JPYC Inc.", "Registered with Japan’s FSA as a Fund Transfer Service Provider on 18 Aug 2025."],
      link: ["jproutes", "Secondary summary of the FSA registration. The FSA register URL itself is not in the cited sources."] },
    franklin: { tier: "Issuer", licence: "cited",
      entity: [null, "The fund (Franklin Onchain U.S. Dollar Short-Term Money Market Fund) and DBS Bank are named, but not the MAS-licensed entity."],
      link: ["franklindbs", "Issuer press release announcing the MAS-regulated fund with DBS Bank. Not a register entry."],
      rails: [null, "Access through DBS Bank is cited; bank settlement rails are not."] },
    blackrock: { tier: "Secondary", licence: "none",
      entity: [null, "No APAC licence is cited."],
      link: [null, "No APAC licence is cited."],
      custodian: [null, "Offered through Securitize; a custodian or trustee is not named."],
      minimum: [null, "Eligibility is cited (Qualified Purchasers and institutions), but not a minimum amount."] },
    ondo: { tier: "Secondary", licence: "none",
      entity: [null, "No APAC licence is cited."],
      link: [null, "No APAC licence is cited."],
      custodian: [null, "OUSG is backed by money market funds from BlackRock, Franklin Templeton, Fidelity, WisdomTree and FundBridge; a custodian or trustee is not named."] },
    chinaamc: { tier: "Secondary", licence: "cited",
      entity: [null, "The fund is cited as SFC-authorised, but the licensed manager entity is not named."],
      link: [null, "No SFC product register link is cited."],
      custodian: ["Standard Chartered (tokenisation agent and custodian)", "Uses Libeara tokenisation infrastructure."],
      rails: [null, "24/7 trading on PantherTrade and one HKDAP-settled fund transaction are cited; bank settlement rails are not."] }
  };
  OPERATORS.forEach(function (o) {
    var d = DD[o.id];
    o.last_verified = "2026-12-21";
    o.sourceTier = d.tier;
    o.licenceStatus = LICENCE_STATUS[d.licence] ? d.licence : "none";
    o.hasCitedApacLicence = o.licenceStatus === "cited";
    o.jurReported = o.jurReported || [];
    o.dd = {};
    DD_FIELDS.forEach(function (f) {
      var v = d[f[0]] || [null, ""];
      o.dd[f[0]] = { value: v[0], note: v[1] || "" };
    });
  });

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

  // bars: [value, label, as-of, optional upper bound]. A fourth element draws a range
  // (reported low to high), not two readings and not a trend.
  var CHART = [
    { op: "franklin", label: "Franklin Templeton", sub: "Issuer total", bars: [[3.3, "$3.3B", "19 Dec 2026"]] },
    { op: "ondo", label: "Ondo Yield Assets", sub: "USDY and OUSG", bars: [[2.68, "$2.68B", "20 Dec 2026"]] },
    { op: "circle", label: "Circle USYC", sub: "Single product", bars: [[2.52, "~$2.52B", "19 Dec 2026"]] },
    { op: "blackrock", label: "BlackRock BUIDL", sub: "Single product, reported range", bars: [[2.08, "$2.08B–$2.38B", "Nov–Dec 2026 reported range", 2.38]] }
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
  var LOG_MAX = 200;
  // Storage is untrusted: keep only well-formed { at, action, operators } records.
  function cleanLogEntry(e) {
    if (!e || Object.prototype.toString.call(e) !== "[object Object]") return null;
    if (typeof e.action !== "string" || !e.action || typeof e.at !== "string" || isNaN(Date.parse(e.at))) return null;
    var ops = Array.isArray(e.operators) ? e.operators.filter(function (id) { return typeof id === "string"; }) : [];
    return { at: e.at, action: e.action, operators: ops };
  }
  function readLog() {
    var v;
    try { v = JSON.parse(localStorage.getItem(LOG_KEY)); } catch (e) { return []; }
    return Array.isArray(v) ? v.map(cleanLogEntry).filter(Boolean).slice(-LOG_MAX) : [];
  }
  function log(entries) {
    var at = new Date().toISOString();
    var all = readLog().concat(entries.map(function (e) { return { at: at, action: e[0], operators: e[1] }; }));
    try { localStorage.setItem(LOG_KEY, JSON.stringify(all.slice(-LOG_MAX))); } catch (e) { /* storage blocked: skip logging */ }
    renderLog();
  }
  function renderLog() {
    var entries = readLog();
    $("log-count").textContent = entries.length ? plural(entries.length, "entry").replace("entrys", "entries") + ", newest first." : "No entries yet.";
    $("log-list").innerHTML = entries.slice().reverse().map(function (e) {
      var names = e.operators.map(function (id) { var o = opById(id); return o ? o.name : id; }).join(", ");
      return "<li>" + esc(new Date(e.at).toLocaleString("en-GB")) + " · " + esc(e.action) + ": " + esc(names) + "</li>";
    }).join("");
    $("log-clear").hidden = !entries.length;
  }

  /* --------------------------------------------------------------- filters */
  var state = { category: "", jurisdiction: "", access: "", licence: "", q: "", open: "", newsCat: "", newsOp: "", pins: [] };
  var MAX_PINS = 4;

  function searchFields(o) {
    return [
      ["name", o.name], ["product", o.product], ["category", o.category],
      ["licensing", (o.regulator || "") + " " + (o.regulatorNote || "")],
      ["scale", o.scale.map(function (s) { return (s[0] || "") + " " + s[1] + " " + s[2]; }).join(" ")],
      ["chains and rails", o.rails || ""], ["access", o.accessText],
      ["verified facts", o.facts.join(" ")], ["structure", o.structure.join(" ")], ["APAC footprint", o.footprint.join(" ")],
      // Only stated DD values. Gap fields and DD notes (which explain gaps and provenance) are not indexed.
      ["due-diligence fields", DD_FIELDS.filter(function (f) { return o.dd[f[0]].value; })
        .map(function (f) { return ddText(o, f[0]); }).join(" ")]
    ].map(function (f) { return [f[0], stripGaps(f[1])]; });
  }
  // Removes the gap marker wherever it sits inside data text (e.g. "Reserve composition:
  // not stated in cited sources."), and the Circle attribution caveat, so gap words never hit.
  function reEscape(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  var GAP_RE = new RegExp("[^.;:]*:?\\s*" + reEscape(ND) + "\\.?", "gi");
  var CAVEAT_RE = new RegExp(reEscape(CIRCLE_MPI.slice(0, -1)) + "\\.?", "gi");
  var NO_LICENCE_RE = /No APAC licence is cited\.?/gi;
  function stripGaps(text) { return String(text || "").replace(CAVEAT_RE, " ").replace(NO_LICENCE_RE, " ").replace(GAP_RE, " "); }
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
  // Query terms that do not appear in any searchable field of the operator.
  function missingTerms(o) {
    var text = searchFields(o).map(function (f) { return f[1]; }).join(" ").toLowerCase();
    return terms().filter(function (t) { return text.indexOf(t) === -1; });
  }
  function passesGate(o, gate, value) {
    if (!value) return true;
    if (gate === "category") return o.cat.indexOf(value) !== -1;
    if (gate === "jurisdiction") return o.jur.indexOf(value) !== -1;
    if (gate === "licence") return o.hasCitedApacLicence === true;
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
      else {
        var note = g === "licence" ? o.licenceNote : g === "jurisdiction" && o.jurNote ? o.jurNote[v] : "";
        out.push(GATES[g].label + ": " + GATES[g].fail[v] + "." + (note ? " " + note : ""));
      }
    });
    var miss = missingTerms(o);
    if (miss.length) out.push("Missing keyword " + (miss.length === 1 ? "term" : "terms") + ": " +
      miss.map(function (t) { return "“" + t + "”"; }).join(", ") + " (not found in its entry).");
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
          var none = GATES[g].empty && GATES[g].empty[o[0]];
          return '<button type="button" class="filter-pill' + (none ? " is-empty-coverage" : "") + '" data-value="' + esc(o[0]) + '"' +
            (none ? ' title="' + esc(none) + '"' : "") + ">" + esc(o[1]) + ' <span class="n"></span>' +
            (none ? '<span class="visually-hidden"> ' + esc(none) + "</span>" : "") + "</button>";
        }).join("");
      }
      Array.prototype.forEach.call(box.children, function (b) {
        var v = b.getAttribute("data-value");
        b.setAttribute("aria-pressed", String(state[g] === v));
        b.querySelector(".n").textContent = "(" + pool.filter(function (o) { return passesGate(o, g, v); }).length + ")";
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
      ["Licensing", (o.regulator ? esc(o.regulator) : undisclosed + "<br>" + esc(o.regulatorNote)) + licenceFlagHtml(o)],
      ["Scale / AUM", "<div>" + scaleCell(o) + "</div>", "num"],
      ["Chains / rails", o.rails ? esc(o.rails) : undisclosed],
      ["Access", esc(o.accessText)]
    ];
    return '<tr role="row" class="op-row' + (open ? " is-open" : "") + (isPinned(o.id) ? " is-pinned" : "") + '" data-op="' + o.id + '">' +
      '<th role="rowheader" scope="row" class="op-cell"><strong>' + esc(o.name) + "</strong><small>" + esc(o.product) + "</small>" +
      '<div class="op-badges">' + tierHtml(o) + freshnessHtml(o) + "</div>" + pinButtonHtml(o) +
      (why.length ? '<p class="why">Matches: ' + esc(why.join("; ")) + ".</p>" : "") + "</th>" +
      cells.map(function (c) { return '<td role="cell" data-label="' + c[0] + '"' + (c[2] ? ' class="' + c[2] + '"' : "") + "><div>" + c[1] + "</div></td>"; }).join("") +
      '<td role="cell"><button type="button" class="text-button inspect" aria-expanded="' + open + '" aria-label="' + (open ? "Close " : "Inspect ") + esc(o.name) + '"' + (open ? ' aria-controls="detail-' + o.id + '"' : "") + ">" + CHEVRON + (open ? "Close" : "Inspect") + "</button></td></tr>" +
      (open ? detailHtml(o) : "");
  }
  function detailHtml(o) {
    function sec(title, items) { return "<section><h3>" + title + "</h3><ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></section>"; }
    var news = NEWS.filter(function (n) { return n.ops.indexOf(o.id) !== -1; }).length;
    return '<tr role="row" class="detail-row" id="detail-' + o.id + '"><td role="cell" colspan="7"><div class="detail">' +
      '<section class="dd-section"><h3>Institutional due diligence</h3>' + ddListHtml(o) + "</section><div>" +
      sec("Verified facts", o.facts) + sec("Reserve and product structure", o.structure) + "</div><div>" + sec("APAC footprint", o.footprint) +
      '<section><h3>Sources</h3><ul class="source-list">' + o.sources.concat(o.context || []).map(sourceItem).join("") + "</ul></section>" +
      (news ? '<section><button type="button" class="text-button" data-news="' + o.id + '">See ' + plural(news, "dated development") + "</button></section>" : "") +
      "</div></div></td></tr>";
  }

  function renderTable() {
    var shown = OPERATORS.filter(function (o) { return passesAll(o); });
    var hidden = OPERATORS.filter(function (o) { return shown.indexOf(o) === -1; });
    if (state.open && shown.indexOf(opById(state.open)) === -1) state.open = "";

    var parts = activeGates().map(function (g) { return GATES[g].label + ": " + optionLabel(g, state[g]); });
    if (state.q) parts.push("Keyword: “" + state.q + "”");
    $("summary").innerHTML = "<strong>Showing " + shown.length + " of " + OPERATORS.length + " operators</strong>" +
      (parts.length ? " matching " + esc(parts.join(" and ")) + "." : ". No filters are set.");
    $("gate-notes").innerHTML = activeGates().map(function (g) {
      var none = GATES[g].empty && GATES[g].empty[state[g]];
      return "<li>" + esc(optionLabel(g, state[g])) + " means the operator " + esc(GATES[g].pass[state[g]]) + "." + (none ? " <strong>" + esc(none) + "</strong>" : "") + "</li>";
    }).join("");
    $("reset").hidden = !parts.length;

    $("rows").innerHTML = shown.map(rowHtml).join("");
    document.querySelector(".op-table").hidden = !shown.length;
    $("empty").hidden = !!shown.length;
    var emptyJur = state.jurisdiction && GATES.jurisdiction.empty[state.jurisdiction];
    if (!shown.length) $("empty").textContent = emptyJur
      ? optionLabel("jurisdiction", state.jurisdiction) + " (0): " + emptyJur + " The option is shown so the map’s coverage boundary is visible; it is not a finding that no issuer operates there."
      : "No operator passes every filter. Set one filter back to All, or see below why each was filtered out.";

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
    renderShortlist();
    SuiteUtils.syncUrlState(shareState());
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
    state.category = state.jurisdiction = state.access = state.licence = state.q = "";
    $("q").value = "";
  }
  function openFromChart(id) {
    var o = opById(id);
    if (!o) return;
    hideTip();
    if (!passesAll(o)) clearFilters();
    state.open = "";
    update();
    toggle(id, true);
    document.querySelector('[data-op="' + id + '"]').scrollIntoView({ block: "start" });
  }

  /* ----------------------------------------------------------------- chart */
  var tip = $("tooltip");
  // Built from plain-text data attributes with textContent; no HTML is stored or injected.
  function showTip(bar, x, y) {
    var title = document.createElement("strong");
    title.textContent = bar.getAttribute("data-tip-title") || "";
    tip.textContent = "";
    tip.appendChild(title);
    tip.appendChild(document.createTextNode(bar.getAttribute("data-tip-body") || ""));
    tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(x + 12, document.documentElement.clientWidth - w - 8)) + "px";
    tip.style.top = (y + h + 20 > window.innerHeight ? y - h - 12 : y + 14) + "px";
  }
  function hideTip() { tip.hidden = true; }

  function renderChart() {
    var box = $("chart"), W = Math.round(box.clientWidth);
    if (!W) return;
    var narrow = W < 560, left = narrow ? 0 : 160, right = narrow ? 230 : 260, barH = 20, max = 3.3;
    var x = function (v) { return left + v / max * (W - left - right); };
    var y = 4, body = "";
    var E = SuiteUtils.escapeHtml;
    CHART.forEach(function (r) {
      var top = y;
      if (narrow) {
        body += '<text class="bar-label" x="0" y="' + (y + 13) + '">' + E(r.label) + '<tspan dx="6" style="font-weight:400;fill:var(--ink-secondary)">' + E(r.sub) + "</tspan></text>";
        y += 20;
      } else {
        var mid = y + (r.bars.length * (barH + 4) - 4) / 2;
        body += '<text class="bar-label" x="0" y="' + (mid - 1) + '">' + E(r.label) + '</text><text x="0" y="' + (mid + 14) + '">' + E(r.sub) + "</text>";
      }
      r.bars.forEach(function (b) {
        var hi = b[3], isRange = typeof hi === "number";
        var x1 = x(b[0]), xEnd = isRange ? x(hi) : x1;
        var tipBody = isRange
          ? "Reported AUM range for Nov–Dec 2026: $" + b[0].toFixed(2) + "B to $" + hi.toFixed(2) + "B. A range, not a trend: the source attaches no month to either end."
          : r.sub + ", " + b[2];
        var shape;
        if (isRange) {
          // Pale floor up to the reported low, then a bracketed band from low to high.
          shape = '<path class="fill range-floor" d="M' + left + " " + y + "H" + x1 + "v" + barH + "H" + left + 'z"/>' +
            '<rect class="range-band" x="' + x1 + '" y="' + (y + 2) + '" width="' + Math.max(2, xEnd - x1) + '" height="' + (barH - 4) + '" rx="2"/>' +
            '<path class="range-cap" d="M' + x1 + " " + (y - 1) + "v" + (barH + 2) + "M" + xEnd + " " + (y - 1) + "v" + (barH + 2) + '"/>';
        } else {
          shape = '<path class="fill" d="M' + left + " " + y + "H" + (x1 - 4) + "a4 4 0 0 1 4 4v" + (barH - 8) + "a4 4 0 0 1-4 4H" + left + 'z"/>';
        }
        body += '<g class="bar' + (isRange ? " is-range" : "") + '" tabindex="0" role="button" data-op="' + E(r.op) + '"' +
          ' data-tip-title="' + E(r.label + ": " + b[1]) + '" data-tip-body="' + E(tipBody) + '"' +
          ' aria-label="' + E(r.label + ", " + b[1] + ", " + b[2] + (isRange ? ", a reported range, not a trend" : "") + ". Open operator.") + '">' +
          '<rect class="hit" x="' + (left + 1) + '" y="' + (y - 2) + '" width="' + (W - left - 2) + '" height="' + (barH + 4) + '"/>' + shape +
          '<text class="bar-value" x="' + (xEnd + 8) + '" y="' + (y + 15) + '">' + E(b[1]) + '<tspan dx="6" style="font-weight:400;font-size:12px;fill:var(--ink-secondary)">' + E(b[2]) + "</tspan></text></g>";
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
    if (!opById(state.newsOp)) state.newsOp = "";
    var list = newsMatches();
    $("news-cats").innerHTML || ($("news-cats").innerHTML = [["", "All"]].concat(NEWS_CATS).map(function (c) {
      return '<button type="button" class="filter-pill" data-cat="' + c[0] + '">' + c[1] + "</button>";
    }).join(""));
    document.querySelectorAll("[data-cat]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === state.newsCat)); });
    $("news-op").value = state.newsOp;

    var parts = [];
    if (state.newsCat) parts.push("category " + catLabel(state.newsCat));
    if (state.newsOp) parts.push("operator " + opById(state.newsOp).name);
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
        ? "The cited sources give no dated development for " + opById(state.newsOp).name + ". Its figures are in the comparison table."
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
        operators: { category: gate("category"), jurisdiction: gate("jurisdiction"), accessTier: gate("access"), apacLicence: gate("licence"), keyword: state.q || null },
        developments: { category: state.newsCat ? catLabel(state.newsCat) : "All", operator: opById(state.newsOp) ? opById(state.newsOp).name : "All" }
      },
      operators: OPERATORS.filter(function (o) { return passesAll(o); }).map(function (o) {
        return {
          id: o.id, operator: o.name, product: o.product, category: o.category,
          regulator: o.regulator || ND, regulatorNote: o.regulatorNote || null,
          jurisdictions: o.jur.map(function (j) { return optionLabel("jurisdiction", j); }),
          accessTier: optionLabel("access", o.access), access: o.accessText,
          scale: o.scale.map(function (s) { return { measure: s[1], value: s[0] || ND, asOf: s[2] || null }; }),
          chainsAndRails: o.rails || ND, facts: o.facts, structure: o.structure, apacFootprint: o.footprint,
          reportedJurisdictions: o.jurReported.map(function (j) { return optionLabel("jurisdiction", j); }),
          hasCitedApacLicence: o.hasCitedApacLicence, apacLicenceStatus: o.licenceStatus, sourceTier: o.sourceTier, lastVerified: o.last_verified,
          dueDiligence: DD_FIELDS.reduce(function (acc, f) { acc[f[1]] = { value: ddText(o, f[0]), note: o.dd[f[0]].note || null }; return acc; }, {}),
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

  /* ----------------------------------------------- due-diligence rendering */
  var TIER_INFO = {
    Official: ["badge-tier-official", "Official source: published by a regulator or standard-setter"],
    Issuer: ["badge-tier-issuer", "Issuer source: published by the operator itself"],
    Secondary: ["badge-tier-secondary", "Secondary source: trade press, guides or data aggregators"]
  };
  function tierHtml(o) {
    var t = TIER_INFO[o.sourceTier];
    return '<span class="' + t[0] + '" title="' + esc(t[1]) + '">' + esc(o.sourceTier) + "</span>";
  }
  function freshnessHtml(o) {
    // Stale (> 30 days) shows "Verify freshness"; otherwise a neutral "Verified <date>" pill.
    return SuiteUtils.formatFreshnessBadge(o.last_verified, 30) || SuiteUtils.formatVerifiedPill(o.last_verified, 30);
  }
  function freshnessText(o) {
    return SuiteUtils.isStale(o.last_verified, 30) ? "Verify freshness (over 30 days)" : "Within 30 days";
  }
  function licenceFlagHtml(o) {
    var s = LICENCE_STATUS[o.licenceStatus];
    return o.hasCitedApacLicence ? "" : '<div class="flag-line"><span class="badge-warn-licence" title="' + esc(s.title) + '">' + esc(s.label) + "</span></div>";
  }
  function licenceFlagText(o) { return LICENCE_STATUS[o.licenceStatus].label; }
  function licenceCellHtml(o) {
    return (o.hasCitedApacLicence ? '<span class="dd-value">Yes</span>' : licenceFlagHtml(o)) +
      (o.licenceNote ? '<small class="dd-note">' + esc(o.licenceNote) + "</small>" : "");
  }
  function ddText(o, key) {
    var f = o.dd[key];
    if (key === "link") return f.value ? SOURCES[f.value][1] : ND;
    return f.value || ND;
  }
  function ddHtml(o, key) {
    var f = o.dd[key], main;
    if (key === "link") main = f.value ? link(f.value) : undisclosed;
    else main = f.value ? esc(f.value) : undisclosed;
    return '<span class="dd-value">' + main + "</span>" + (f.note ? '<small class="dd-note">' + esc(f.note) + "</small>" : "");
  }
  function ddListHtml(o) {
    return '<dl class="dd-list">' + DD_FIELDS.map(function (f) {
      return "<div><dt>" + esc(f[1]) + "</dt><dd>" + ddHtml(o, f[0]) + "</dd></div>";
    }).join("") +
      "<div><dt>APAC licence cited</dt><dd>" + licenceCellHtml(o) + "</dd></div>" +
      "<div><dt>Source tier · last verified</dt><dd>" + tierHtml(o) + " " + freshnessHtml(o) + "</dd></div></dl>";
  }
  function scaleText(o) {
    return o.scale.map(function (s) { return (s[0] || ND) + " (" + s[1] + (s[2] ? ", " + s[2] : "") + ")"; }).join("; ");
  }
  function sourceIds(o) { return o.sources.concat(o.context || []); }

  // One list drives the comparison drawer, the print brief and the CSV.
  var COMPARE_ROWS = [
    { label: "Category", text: function (o) { return o.category; } },
    { label: "Primary APAC licensing", text: function (o) { return o.regulator || ND; },
      html: function (o) { return (o.regulator ? esc(o.regulator) : undisclosed + '<small class="dd-note">' + esc(o.regulatorNote) + "</small>"); } },
    { label: "APAC licence cited", text: licenceFlagText, html: licenceCellHtml }
  ].concat(DD_FIELDS.map(function (f) {
    return { label: f[1], dd: true, text: function (o) { return ddText(o, f[0]); }, html: function (o) { return ddHtml(o, f[0]); } };
  })).concat([
    { label: "Access", text: function (o) { return o.accessText; } },
    { label: "Verified scale / AUM", text: scaleText, html: function (o) { return scaleCell(o); } },
    { label: "Chains / rails", text: function (o) { return o.rails || ND; }, html: function (o) { return o.rails ? esc(o.rails) : undisclosed; } },
    { label: "Source tier", text: function (o) { return o.sourceTier; }, html: tierHtml },
    { label: "Last verified", text: function (o) { return o.last_verified; },
      html: function (o) { return freshnessHtml(o); } },
    { label: "Sources", noDiff: true, text: function (o) { return sourceIds(o).map(function (id) { return SOURCES[id][1]; }).join(" "); },
      html: function (o) { return '<ul class="cmp-sources">' + sourceIds(o).map(function (id) { return "<li>" + link(id) + "</li>"; }).join("") + "</ul>"; } }
  ]);
  function rowDiffers(row, ops) {
    if (row.noDiff || ops.length < 2) return false;
    var first = row.text(ops[0]);
    return ops.some(function (o) { return row.text(o) !== first; });
  }

  /* -------------------------------------------------------------- shortlist */
  function pinned() { return state.pins.map(opById).filter(Boolean); }
  function isPinned(id) { return state.pins.indexOf(id) !== -1; }
  function pinButtonHtml(o) {
    var on = isPinned(o.id), full = !on && state.pins.length >= MAX_PINS;
    return '<button type="button" class="pin-btn" data-pin="' + o.id + '" aria-pressed="' + on + '"' +
      (full ? ' aria-disabled="true" title="Shortlist is full (4 / 4). Remove one to pin another."' : "") +
      ' aria-label="' + (on ? "Unpin " : "Pin ") + esc(o.name) + (on ? " from" : " to") + ' shortlist">' +
      '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 1.5h6v9L6 8 3 10.5z" fill="' + (on ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>' +
      (on ? "Pinned" : "Pin") + "</button>";
  }
  function togglePin(id, btn) {
    var op = opById(id);
    if (!op) return;
    if (isPinned(id)) {
      state.pins = state.pins.filter(function (p) { return p !== id; });
      log([["unpinned", [id]]]);
    } else if (state.pins.length >= MAX_PINS) {
      SuiteUtils.showToast("The shortlist holds up to 4 operators. Remove one to pin " + op.name + ".", "warn");
      return;
    } else {
      state.pins = state.pins.concat(id);
      log([["pinned", [id]]]);
    }
    afterPinChange();
    if (btn) {
      var again = document.querySelector('[data-pin="' + id + '"]');
      if (again) again.focus({ preventScroll: true });
    }
  }
  function afterPinChange() {
    renderTable();
    renderShortlist();
    SuiteUtils.syncUrlState(shareState());
    if (drawerOpen()) {
      if (state.pins.length < 2) {
        closeCompare();
        SuiteUtils.showToast("Comparison closed: pin at least 2 operators to compare.", "info");
      } else {
        renderCompare();
      }
    }
  }
  function renderShortlist() {
    var ops = pinned(), n = ops.length;
    document.body.classList.toggle("has-shortlist", n > 0);
    $("pin-count").textContent = n + " / " + MAX_PINS + " pinned";
    $("shortlist-chips").innerHTML = n ? ops.map(function (o) {
      var hiddenByFilter = !passesAll(o);
      return '<li class="chip"><span>' + esc(o.name) + (hiddenByFilter ? ' <small>(outside current filters)</small>' : "") + "</span>" +
        '<button type="button" class="chip-x" data-unpin="' + o.id + '" aria-label="Remove ' + esc(o.name) + ' from shortlist">' +
        '<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M2 2l6 6M8 2L2 8" stroke="currentColor" stroke-width="1.4"/></svg></button></li>';
    }).join("") : '<li class="chip-empty">Pin 2 to 4 operators from the table to compare them side by side.</li>';
    $("compare-btn").disabled = n < 2;
    $("compare-hint").textContent = n === 1 ? "Pin one more to compare." : "";
    $("shortlist-csv").disabled = n < 1;
    $("shortlist-csv").textContent = n ? "Export shortlist CSV (" + n + ")" : "Export shortlist CSV";
    $("shortlist-clear").hidden = !n;
    renderToolbar();
  }
  function renderToolbar() {
    var n = state.pins.length, shown = OPERATORS.filter(function (o) { return passesAll(o); }).length;
    $("export-csv").textContent = n ? "Export Shortlist CSV (" + n + ")" : "Export Filtered CSV";
    $("export-csv").disabled = !n && !shown;
    $("toolbar-note").textContent = n
      ? "CSV and print cover your " + plural(n, "pinned operator") + ", including every due-diligence field and source."
      : "CSV and print cover the " + plural(shown, "operator") + " passing the filters. Pin operators to export a shortlist instead.";
  }

  /* --------------------------------------------------------- compare drawer */
  var drawer = $("compare-drawer"), backdrop = $("compare-backdrop"), lastFocus = null;
  function drawerOpen() { return !drawer.hidden; }
  function renderCompare() {
    var ops = pinned(), diffOnly = $("diff-only").checked, diffCount = 0;
    var head = '<thead><tr><th scope="col" class="cmp-field">Field</th>' + ops.map(function (o) {
      return '<th scope="col" class="cmp-op"><strong>' + esc(o.name) + "</strong><small>" + esc(o.product) + "</small>" +
        '<button type="button" class="text-button cmp-remove" data-unpin="' + o.id + '" aria-label="Remove ' + esc(o.name) + ' from comparison">Remove</button></th>';
    }).join("") + "</tr></thead>";
    var body = COMPARE_ROWS.map(function (r) {
      var differs = rowDiffers(r, ops);
      if (differs) diffCount++;
      if (diffOnly && !differs) return "";
      return '<tr class="' + (differs ? "is-diff" : "is-same") + (r.dd ? " is-dd" : "") + '"><th scope="row" class="cmp-field">' + esc(r.label) +
        (differs ? ' <span class="diff-tag">Differs</span>' : "") + "</th>" +
        ops.map(function (o) { return "<td>" + (r.html ? r.html(o) : esc(r.text(o))) + "</td>"; }).join("") + "</tr>";
    }).join("");
    $("compare-table").innerHTML = head + "<tbody>" + body + "</tbody>";
    $("compare-table").style.setProperty("--cols", ops.length);
    $("compare-desc").textContent = "Comparing " + plural(ops.length, "operator") + ". Data as of " + SuiteUtils.formatDate(AS_OF) +
      ". “Not stated in cited sources” means the cited sources are silent. Nothing here is scored or ranked.";
    $("diff-summary").textContent = diffCount + " of " + COMPARE_ROWS.filter(function (r) { return !r.noDiff; }).length + " fields differ";
  }
  function focusables() {
    return Array.prototype.filter.call(drawer.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])'), function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
  }
  function openCompare() {
    if (state.pins.length < 2) return;
    lastFocus = document.activeElement;
    renderCompare();
    drawer.hidden = false; backdrop.hidden = false;
    document.body.classList.add("drawer-open");
    $("compare-close").focus();
    log([["compared", state.pins.slice()]]);
  }
  function closeCompare() {
    drawer.hidden = true; backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    var back = lastFocus && document.body.contains(lastFocus) && !lastFocus.disabled ? lastFocus : $("compare-btn");
    if (back.disabled) back = $("export-csv");
    back.focus({ preventScroll: true });
  }
  drawer.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); closeCompare(); return; }
    if (e.key !== "Tab") return;
    var f = focusables(); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* -------------------------------------------------------------- CSV export */
  var CSV_HEADERS = [
    { key: "id", label: "ID" }, { key: "operator", label: "Operator" }, { key: "product", label: "Product" },
    { key: "category", label: "Category" }, { key: "licensing", label: "Primary APAC licensing" },
    { key: "jurisdictions", label: "APAC jurisdictions (cited)" },
    { key: "reportedJurisdictions", label: "Reported licence, source not cited" }, { key: "apacLicence", label: "Has cited APAC licence" },
    { key: "accessTier", label: "Access tier" }, { key: "access", label: "Access" }
  ].concat(DD_FIELDS.map(function (f) { return { key: "dd_" + f[0], label: f[1] }; }))
   .concat(DD_FIELDS.map(function (f) { return { key: "ddnote_" + f[0], label: f[1] + " (note)" }; }))
   .concat([
    { key: "scale", label: "Verified scale / AUM" }, { key: "rails", label: "Chains / rails" },
    { key: "tier", label: "Source tier" }, { key: "verified", label: "Last verified" }, { key: "fresh", label: "Freshness" },
    { key: "sourceUrls", label: "Source URLs" }, { key: "asOf", label: "Data as of" }
  ]);
  function csvRow(o) {
    var r = {
      id: o.id, operator: o.name, product: o.product, category: o.category,
      licensing: o.regulator || ND + (o.regulatorNote ? ". " + o.regulatorNote : ""),
      jurisdictions: o.jur.map(function (j) { return optionLabel("jurisdiction", j); }).join("; "),
      reportedJurisdictions: o.jurReported.map(function (j) { return optionLabel("jurisdiction", j); }).join("; "),
      apacLicence: LICENCE_STATUS[o.licenceStatus].csv,
      accessTier: optionLabel("access", o.access), access: o.accessText,
      scale: scaleText(o), rails: o.rails || ND, tier: o.sourceTier, verified: o.last_verified, fresh: freshnessText(o),
      sourceUrls: sourceIds(o).map(function (id) { return SOURCES[id][1]; }).join(" ; "), asOf: AS_OF
    };
    DD_FIELDS.forEach(function (f) { r["dd_" + f[0]] = ddText(o, f[0]); r["ddnote_" + f[0]] = o.dd[f[0]].note; });
    return r;
  }
  function todayIso() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function exportCsv(scope) {
    var useShortlist = scope === "shortlist" || (scope !== "filtered" && state.pins.length > 0);
    var ops = useShortlist ? pinned() : OPERATORS.filter(function (o) { return passesAll(o); });
    if (!ops.length) { SuiteUtils.showToast("Nothing to export: no operator passes the filters.", "warn"); return; }
    SuiteUtils.downloadCsv((useShortlist ? "apac-operator-shortlist-" : "apac-operator-map-filtered-") + todayIso() + ".csv",
      CSV_HEADERS, ops.map(csvRow));
    SuiteUtils.showToast("Exported " + plural(ops.length, useShortlist ? "shortlisted operator" : "operator") + " to CSV", "success");
    log([["exported CSV", ops.map(function (o) { return o.id; })]]);
  }

  /* ------------------------------------------------------- A4 print brief */
  function filterSummary() {
    var parts = activeGates().map(function (g) { return GATES[g].label + ": " + optionLabel(g, state[g]); });
    if (state.q) parts.push("Keyword: “" + state.q + "”");
    return parts;
  }
  function packSources(ops) {
    var seen = {}, ids = [];
    ops.forEach(function (o) { sourceIds(o).forEach(function (id) { if (!seen[id]) { seen[id] = 1; ids.push(id); } }); });
    return '<section class="pack-sources"><h2>Sources</h2><ol>' + ids.map(function (id) {
      var s = SOURCES[id];
      return "<li>" + esc(s[0]) + (s[2] ? " (" + (s[2] === "official" ? "Official" : "Issuer") + ")" : "") + '<span class="url">' + esc(s[1]) + "</span></li>";
    }).join("") + "</ol></section>";
  }
  var PACK_NOTE = '<p class="pack-note">“Not stated in cited sources” means the sources in research-sources.md do not state the value. It is not a finding that the value does not exist. Public information only; not legal, regulatory or investment advice.</p>';
  function buildPrintPack() {
    var ops, html;
    if (state.pins.length) {
      ops = pinned();
      html = '<h2>Shortlist comparison (' + ops.length + " / " + MAX_PINS + ")</h2>" +
        '<table class="data-table pack-table pack-compare"><thead><tr><th scope="col">Field</th>' +
        ops.map(function (o) { return '<th scope="col">' + esc(o.name) + "<small>" + esc(o.product) + "</small></th>"; }).join("") + "</tr></thead><tbody>" +
        COMPARE_ROWS.filter(function (r) { return !r.noDiff; }).map(function (r) {
          var d = rowDiffers(r, ops);
          return '<tr class="' + (d ? "is-diff" : "") + '"><th scope="row">' + esc(r.label) + (d ? ' <span class="diff-tag">Differs</span>' : "") + "</th>" +
            ops.map(function (o) { return "<td>" + (r.html ? r.html(o) : esc(r.text(o))) + "</td>"; }).join("") + "</tr>";
        }).join("") + "</tbody></table>" +
        '<h2 class="pack-break">Operator detail</h2>' + ops.map(function (o) {
          function list(t, items) { return "<h4>" + t + "</h4><ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }
          return '<section class="pack-op"><h3>' + esc(o.name) + " · " + esc(o.product) + "</h3>" +
            list("Verified facts", o.facts) + list("Reserve and product structure", o.structure) + list("APAC footprint", o.footprint) + "</section>";
        }).join("");
    } else {
      ops = OPERATORS.filter(function (o) { return passesAll(o); });
      html = "<h2>Filtered operators (" + ops.length + " of " + OPERATORS.length + ")</h2>" +
        '<table class="data-table pack-table"><thead><tr><th scope="col">Operator &amp; product</th><th scope="col">Primary APAC licensing</th><th scope="col">Verified scale / AUM</th><th scope="col">Access</th><th scope="col">Source tier · verified</th></tr></thead><tbody>' +
        ops.map(function (o) {
          return '<tr><th scope="row">' + esc(o.name) + "<small>" + esc(o.product) + "</small></th><td>" +
            (o.regulator ? esc(o.regulator) : undisclosed) + licenceFlagHtml(o) + "</td><td>" + scaleCell(o) + "</td><td>" + esc(o.accessText) +
            "</td><td>" + tierHtml(o) + " " + freshnessHtml(o) + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<h2 class="pack-break">Institutional due-diligence fields</h2>' +
        '<table class="data-table pack-table pack-dd"><thead><tr><th scope="col">Operator</th>' +
        DD_FIELDS.map(function (f) { return '<th scope="col">' + esc(f[1]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        ops.map(function (o) {
          return '<tr><th scope="row">' + esc(o.name) + "</th>" + DD_FIELDS.map(function (f) {
            return "<td>" + (f[0] === "link" && o.dd.link.value ? esc(SOURCES[o.dd.link.value][1]) : o.dd[f[0]].value ? esc(o.dd[f[0]].value) : undisclosed) + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table>";
    }
    $("print-pack").innerHTML = html + PACK_NOTE + packSources(ops);
    return ops;
  }
  function printBrief(openDialog) {
    var ops = buildPrintPack(), shortlist = state.pins.length > 0, filters = filterSummary();
    SuiteUtils.preparePrintHeader({
      kicker: "External Engine · Due-diligence brief",
      title: shortlist ? "APAC operator shortlist: side-by-side due diligence" : "APAC stablecoin & tokenised MMF operators: filtered view",
      subtitle: shortlist ? "Pinned: " + ops.map(function (o) { return o.name; }).join(", ") : plural(ops.length, "operator") + " of " + OPERATORS.length + " passing the active filters",
      filters: shortlist ? ["Shortlist of " + ops.length].concat(filters.length ? ["table filters: " + filters.join(", ")] : []) : filters,
      scope: "Data as of " + SuiteUtils.formatDate(AS_OF) + ". Every value comes from research-sources.md; “Not stated in cited sources” marks where those sources are silent.",
      source: "APAC Institutional Stablecoin & Tokenised MMF Operator Map · Public sources only",
      print: openDialog !== false
    });
    if (openDialog !== false) log([["printed brief", ops.map(function (o) { return o.id; })]]);
  }
  var printing = false;
  window.addEventListener("beforeprint", function () { if (!printing) printBrief(false); });
  function printNow() { printing = true; try { printBrief(true); } finally { printing = false; } }

  /* ------------------------------------------------------- shareable state */
  function shareState() {
    return { category: state.category, jurisdiction: state.jurisdiction, access: state.access, licence: state.licence, q: state.q, pin: state.pins };
  }
  function restoreFromUrl() {
    var s = SuiteUtils.decodeUrlState({
      schema: { category: "string", jurisdiction: "string", access: "string", licence: "string", q: "string", pin: "array" },
      strict: true
    });
    Object.keys(GATES).forEach(function (g) {
      var v = s[g];
      if (typeof v === "string" && GATES[g].options.some(function (o) { return o[0] === v; })) state[g] = v;
    });
    if (typeof s.q === "string") { state.q = s.q.trim().slice(0, 120); $("q").value = state.q; }
    if (Array.isArray(s.pin)) {
      state.pins = s.pin.filter(function (id, i, a) { return opById(id) !== null && a.indexOf(id) === i; }).slice(0, MAX_PINS);
    }
  }

  /* ---------------------------------------------------------------- events */
  $("export-csv").addEventListener("click", function () { exportCsv(); });
  $("print-brief").addEventListener("click", printNow);
  $("share-link").addEventListener("click", function () { SuiteUtils.copyShareLink(shareState(), this); });
  $("compare-btn").addEventListener("click", openCompare);
  $("shortlist-csv").addEventListener("click", function () { exportCsv("shortlist"); });
  $("shortlist-clear").addEventListener("click", function () {
    var was = state.pins.slice();
    state.pins = [];
    log([["cleared shortlist", was]]);
    afterPinChange();
    SuiteUtils.showToast("Shortlist cleared", "info");
    $("export-csv").focus();
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-unpin]");
    if (!b) return;
    var id = b.getAttribute("data-unpin"), inDrawer = !!b.closest(".drawer");
    togglePin(id);
    if (inDrawer && drawerOpen()) { var f = focusables(); if (f.length) f[0].focus(); }
    else if (!inDrawer) { var next = document.querySelector("[data-unpin]"); (next || $("export-csv")).focus(); }
  });
  $("compare-close").addEventListener("click", closeCompare);
  backdrop.addEventListener("click", closeCompare);
  $("diff-only").addEventListener("change", renderCompare);
  $("drawer-csv").addEventListener("click", function () { exportCsv("shortlist"); });
  $("drawer-print").addEventListener("click", printNow);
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
    var pin = e.target.closest("[data-pin]");
    if (pin) { togglePin(pin.getAttribute("data-pin"), pin); return; }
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
    if (b && e.pointerType !== "touch") showTip(b, e.clientX, e.clientY); else hideTip();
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

  // KPI copy is derived from the data so it always agrees with the filter counts and exports.
  function renderKpis() {
    function names(status) {
      return OPERATORS.filter(function (o) { return o.licenceStatus === status; }).map(function (o) { return o.name; });
    }
    function and(list) { return list.length > 1 ? list.slice(0, -1).join(", ") + " and " + list[list.length - 1] : list.join(""); }
    var cited = names("cited").length, reported = names("reported"), none = names("none");
    $("kpi-operators").textContent = String(OPERATORS.length);
    $("kpi-licence").textContent = cited + " " + (cited === 1 ? "has" : "have") + " a cited APAC licence, registration or authorised fund." +
      (reported.length ? " " + and(reported.map(function (n) { return n + "’s licence"; })) +
        (reported.length === 1 ? " is" : " are") + " reported, but no licensing source is cited, so " + (reported.length === 1 ? "it is" : "they are") + " not counted." : "") +
      (none.length ? " " + and(none) + (none.length === 1 ? " has" : " have") + " none cited." : "");
  }

  /* ------------------------------------------------------------------ init */
  $("source-groups").innerHTML = SOURCE_GROUPS.map(function (g) {
    return "<section><h3>" + g[0] + "</h3><ul>" + g[1].map(sourceItem).join("") + "</ul></section>";
  }).join("");
  renderKpis();
  restoreFromUrl();
  renderLog();
  renderNews();
  renderChart();
  update();
})();
