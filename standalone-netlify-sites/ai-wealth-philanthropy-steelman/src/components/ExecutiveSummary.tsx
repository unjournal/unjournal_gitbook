import { report } from "../content/report";
import { giveWellBridge } from "../content/tracker";
import { offeringSummary } from "../content/anthropicIpo";
import { CitationTip } from "./CitationTip";
import { ProvenanceTip } from "./ProvenanceTip";

export function ExecutiveSummary() {
  return (
    <article className="summary-panel">
      <p className="kicker">Executive summary</p>
      <h2>
        The model focuses on philanthropic conversion. <ProvenanceTip ids={["ai-draft", "david-model-framing", "evidence-nov-20"]} />
      </h2>
      <p>
        The practical question is how much money reaches particular organizations, for particular purposes, on a useful
        timetable. {offeringSummary} <CitationTip ids={["anthropic-ipo-close-nov20", "anthropic-final-prospectus"]} /> OpenAI's nonprofit Foundation controls a large equity stake and
        expects to invest at least $1 billion over the next year across several broad programs{" "}
        <CitationTip ids={["openai-foundation-structure", "openai-foundation-2026"]} />.
      </p>
      <blockquote>{report.coreSteelman}</blockquote>
      <p>
        Recent announcements strengthen the case that a broad AI-philanthropy wave has begun: Anthropic and the Gates
        Foundation announced a $200 million partnership, and Anthropic's SEC filing discloses the initial share contribution
        to its company-owned Public Benefit Fund. OpenAI and Gates committed $50 million to African
        primary care, while OpenAI's Foundation has announced substantial health, community, and smallholder-farmer
        programs. <CitationTip ids={["anthropic-public-benefit-fund", "anthropic-gates", "openai-horizon-1000", "openai-people-first-2026", "openai-common-health-100m", "openai-smallholder-farmers-60m"]} />.
        They do much less to establish a
        fast, flexible flow to AIS/EA organizations. That narrower conversion remains the model's target. {" "}
        <ProvenanceTip ids={["evidence-nov-20"]} />
      </p>
      <p>
        Coefficient Giving and Good Ventures have committed another ${giveWellBridge.additional2027CoreB + giveWellBridge.additional2027To2028MalariaB} billion
        to GiveWell’s recommendations for 2027–2028. They say they are spending earlier in part to prepare for future donors.
        Those commitments sit outside the AIS/EA cash forecast. <CitationTip ids={["coefficient-givewell-nov30"]} />
      </p>
    </article>
  );
}
