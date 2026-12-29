import { defaultModelInputs } from "./modelDefaults";
import { anthropicIpo, offeringSummary, historicalTenderApprox, proposedFounderSaleRange } from "./anthropicIpo";
import { defaultCorrelatedConfig, runCorrelatedSimulation } from "../utils/correlatedModel";
import { defaultGlobalDevelopmentInputs, highBurdenGrantsB } from "../utils/globalDevelopmentModel";
import { runGlobalDevelopmentSimulation } from "../utils/globalDevelopmentCorrelatedModel";
import { animalWelfareCurrentSnapshot, animalWelfarePublishedScenarios, animalWelfareForecastTarget, animalWelfareNews } from "./animalWelfare";

export type TrackerScope = "main" | "global-development" | "animal-welfare";

export type ForecastSnapshot = {
  date: string;
  medianB: number;
  low80B: number;
  high80B: number;
  reviewStatus: string;
  inputsChanged: boolean;
  note: string;
  supersededSameDayReview?: { medianB: number; low80B: number; high80B: number; note: string };
  estimateKind?: "illustrative-scenario";
  adoptedForecast?: boolean;
  previousSameDayReviews?: { label: string; medianB: number; low80B: number; high80B: number; reviewStatus: string; note: string }[];
};

export type CommitmentSnapshot = {
  date: string;
  totalB: number;
  label: string;
};

export type CommitmentLedgerItem = {
  date: string;
  amountB: number;
  label: string;
  scope: TrackerScope[];
  evidenceIds: string[];
  qualification: string;
};

export type NewsItem = {
  date: string;
  title: string;
  socialTitle?: string;
  summary: string;
  scope: TrackerScope[];
  evidenceIds: string[];
  strength: "Confirmed" | "Reported" | "Planned";
};

const mainSimulation = runCorrelatedSimulation(defaultModelInputs, defaultCorrelatedConfig).summary;
const globalSimulation = runGlobalDevelopmentSimulation(defaultGlobalDevelopmentInputs);

export const giveWellBridge = {
  reported2026GrantsLowerBoundB: 1,
  coefficient2026AllocationB: 1,
  additional2027CoreB: 1.5,
  additional2027To2028MalariaB: 2,
  gaviMalariaGrantLimitM: 214
};

const additionalGiveWellCommitmentB = giveWellBridge.additional2027CoreB + giveWellBridge.additional2027To2028MalariaB;
const scenarioReviewDate = "2026-12-29";
const reviewDate = "2026-12-28";
const previousReviewDate = "2026-12-14";
const frontierB = 0.1;
const conjecturesLimitB = 0.1;
const sharePrices = { dec14: 123.21, dec24: 157.05, dec28: 154.16 };
const dayMs = 86_400_000;
const elapsedDays = (Date.parse(reviewDate) - Date.parse(previousReviewDate)) / dayMs;
const remainingDays = (Date.parse("2027-12-31") - Date.parse(reviewDate)) / dayMs;

export const commitmentLedger: CommitmentLedgerItem[] = [
  {
    date: "2026-01-20",
    amountB: 0.05,
    label: "OpenAI and Gates Foundation: Horizon 1000",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-horizon-1000"],
    qualification: "Funding, technology, and technical support for African primary care; not a cash-only figure."
  },
  {
    date: "2026-05-14",
    amountB: 0.2,
    label: "Anthropic and Gates Foundation partnership",
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-gates", "gates-anthropic"],
    qualification: "Four-year grant, Claude-credit, and technical-support commitment with U.S. and LMIC work."
  },
  {
    date: "2026-06-11",
    amountB: 0.15,
    label: "Anthropic: Claude Corps",
    scope: ["main"],
    evidenceIds: ["anthropic-claude-corps"],
    qualification: "A U.S. nonprofit fellowship program; broad public benefit rather than AIS/EA operating grants."
  },
  {
    date: "2026-06-15",
    amountB: 0.05,
    label: "OpenAI Foundation: 2026 People-First AI Fund",
    scope: ["main"],
    evidenceIds: ["openai-people-first-2026"],
    qualification: "A U.S.-focused unrestricted-grant commitment for eligible community organizations."
  },
  {
    date: "2026-07-21",
    amountB: 0.04,
    label: "Anthropic: total support for Public First Action",
    scope: ["main"],
    evidenceIds: ["anthropic-public-first-40m"],
    qualification: "Restricted to public education and policy; not candidate-election spending."
  },
  {
    date: "2026-06-10",
    amountB: 0.2,
    label: "Anthropic Economic Futures Research Fund",
    scope: ["main"],
    evidenceIds: ["anthropic-economic-fund"],
    qualification: "External research on AI's economic effects; a commitment rather than reported completed grants."
  },
  {
    date: "2026-08-13",
    amountB: 0.1,
    label: "OpenAI Foundation: Common Health Coalition",
    scope: ["main"],
    evidenceIds: ["openai-common-health-100m"],
    qualification: "Initially U.S.-focused health delivery; excluded from the GH&D total."
  },
  {
    date: "2026-08-25",
    amountB: 0.005,
    label: "Anthropic: wellbeing-evaluations grant program",
    scope: ["main"],
    evidenceIds: ["anthropic-wellbeing-5m"],
    qualification: "A $5M program combining direct funding, model access, and technical support; awards have not yet been announced."
  },
  {
    date: "2026-09-08",
    amountB: 0.005,
    label: "OpenAI: teen-development research grants",
    scope: ["main"],
    evidenceIds: ["openai-teen-development-5m"],
    qualification: "A Group PBC, rather than Foundation, grant program. Applications closed October 6, 2026; the announcement gives November 13 as the notification deadline. The budget is not a verified award or cash-paid total."
  },
  {
    date: "2026-09-10",
    amountB: 0.06,
    label: "OpenAI Foundation: smallholder-farmer forecasting portfolio",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-smallholder-farmers-60m"],
    qualification: "A three-year $60M commitment for AI-enabled weather and crop-disease forecasting in LMICs, not a cash-paid total."
  },
  {
    date: "2026-09-03",
    amountB: 1,
    label: "OpenAI: Daybreak for Frontline Defenders",
    scope: ["main"],
    evidenceIds: ["openai-daybreak-1b"],
    qualification:
      "A global six-month package of subsidized cyber-model access, training, technical assistance, and partnerships. It is an announced mixed in-kind commitment, not a cash-paid total; the announcement does not identify a Global Health & Development allocation."
  },
  {
    date: "2026-09-15",
    amountB: 0.125,
    label: "OpenAI Foundation: Public Data for Health",
    scope: ["main"],
    evidenceIds: ["openai-public-data-health-125m"],
    qualification:
      "More than $125M in an initial tranche of grants for public life-sciences datasets. This is a grant total, not a reported cash-paid total, and the announcement does not establish a GH&D allocation."
  },
  {
    date: "2026-09-28",
    amountB: 0.01,
    label: "OpenAI and Lenfest: AI Collaborative expansion",
    scope: ["main"],
    evidenceIds: ["openai-lenfest-10m"],
    qualification:
      "A $5M commitment plus up to $5M in software credits and engineering support for U.S. local journalism; the ledger records the stated maximum mixed package, not cash paid."
  },
  {
    date: "2026-10-08",
    amountB: 0.15,
    label: "Anthropic: Genesis Mission science support",
    scope: ["main"],
    evidenceIds: ["anthropic-genesis-150m"],
    qualification:
      "A three-year package of Claude access, API credits, training, onboarding, and technical support for U.S. federal science projects. It is not a cash grant or AIS/EA operating funding."
  },
  {
    date: "2026-12-03",
    amountB: frontierB,
    label: "OpenAI Foundation: Frontier for All",
    scope: ["main"],
    evidenceIds: ["openai-frontier-dec3"],
    qualification: "Program commitment for fellowships, grants and technical support. The GH&D share is unspecified."
  },
  {
    date: "2026-12-16",
    amountB: highBurdenGrantsB,
    label: "OpenAI Foundation: High-Burden Diseases",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-diseases-dec16"],
    qualification: "Research grants for tuberculosis and newborn mortality. GH&D classification follows the research purpose. Payment dates and country shares are unclear."
  },
  {
    date: "2026-12-17",
    amountB: conjecturesLimitB,
    label: "Anthropic: Claude Conjectures",
    scope: ["main"],
    evidenceIds: ["anthropic-conjectures-dec17"],
    qualification: "Maximum grant funding for scientific research. Separate per-project credits are excluded. No specific GH&D or AIS/EA allocation was identified."
  }
];

