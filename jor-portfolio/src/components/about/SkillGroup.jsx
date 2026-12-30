import SkillChips from "./SkillChips";

/**
 * One group of skills. A group can hold `subgroups` (Languages → Programming /
 * Natural), and `inProgress: true` marks it as still being learned: same heading style as the
 * rest, but bulleted, bold and underlined in the full text colour, with dashed chips.
 */
export default function SkillGroup({ group }) {
  if (group.inProgress) {
    return (
      <div>
        <h3 className="flex items-center gap-2 font-mono text-xs font-bold text-fg">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-fg" />
          <span className="underline underline-offset-4">{group.group}</span>
        </h3>
        <SkillChips items={group.items} dashed />
      </div>
    );
  }

  return (
    <div>
      <h3 className="font-mono text-xs text-fg/65">{group.group}</h3>
      {group.subgroups ? (
        <div className="mt-3 space-y-3 border-l border-fg/10 pl-4">
          {group.subgroups.map((sub) => (
            <div key={sub.group}>
              <h4 className="font-mono text-[11px] text-fg/55">{sub.group}</h4>
              <SkillChips items={sub.items} />
            </div>
          ))}
        </div>
      ) : (
        <SkillChips items={group.items} />
      )}
    </div>
  );
}
