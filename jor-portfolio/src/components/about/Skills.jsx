import SkillGroup from "./SkillGroup";

export default function Skills({ groups }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <SkillGroup key={g.group} group={g} />
      ))}
    </div>
  );
}