const mainCommitmentHistory: CommitmentSnapshot[] = [
  { date: "2026-01-20", totalB: 0.05, label: "Horizon 1000" },
  { date: "2026-05-14", totalB: 0.25, label: "Anthropic-Gates partnership" },
  { date: "2026-06-10", totalB: 0.45, label: "Economic Futures Research Fund" },
  { date: "2026-06-11", totalB: 0.6, label: "Claude Corps" },
  { date: "2026-06-15", totalB: 0.65, label: "People-First AI Fund" },
  { date: "2026-07-21", totalB: 0.69, label: "Public First Action" },
  { date: "2026-08-13", totalB: 0.79, label: "Common Health Coalition" },
  { date: "2026-08-25", totalB: 0.795, label: "Wellbeing-evaluations program" },
  { date: "2026-09-03", totalB: 1.795, label: "Daybreak for Frontline Defenders" },
  { date: "2026-09-08", totalB: 1.8, label: "Teen-development research grants" },
  { date: "2026-09-10", totalB: 1.86, label: "Smallholder-farmer forecasting" },
  { date: "2026-09-15", totalB: 1.985, label: "Public Data for Health" },
  { date: "2026-09-28", totalB: 1.995, label: "Lenfest AI Collaborative expansion" },
  { date: "2026-10-08", totalB: 2.145, label: "Genesis Mission science support" },
  { date: "2026-12-03", totalB: 2.145 + frontierB, label: "Frontier for All" },
  { date: "2026-12-16", totalB: (2145 + (frontierB + highBurdenGrantsB) * 1000) / 1000, label: "High-Burden Diseases" },
  { date: "2026-12-17", totalB: (2145 + (frontierB + highBurdenGrantsB + conjecturesLimitB) * 1000) / 1000, label: "Claude Conjectures ceiling" }
];

const globalCommitmentHistory: CommitmentSnapshot[] = [
  { date: "2026-01-20", totalB: 0.05, label: "Horizon 1000" },
  { date: "2026-05-14", totalB: 0.25, label: "Anthropic-Gates partnership" },
  { date: "2026-09-10", totalB: 0.31, label: "Smallholder-farmer forecasting" },
  { date: "2026-12-16", totalB: 0.31 + highBurdenGrantsB, label: "High-Burden Diseases" }
];

