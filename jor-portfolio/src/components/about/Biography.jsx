import SkillChips from "./SkillChips";
import Timeline from "./Timeline";

/** Introduction paragraphs, then personality pills, then an education timeline. */
export default function Biography({ introduction, personality, education }) {
  return (
    <div className="space-y-8">
      <div className="max-w-prose space-y-4 text-base leading-relaxed text-fg/75 md:text-lg">
        {introduction.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div>
        <h3 className="font-mono text-xs text-fg/45">Personality</h3>
        <SkillChips items={personality} />
      </div>

      <div>
        <h3 className="mb-4 font-mono text-xs text-fg/45">Education</h3>
        <Timeline items={education.map((e) => ({ role: e.qualification, org: e.school, period: e.period, text: e.text }))} />
      </div>
    </div>
  );
}
