import SkillChips from "./SkillChips";

/**
 * One group of skills. A group can hold `subgroups` (Languages → Programming /
 * Natural), and `inProgress: true` gives it the hand-written underlined title.
 */
export default function SkillGroup({ group }) {
  if (group.inProgress) {
    return (
      <div className="pt-1">
        <h3 className="font-hand text-[1.7rem] font-bold leading-none text-accent underline decoration-wavy decoration-2 underline-offset-[6px]">
          {group.group}
        </h3>
        <SkillChips items={group.items} dashed />
      </div>
    );
  }

  return (
    <div>
      <h3 className="font-mono text-xs text-fg/45">{group.group}</h3>
      {group.subgroups ? (
        <div className="mt-3 space-y-3 border-l border-fg/10 pl-4">
          {group.subgroups.map((sub) => (
            <div key={sub.group}>
              <h4 className="font-mono text-[11px] text-fg/35">{sub.group}</h4>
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