export const newsItems: NewsItem[] = [
  {
    date: "2026-12-28",
    title: "Anthropic shares slip after the holiday break",
    summary: `Anthropic’s Class A shares closed at $${sharePrices.dec28} on December 28, down from $${sharePrices.dec24} on December 24. What donors can give depends on when they can sell, what they receive and how much they give away.`,
    scope: ["main", "global-development", "animal-welfare"],
    evidenceIds: ["anthropic-price-dec24"],
    strength: "Reported"
  },
  {
    date: "2026-12-24",
    title: `Anthropic shares rise ahead of remaining lockup releases`,
    summary: `Class A shares closed at $${sharePrices.dec24} on December 24, up from $${sharePrices.dec14} on December 14. Future sale prices, restrictions and share classes still matter for donors.`,
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-price-dec24","anthropic-final-prospectus"],
    strength: "Reported"
  },
  {
    date: "2026-12-23",
    title: `OpenAI Foundation reports over $1B in signed grant agreements`,
    summary: `The Foundation says it exceeded its March goal ahead of schedule. The total spans several causes and may include grants tracked below. Payment dates remain unclear.`,
    scope: ["main", "global-development"],
    evidenceIds: ["openai-year-dec23"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-17",
    title: `Anthropic offers up to $${conjecturesLimitB * 1000}M for Claude Conjectures`,
    summary: `The program funds scientific research. The grant ceiling excludes separate Claude credits for accepted projects. No amount is earmarked for either forecast.`,
    scope: ["main"],
    evidenceIds: ["anthropic-conjectures-dec17"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-16",
    title: `OpenAI Foundation announces $${highBurdenGrantsB * 1000}M in disease research grants`,
    summary: `The initial grants target tuberculosis and newborn mortality. Much of the disease burden falls on lower- and middle-income countries. We count the research by purpose in GH&D. Payment dates remain uncertain.`,
    scope: ["main", "global-development"],
    evidenceIds: ["openai-diseases-dec16"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-16",
    title: `Coefficient Giving revisits cause-prioritization research`,
    summary: `The Effective Giving & Careers team sees more room for cause-prioritization research and is reconsidering how to assess charity evaluators. This existing funder gives no new research budget.`,
    scope: ["main"],
    evidenceIds: ["coefficient-strategy-dec16"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-11",
    title: "Anthropic co-founder announces a share gift to U.S. children’s accounts",
    summary: "Tom Brown announced that he and his wife plan to give personal Anthropic shares to eligible children through Trump Accounts, confirming the plan the Treasury Secretary described in November. The pledge concerns U.S. savings accounts outside the modeled causes. Completed transfers have yet to be verified.",
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-founder-savings-dec11", "anthropic-founder-savings-nov20"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-11",
    title: "Gavi restores malaria vaccine support with GiveWell funding",
    summary: `Gavi’s board confirmed that a GiveWell grant of up to $${giveWellBridge.gaviMalariaGrantLimitM}M, funded by Coefficient Giving, will restore malaria vaccine support in eligible countries. This is an existing-funder grant commitment. Gavi’s announcement does not establish a cash-paid total.`,
    scope: ["main", "global-development"],
    evidenceIds: ["gavi-malaria-dec11", "givewell-dec7"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-10",
    title: "Anthropic and OpenAI back the San Francisco Housing Catalyst Fund",
    summary: "The Housing Accelerator Fund announced a $240M pool for lower-cost construction financing, with $100M commitments from each lab. OpenAI specifies up to $100M in loans. The broader pool includes other funders. This is local housing finance outside the modeled causes and the named commitments ledger.",
    scope: ["main", "global-development"],
    evidenceIds: ["sf-housing-catalyst-dec10", "openai-sf-housing-dec10"],
    strength: "Confirmed"
  },
  {
    date: "2026-12-03",
    title: "OpenAI Foundation launches Frontier for All",
    summary: `The Foundation committed $${frontierB * 1000}M for fellowships, grants and technical support. The program includes health and agriculture, with no stated GH&D share. Our December 14 review missed the program-wide amount.`,
    scope: ["main", "global-development"],
    evidenceIds: ["openai-frontier-dec3"],
    strength: "Confirmed"
  },
  {
    date: "2026-11-30",
    title: `Coefficient Giving and Good Ventures commit another $${additionalGiveWellCommitmentB}B to GiveWell recommendations`,
    summary: `The funders committed $${giveWellBridge.additional2027CoreB}B for GiveWell’s core grantmaking in 2027 and $${giveWellBridge.additional2027To2028MalariaB}B for expanded malaria funding across 2027–2028. GiveWell separately reports more than $${giveWellBridge.reported2026GrantsLowerBoundB}B committed in 2026 from all sources. Both figures are outside the AI-linked forecast. Grants and the commitments that finance them should be counted once.`,
    scope: ["main", "global-development"],
    evidenceIds: ["coefficient-givewell-nov30", "givewell-dec7"],
    strength: "Confirmed"
  },
  {
    date: "2026-11-20",
    title: "Anthropic confirms IPO closing and completed shareholder liquidity",
    summary: offeringSummary + " Listing uncertainty is resolved. The end-2027 grant scenarios retain their realization, allocation, and payout assumptions after review; those rates are not measured by the offering proceeds.",
    scope: ["main", "global-development", "animal-welfare"],
    evidenceIds: ["anthropic-ipo-close-nov20", "anthropic-final-prospectus"],
    strength: "Confirmed"
  },
  {
    date: "2026-11-20",
    title: "Bessent says an Anthropic founder plans a gift to U.S. children’s accounts",
    summary: "On CNBC, U.S. Treasury Secretary Scott Bessent said an Anthropic co-founder planned to contribute to Trump Accounts in the coming weeks. He gave no amount or donor name at the time. See the December 11 announcement above.",
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-founder-savings-nov20"],
    strength: "Reported"
  },
  {
    date: "2026-11-18",
    title: "Altman reaffirms that OpenAI plans to go public",
    summary: "Yahoo Finance reports Altman's renewed plan to take OpenAI public at the DealBook Summit. This follows the company's June confidential draft S-1; the remarks announce no listing date, offering price, or lockup terms. They establish neither a completed IPO nor Foundation liquidity, a new grant commitment, or recipient cash. No forecast uplift is inferred from the statement alone.",
    scope: ["main", "global-development", "animal-welfare"],
    evidenceIds: ["openai-ipo-nov18", "openai-confidential-s1"],
    strength: "Reported"
  },
  {
    date: "2026-11-12",
    title: "GiveWell recommends flexible All Grants Fund support",
    summary: "GiveWell now recommends the All Grants Fund to donors, including for pilots and decision-relevant research. Its previously announced scale-up goals are retained. This is an existing-funder allocation signal, not a new AI-wealth amount, a cash-paid total, or an open application round.",
    scope: ["main", "global-development"],
    evidenceIds: ["givewell-all-grants-nov12"],
    strength: "Confirmed"
  },
  {
    date: anthropicIpo.filed,
    title: "Anthropic launches its IPO roadshow with proposed pricing",
    summary: `Historical proposal: the roadshow offered ${anthropicIpo.offeredShares.toLocaleString("en-US")} shares at $${anthropicIpo.priceLow}–$${anthropicIpo.priceHigh}, implying ${proposedFounderSaleRange} gross founder sale proceeds if completed. Superseded by November 18 final pricing and November 20 closing; see the current news above.`,
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-roadshow-nov10", "anthropic-prospectus-nov10"],
    strength: "Planned"
  },
  {
    date: anthropicIpo.filed,
    title: "Prospectus distinguishes earlier liquidity, fund equity, and matching liabilities",
    summary: `An April tender sold approximately ${historicalTenderApprox} of shares held by employees, service providers, and donor-advised funds; this is historical liquidity, not measured recipient grants. The filing also discloses the initial fund contribution. Its $${anthropicIpo.donationMatchingExpenseB}B matching-program expense includes liability recognition and revaluation, not that amount paid out in cash.`,
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-prospectus-nov10"],
    strength: "Confirmed"
  },
  {
    date: "2026-11-06",
    title: "Reuters reports an initial OpenAI financing tranche",
    summary: "Reuters reports $11B raised at a $1.25T valuation, citing an unnamed source; the broader round remained open. This is reported company financing, not an official Foundation stake valuation or a philanthropic transfer. No model amount is increased from it.",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-financing-nov6-report"],
    strength: "Reported"
  },
  {
    date: "2026-10-26",
    title: "GiveWell aims for at least $2.5B in malaria grants over 2027–32",
    summary:
      "GiveWell also expected more than $1B of non-malaria grantmaking in 2027. These were conditional funding plans at the time. The Global Fund later approved the Malaria Impact Accelerator, and Coefficient Giving and Good Ventures announced additional commitments in November. These developments concern existing-funder capacity.",
    scope: ["main", "global-development"],
    evidenceIds: ["givewell-malaria-scale-2026", "coefficient-givewell-nov30", "givewell-dec7"],
    strength: "Planned"
  },
  ...animalWelfareNews.map((item) => ({ ...item, scope: ["animal-welfare"] as TrackerScope[] })),
  {
    date: "2026-10-26",
    title: "Anthropic publicly files its S-1 for a proposed IPO",
    socialTitle: "Anthropic publicly files its S-1",
    summary:
      "The October 26 announcement confirmed the public filing and intended Nasdaq listing. The November 10 roadshow now supplies a proposed price range and share count, and the prospectus describes lockups. Registration and a roadshow are not a completed IPO or recipient cash.",
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-public-s1"],
    strength: "Confirmed"
  },
  {
    date: "2026-10-18",
    title: "Anthropic proposes a 5% equity stake for a new Public Benefit Fund",
    socialTitle: "Anthropic proposes a 5% equity stake for its Public Benefit Fund",
    summary:
      "The October 18 announcement made the initial stake subject to approval. The subsequent SEC filing discloses the contribution and interim board control. The historical 5% uses June 30 fully diluted shares. External cause allocation and payout timing remain unresolved; fund equity is excluded from the cash and dollar-commitment ledgers.",
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-public-benefit-fund"],
    strength: "Confirmed"
  },
  {
    date: "2026-10-14",
    title: "OpenAI and Rockefeller launch a $50M city-services initiative",
    summary: "Cities Deliver offers grants for AI-enabled public services, with a city-government partner required. The jointly announced amount has no disclosed donor split or specific GH&D total; it is tracked as a mixed-source commitment, outside the new-AI-wealth ledger.",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-cities-deliver-50m"],
    strength: "Confirmed"
  },
  {
    date: "2026-10-08",
    title: "Anthropic commits $150M to U.S. federal science projects",
    socialTitle: "Anthropic's $150M Genesis Mission science commitment",
    summary:
      "The three-year package provides Claude access, API credits, training, onboarding, and technical support. It is a broad public-benefit commitment, not cash paid, AIS/EA operating funding, or a Global Health & Development allocation.",
    scope: ["main"],
    evidenceIds: ["anthropic-genesis-150m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-30",
    title: "GiveWell reports more than $600M directed in 2026",
    socialTitle: "GiveWell reports more than $600M directed in 2026",
    summary:
      "GiveWell says its 2026 grantmaking may approach or exceed $1B. This updates the existing-funder bridge from more than $400M to more than $600M directed; it is not newly liquid AI wealth.",
    scope: ["main", "global-development"],
    evidenceIds: ["givewell-september-600m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-28",
    title: "OpenAI expands the Lenfest AI journalism program with up to $10M",
    socialTitle: "OpenAI expands the Lenfest AI journalism program with up to $10M",
    summary:
      "The package combines a $5M commitment with up to $5M in software credits and engineering support. It is a broad public-benefit commitment, not AIS/EA operating funding or a cash-paid total.",
    scope: ["main"],
    evidenceIds: ["openai-lenfest-10m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-21",
    title: "OpenAI Foundation makes low-resource-language voice AI a program focus",
    socialTitle: "OpenAI Foundation adds low-resource-language voice AI as a program focus",
    summary:
      "The Foundation joined a global coalition and plans to support voice-data and infrastructure work for commercially underserved languages. No amount or grant round was announced, so this is a cause-allocation signal rather than a named commitment.",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-low-resource-voice"],
    strength: "Planned"
  },
  {
    date: "2026-09-18",
    title: "Coefficient launches a $165M Health Aid Transition Fund",
    socialTitle: "Coefficient launches a $165M Health Aid Transition Fund",
    summary:
      "The initiative will support governments facing aid cuts through technical assistance, bridge financing, and some service delivery. It is deployment by existing funders, not newly liquid AI wealth.",
    scope: ["global-development"],
    evidenceIds: ["coefficient-health-aid-transition-165m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-15",
    title: "OpenAI Foundation announces more than $125M in public-health-data grants",
    socialTitle: "OpenAI Foundation announces more than $125M in public-health-data grants",
    summary:
      "The initial tranche funds public life-sciences datasets, benchmarks, and challenges. It is a confirmed broad health and research-infrastructure allocation, not AIS/EA operating funding or a cash-paid total.",
    scope: ["main"],
    evidenceIds: ["openai-public-data-health-125m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-14",
    title: "Gates Foundation plans at least $1B for equitable AI over two years",
    socialTitle: "Gates Foundation's two-year $1B equitable-AI plan",
    summary:
      "The existing-funder plan allocates 40% to education, 40% to health, 10% to agriculture, and 10% to digital foundations in the U.S. and abroad. It may overlap named partnerships already tracked, so it is news and capacity evidence rather than an addition to the AI-new-wealth commitment total.",
    scope: ["main", "global-development"],
    evidenceIds: ["gates-ai-equity-1b"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-10",
    title: "OpenAI Foundation commits $60M to AI forecasting for smallholder farmers",
    socialTitle: "OpenAI Foundation's $60M smallholder-farmer forecasting portfolio",
    summary:
      "The confirmed three-year portfolio spans South and Southeast Asia and East Africa. It is a named commitment, not a cash-paid total; the public announcement does not specify the share disbursed by end-2027.",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-smallholder-farmers-60m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-09",
    title: "Coefficient reports a $160M approved AI-safety grant",
    socialTitle: "Coefficient's $160M approved AI-safety grant",
    summary:
      "Coefficient describes this as its largest AI-safety grant, to a new alignment-research organization. It is existing-funder deployment and capacity evidence, not newly liquid AI wealth or a cash-paid total.",
    scope: ["main"],
    evidenceIds: ["coefficient-ai-biosecurity-2026"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-08",
    title: "OpenAI opens a $5M teen-development research grant call",
    socialTitle: "OpenAI's $5M teen-development research grants",
    summary:
      "OpenAI Group PBC, rather than the Foundation, funds and administers the program. Applications closed October 6; the announcement sets November 13 for selection notifications. The $5M budget is a commitment, not a verified award or cash-paid total.",
    scope: ["main"],
    evidenceIds: ["openai-teen-development-5m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-03",
    title: "OpenAI announces a $1B Daybreak package for frontline cyber defenders",
    socialTitle: "OpenAI's $1B Daybreak cyber-defense package",
    summary:
      "The six-month global package combines subsidized access, training, technical assistance, and partnerships. It is a named mixed in-kind commitment, not cash paid; the announcement gives no specific Global Health & Development allocation.",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-daybreak-1b"],
    strength: "Confirmed"
  },
  {
    date: "2026-08-25",
    title: "Anthropic opens a $5M wellbeing-evaluations grant program",
    socialTitle: "Anthropic opens a $5M wellbeing-evaluations grant program",
    summary:
      "The program combines direct funding with model access and technical support for independent, open-source evaluations. Initial applications closed September 21; full-proposal invitations were due October 5. The announced budget is not a verified award or cash-paid total.",
    scope: ["main"],
    evidenceIds: ["anthropic-wellbeing-5m"],
    strength: "Confirmed"
  },
  {
    date: "2026-08-24",
    title: "Coefficient and GiveWell award $276M for DRC malaria prevention",
    socialTitle: "Coefficient and GiveWell award $276M for DRC malaria prevention",
    summary:
      "The confirmed award draws in part on Coefficient's existing $1B GiveWell allocation. It is evidence of existing-funder deployment capacity, not newly liquid AI wealth or a cash-paid total.",
    scope: ["global-development"],
    evidenceIds: ["coefficient-amf-276m"],
    strength: "Confirmed"
  },
  {
    date: "2026-09-30",
    title: "Reporting points to a November Anthropic IPO, but no public filing yet",
    socialTitle: "Reporting points to a November Anthropic IPO",
    summary:
      "At publication, Axios reported that a prospectus was circulating and a November Nasdaq debut was expected. Anthropic subsequently confirmed its public S-1 on October 26; that filing supersedes this earlier no-public-filing status.",
    scope: ["main", "global-development"],
    evidenceIds: ["anthropic-ipo-current-reporting", "anthropic-s1"],
    strength: "Reported"
  },
  {
    date: "2026-08-13",
    title: "OpenAI Foundation commits $100M to U.S. health delivery",
    socialTitle: "OpenAI Foundation's $100M U.S.-health commitment",
    summary:
      "This is a material health allocation, but the initial program is U.S.-focused and is not counted as GH&D funding.",
    scope: ["main", "global-development"],
    evidenceIds: ["openai-common-health-100m"],
    strength: "Confirmed"
  },
  {
    date: "2026-08-21",
    title: "Coefficient sets a $10–30M transformative-AI/global-health RFP",
    socialTitle: "Coefficient's $10–30M AI/global-health RFP",
    summary:
      "I treat this as a cause-allocation and field-capacity signal from an existing funder, not a completed grant or newly liquid AI wealth.",
    scope: ["main", "global-development"],
    evidenceIds: ["coefficient-ghw-ai-rfp"],
    strength: "Planned"
  }
];

export const trackerData = {
  generatedAt: scenarioReviewDate,
  existingFunderBridge: giveWellBridge,
  methodology:
    "Each dated point is a reviewed re-estimate from the correlated model, not an automatic rerun. At least every 14 days, the review should reconsider current evidence, elapsed time, and relevant non-events such as no filing, liquidity, or disbursement. The shaded P10–P90 range is an 80% model interval, not an empirical confidence interval. Commitment totals may mix cash, credits, technical support, cofunding, and multi-year plans.",
  forecastReview: {
    cadenceDays: 14,
    maximumPostingAgeDays: 21,
    rule:
      "Reassess both routes at least every 14 days. Append a dated point even when the numerical forecast is unchanged, and record why. For fixed end-2027 targets, explicitly consider elapsed time and the absence of expected events."
  },
  routes: {
    main: {
      label: "AIS/EA and broad AI-linked philanthropy",
      url: "https://uj-ai-wealth-philanthropy-steelman.netlify.app/#tracker",
      forecastTarget: "Modeled AIS/EA disbursement by end-2027",
      forecastHistory: [
        {
          date: "2026-08-10",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Retrospective baseline",
          inputsChanged: true,
          note: "Retrospective baseline using the current simulation method and the August 10 defaults."
        },
        {
          date: "2026-08-21",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "The August 21 evidence review retained the AIS/EA inputs. This flat segment records that judgment; it is not an automatic refresh. Future reviews must explicitly consider elapsed time and relevant non-events."
        },
        {
          date: "2026-08-24",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh August 24 re-estimation retained the inputs. Only three days had elapsed; Anthropic had not publicly filed or released liquidity or lockup terms, and no new Foundation transfer or cash disbursement was identified. Additional press coverage still rests on unnamed sources."
        },
        {
          date: "2026-09-11",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the AIS/EA inputs. The OpenAI Group $5M research call and Coefficient's $160M existing-funder grant improve the tracker, but do not establish Anthropic liquidity, a Foundation transfer, or a changed end-2027 conversion path. No public IPO filing, lockup terms, or cash-paid total was found."
        },
        {
          date: "2026-09-21",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the AIS/EA inputs. OpenAI's $1B Daybreak package is a six-month mixed in-kind cyber-defense commitment, so it raises the named-commitment ledger without establishing additional end-2027 AIS/EA cash deployment. No public Anthropic IPO filing, liquidity or lockup terms, OpenAI Foundation transfer, or cash-paid total was found; ten further days alone do not justify mechanical decay."
        },
        {
          date: "2026-10-01",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the AIS/EA inputs. New public-health-data and journalism commitments expand the broad public-benefit ledger, while GiveWell's higher 2026 total shows faster existing-funder deployment. None establishes Anthropic liquidity, lockup terms, a new OpenAI Foundation transfer, or additional AIS/EA cash conversion. Ten elapsed days and the absence of those events do not support arbitrary mechanical decay."
        },
        {
          date: "2026-10-11",
          medianB: 0.8302332866972336,
          low80B: 0.1617220518623742,
          high80B: 2.975508804396831,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the AIS/EA inputs. Anthropic's $150M Genesis Mission package expands the broad public-benefit ledger but consists of access, credits, training, and support rather than AIS/EA cash. Current reporting and market pricing still support the prior 2026 IPO range. Ten elapsed days, no public filing or lockup terms, and no new Foundation transfer or comparable cash-paid total do not justify a mechanical change to the end-2027 forecast."
        },
        {
          date: "2026-10-21",
          medianB: 0.9409303448726277,
          low80B: 0.20696872308502828,
          high80B: 3.1254516866495545,
          reviewStatus: "Reviewed; forecast adjusted",
          inputsChanged: true,
          note:
            "Anthropic's proposed 5% Public Benefit Fund adds a distinct company-equity pathway, separate from founder and employee pledges. The model applies conservative approval, realization, AIS/EA-allocation, and by-end-2027 deployment gates because the fund's governance and distribution schedule remain unspecified. This raises the median and lower bound modestly. The reported IPO remains plausible, but the year-end market price fell to 78% and there is still no public filing or lockup disclosure."
        },
        {
          date: "2026-10-29",
          medianB: 0.7572158126684055,
          low80B: 0.045075849538053596,
          high80B: 3.813483445413862,
          reviewStatus: "Reviewed; model implementation corrected",
          inputsChanged: true,
          supersededSameDayReview: { medianB: 0.9409303448726277, low80B: 0.20696872308502828, high80B: 3.1254516866495545, note: "Earlier October 29 S-1 evidence review, published before this simulation correction. Retained here for audit history." },
          note:
            "The October 26 public S-1 strengthens the IPO case, but it does not establish insider liquidity or philanthropic payout timing. Central inputs are retained after considering the fixed end-2027 deadline. This numerical revision corrects simulation behavior: fund approval is binary, collapse also reduces employee equity, exact zero/100% inputs stay fixed, and correlation controls preserve marginal variance. Headline threshold probabilities now come from this same distribution. Earlier dated values are frozen."
        },
        {
          date: "2026-11-13",
          medianB: 0.7708940085019558,
          low80B: 0.04566632595991477,
          high80B: 3.8139549692432415,
          reviewStatus: "Reviewed; initial fund issuance corrected",
          inputsChanged: true,
          note: "Fresh re-estimation resolves the initial fund-issuance gate from 90% to 100% because the filing discloses the contribution; this corrects evidence missed in the October review. Other inputs are retained after reconsidering the end-2027 deadline: longer founder lockups coexist with proposed IPO founder sales and employee early releases. Historical tender liquidity and matching share issuances establish availability, not cause-specific recipient cash. Fifteen elapsed days and no verified external fund payout or cause allocation do not calibrate a mechanical timing cut. The small model increase reflects only the resolved gate. Historical points remain frozen."
        },
        {
          date: "2026-11-20",
          medianB: 0.7708940085019558,
          low80B: 0.04566632595991477,
          high80B: 3.8139549692432415,
          reviewStatus: "Reviewed; IPO completed, grant inputs retained",
          inputsChanged: false,
          note: "Fresh re-estimation considers Anthropic's completed IPO, first trading November 19, and November 20 closing, plus Altman's renewed OpenAI IPO plan. Anthropic's listing milestone is resolved separately; the grant simulation has no explicit IPO-event probability to switch off. The 60% realization centers include future sale value, taxes, and liquidity rather than only listing odds. The historical $965B valuation proxy and equity percentages remain unreconciled with the post-IPO cap table. Completed shareholder sales strengthen availability, but do not measure cause allocation, donor payout rates, or external fund grants. Seven fewer days to end-2027 and no newly verified scoped recipient cash or payout schedule do not justify mechanical decay or a precise upward adjustment. Numerical inputs and outputs are retained as conditional scenarios, not as evidence that the IPO has no effect on giving."
        },
        {
          date: "2026-12-14",
          medianB: 0.7708940085019558,
          low80B: 0.04566632595991477,
          high80B: 3.8139549692432415,
          reviewStatus: "Reviewed; grant inputs retained",
          inputsChanged: false,
          note: "Re-estimated after 24 days, with 382 days to end-2027. Brown’s pledge is evidence that a founder can make a sizeable in-kind commitment after listing. The U.S. accounts do not establish AIS/EA giving or how other founders will allocate their equity. No new comparable AIS/EA cash receipt, external Public Benefit Fund payout schedule, or broad lockup change was verified. Post-IPO market values still need to be reconciled with the model’s historical equity bases. The shorter remaining window matters if grants take longer to arrange, but this review found too little evidence to assign a numerical shift in payout timing."
        },
        {
          date: reviewDate,
          medianB: mainSimulation.p50,
          low80B: mainSimulation.p10,
          high80B: mainSimulation.p90,
          reviewStatus: "Reviewed, grant inputs retained",
          inputsChanged: false,
          note: `Re-estimated after ${elapsedDays} days, with ${remainingDays} days to end-2027. Anthropic’s higher share price raises potential proceeds. The model uses a historical ownership and valuation basis. Sale prices at future lockup releases remain uncertain. We found no broad lockup change, external fund payout schedule or new AIS/EA cash receipt. The new research grants concern other causes. The shorter window leaves less time for grants, with too little evidence for a specific timing cut.`
        }
      ] satisfies ForecastSnapshot[],
      commitmentHistory: mainCommitmentHistory,
      namedCommitmentTotalB: mainCommitmentHistory.at(-1)!.totalB,
      existingFunderCommittedB: giveWellBridge.reported2026GrantsLowerBoundB,
      existingFunderPromisedB: giveWellBridge.coefficient2026AllocationB,
      commitmentNote:
        "The broad AI-linked total includes program ceilings and mixed in-kind packages. It excludes the Foundation’s overlapping annual aggregate, fund equity, tender proceeds and matching expenses. GiveWell and Gates bridge commitments are separate. Cash received remains uncertain."
    },
    globalDevelopment: {
      label: "Global Health & Development",
      url: "https://uj-ai-wealth-philanthropy-steelman.netlify.app/global-development/#tracker",
      forecastTarget: "Modeled AI-linked GH&D disbursement by end-2027",
      forecastHistory: [
        {
          date: "2026-08-10",
          medianB: 0.5376286600383207,
          low80B: 0.1502100050899894,
          high80B: 2.7768379289676357,
          reviewStatus: "Retrospective baseline",
          inputsChanged: true,
          note: "Retrospective baseline using the current simulation method and the August 10 $950M residual OpenAI plan."
        },
        {
          date: "2026-08-21",
          medianB: 0.5447036735556445,
          low80B: 0.16172284897426498,
          high80B: 2.7822699185130935,
          reviewStatus: "Reviewed; forecast adjusted",
          inputsChanged: true,
          note:
            "The median fell slightly after excluding the separate $100M U.S.-health commitment from the residual OpenAI plan."
        },
        {
          date: "2026-08-24",
          medianB: 0.5447036735556445,
          low80B: 0.16172284897426498,
          high80B: 2.7822699185130935,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh August 24 re-estimation retained the inputs. The three-day interval and no observed filing, liquidity, lockup terms, Foundation transfer, cash disbursement, or new GH&D award did not defensibly change the end-2027 forecast."
        },
        {
          date: "2026-09-11",
          medianB: 0.5447036735556445,
          low80B: 0.16172284897426498,
          high80B: 2.7822699185130935,
          reviewStatus: "Reviewed; forecast adjusted",
          inputsChanged: true,
          note:
            "A fresh re-estimation adds the confirmed $60M OpenAI Foundation smallholder-farmer portfolio to named GH&D programs. It is a three-year commitment rather than a cash-paid total, so the existing 60% cash-equivalent and 40% by-end-2027 assumptions are retained. The review found no public Anthropic IPO filing, liquidity or lockup terms, Foundation transfer, or new cash-paid total."
        },
        {
          date: "2026-09-21",
          medianB: 0.5447036735556445,
          low80B: 0.16172284897426498,
          high80B: 2.7822699185130935,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the GH&D inputs. OpenAI's $1B Daybreak package is global but gives no specific GH&D allocation and consists of subsidized access, support, and partnerships rather than a cash-paid total, so it is news but excluded from the GH&D model. No public Anthropic IPO filing, liquidity or lockup terms, Foundation transfer, cash-paid total, or new scoped GH&D award was found; elapsed time alone does not support a mechanical change."
        },
        {
          date: "2026-10-01",
          medianB: 0.5447036735556445,
          low80B: 0.16172284897426498,
          high80B: 2.7822699185130935,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the GH&D inputs. GiveWell's more than $600M directed and Coefficient's Health Aid Transition Fund strengthen evidence of existing-funder deployment capacity; OpenAI's low-resource-language plan has no announced amount. These do not establish new AI-linked GH&D cash, Anthropic liquidity, lockup terms, or a Foundation transfer, so the end-2027 model remains unchanged."
        },
        {
          date: "2026-10-11",
          medianB: 0.5447036735556445,
          low80B: 0.16172284897426498,
          high80B: 2.7822699185130935,
          reviewStatus: "Reviewed; no numerical change",
          inputsChanged: false,
          note:
            "A fresh re-estimation retained the GH&D inputs. Anthropic's Genesis Mission package is restricted to U.S. federal science projects and adds no scoped GH&D amount. Current reporting and market pricing still support the prior 2026 IPO range, but there is no public filing, lockup terms, Foundation transfer, new AI-linked GH&D award, or comparable cash-paid total. Ten elapsed days do not otherwise justify mechanical decay."
        },
        {
          date: "2026-10-21",
          medianB: 0.668973503069852,
          low80B: 0.16408247719324257,
          high80B: 3.3334020056461076,
          reviewStatus: "Reviewed; forecast adjusted",
          inputsChanged: true,
          note:
            "Anthropic's proposed 5% Public Benefit Fund creates a new broad public-benefit pathway. The GH&D model assigns only a conservative 10% cause share and 5% by-end-2027 deployment, with separate approval and realization gates, because Anthropic has announced neither a GH&D allocation nor a distribution schedule. Gates' separate $1B equitable-AI plan strengthens existing-funder capacity evidence but may overlap tracked partnerships and is not newly liquid AI wealth."
        },
        {
          date: "2026-10-29",
          medianB: 0.5582512660482959,
          low80B: 0.10905250040646697,
          high80B: 3.4344646342407286,
          reviewStatus: "Reviewed; model and overlap assumptions corrected",
          inputsChanged: true,
          supersededSameDayReview: { medianB: 0.668973503069852, low80B: 0.16408247719324257, high80B: 3.3334020056461076, note: "Earlier October 29 S-1 evidence review, published before the model and overlap corrections. Retained here for audit history." },
          note:
            "The public S-1 improves the liquidity evidence without settling lockup, cause allocation, or payout timing by end-2027. The revised model uses binary fund approval, links employee equity to collapse risk, and preserves exact zero/100% inputs. It adds a subjective 70% GH&D share for mixed-scope named programs and corrects the illustrative residual OpenAI envelope from $850M to $790M after the $60M farmer portfolio. This residual is a scenario, not a reconciled unspent budget. Earlier dated values are frozen."
        },
        {
          date: "2026-11-13",
          medianB: 0.5669343685811046,
          low80B: 0.11039133796262776,
          high80B: 3.5198752941114666,
          reviewStatus: "Reviewed; initial fund issuance corrected",
          inputsChanged: true,
          note: "Fresh re-estimation resolves the initial fund-issuance gate from 90% to 100%, correcting a missed SEC disclosure. Other GH&D inputs remain unchanged: the roadshow, differentiated lockups, founder selling tranche, earlier tender, and matching share issuances do not identify GH&D allocations or recipient cash. GiveWell's flexibility recommendation is existing-funder context. Fifteen fewer days to end-2027 and no verified external fund payout schedule warrant continued timing uncertainty, not arbitrary decay. The small model increase reflects only the resolved gate; the residual OpenAI envelope remains an illustrative overlap-avoidance scenario."
        },
        {
          date: "2026-11-20",
          medianB: 0.5669343685811046,
          low80B: 0.11039133796262776,
          high80B: 3.5198752941114666,
          reviewStatus: "Reviewed; IPO completed, grant inputs retained",
          inputsChanged: false,
          note: "Fresh re-estimation considers Anthropic's completed IPO and actual shareholder liquidity, differentiated remaining-share lockups, and OpenAI's renewed plan to go public without announced offering terms. No new GH&D allocation, external fund payout schedule, or comparable recipient-cash observation was verified from these sources. Listing uncertainty is resolved; the model's broad realization factors also cover future value and taxes, so they are not set to 100%. Seven elapsed days to the fixed end-2027 deadline do not calibrate a timing cut. The historical valuation/equity basis and illustrative residual OpenAI envelope are retained with their limitations. Flat outputs represent a reviewed conditional scenario, not a calibrated estimate of zero IPO effect."
        },
        {
          date: "2026-12-14",
          medianB: 0.5669343685811046,
          low80B: 0.11039133796262776,
          high80B: 3.5198752941114666,
          reviewStatus: "Reviewed; grant inputs retained",
          inputsChanged: false,
          note: "Re-estimated after 24 days, with 382 days to end-2027. GiveWell’s expanded malaria funding and the Gavi grant show more existing-funder capacity. Frontier for All adds a route for nonprofit technical support without a published GH&D cash budget. The founder share pledge is for U.S. accounts. No public OpenAI offering terms, new Foundation equity transfer, or comparable AI-linked GH&D cash receipt was verified. A later liquidity event would leave less time for grants, but the reporting and elapsed time supply no defensible numerical revision to the existing payout assumptions."
        },
        {
          date: reviewDate,
          medianB: globalSimulation.p50,
          low80B: globalSimulation.p10,
          high80B: globalSimulation.p90,
          reviewStatus: "Reviewed, added disease grants",
          inputsChanged: true,
          note: `Re-estimated after ${elapsedDays} days, with ${remainingDays} days to end-2027. The new disease grants identify a GH&D purpose for part of the OpenAI plan. We move the award from the illustrative residual to a separate grant line and use the existing named-program timing assumption. That raises the median. Signed agreements strengthen the case for deployment, but we found no payment schedule, public OpenAI offering terms, new Foundation equity transfer or broad Anthropic lockup change. The shorter window warrants caution about payment dates. We retained the timing assumptions given the limited evidence.`
        }
      ] satisfies ForecastSnapshot[],
      commitmentHistory: globalCommitmentHistory,
      namedCommitmentTotalB: globalCommitmentHistory.at(-1)!.totalB,
      existingFunderCommittedB: giveWellBridge.reported2026GrantsLowerBoundB,
      existingFunderPromisedB: giveWellBridge.coefficient2026AllocationB,
      plannedRfpLowB: 0.01,
      plannedRfpHighB: 0.03,
      commitmentNote:
        "The GH&D ledger covers Horizon 1000, the Anthropic-Gates partnership, smallholder forecasting and High-Burden Diseases. It includes mixed support and research grants. Cash receipts remain uncertain. The Public Benefit Fund has no stated GH&D amount. GiveWell and Gates bridge commitments are separate."
    },
    animalWelfare: {
      label: "Animal Welfare",
      url: "https://uj-ai-wealth-philanthropy-steelman.netlify.app/animal-welfare/#tracker",
      forecastTarget: animalWelfareForecastTarget,
      estimateKind: "illustrative-scenario",
      adoptedForecast: false,
      interpretationNote: "Scenario-only: no central forecast is adopted. Numerical history retains the higher-allocation reference, not an endorsed best estimate. Compare both published scenarios; their P10–P90 intervals are conditional model outputs, not validated forecast coverage.",
      scenarios: animalWelfarePublishedScenarios,
      forecastHistory: [animalWelfareCurrentSnapshot, {
        date: scenarioReviewDate,
        medianB: animalWelfareCurrentSnapshot.medianB,
        low80B: animalWelfareCurrentSnapshot.low80B,
        high80B: animalWelfareCurrentSnapshot.high80B,
        estimateKind: "illustrative-scenario",
        adoptedForecast: false,
        reviewStatus: "Reviewed both scenarios, retained the higher allocation as a reference only",
        inputsChanged: false,
        note: `Anthropic shareholders have sold shares, and the OpenAI Foundation has signed grant agreements. Neither disclosure tells us how much animal charities will receive. With ${(Date.parse("2027-12-31") - Date.parse(scenarioReviewDate)) / dayMs} days left until the deadline, a delay in making grants leaves less time for payments. We found no payment schedule for animal charities that would justify changing either scenario’s payout assumptions. Both keep the October valuation for comparison.`
      }] satisfies ForecastSnapshot[],
      commitmentHistory: [{ date: "2026-10-29", totalB: 0, label: "No named animal-welfare allocation identified in reviewed sources" }],
      namedCommitmentTotalB: 0,
      existingFunderCommittedB: 0,
      existingFunderPromisedB: 0,
      commitmentNote: "No itemized named animal-welfare amount from these modeled pathways was identified. Bollard reports earlier AI-donor gifts in aggregate, covering a broader donor pool; those are neither new commitments nor post-October-29 cash. Zero records an empty identified ledger, not no giving. Existing funders and their room for funding remain context."
    }
  },
  commitments: commitmentLedger,
  news: [...newsItems].sort((a, b) => b.date.localeCompare(a.date))
};

export type TrackerData = typeof trackerData;
