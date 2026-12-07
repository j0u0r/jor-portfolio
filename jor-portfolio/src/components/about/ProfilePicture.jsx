import placeholder from "../../assets/profile-placeholder.svg";
import { PROFILE } from "../../data/profile";

/** Your photo (set it in src/data/profile.js), or a placeholder until then. */
export default function ProfilePicture({ small = false }) {
  const size = small ? "size-20 rounded-2xl" : "aspect-[4/5] w-full max-w-sm rounded-[2rem]";
  return (
    <div className={`relative overflow-hidden border border-fg/15 ${size}`}>
      {!PROFILE.photo && (
        // Theme-coloured glow behind the transparent placeholder silhouette
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 35%, color-mix(in oklab, var(--color-secondary) 45%, transparent) 0%, transparent 70%), radial-gradient(60% 50% at 70% 100%, color-mix(in oklab, var(--color-accent) 35%, transparent) 0%, transparent 70%), color-mix(in oklab, var(--color-ink) 85%, var(--color-fg))",
          }}
        />
      )}
      <img src={PROFILE.photo ?? placeholder} alt={PROFILE.photo ? PROFILE.name : ""} className="relative size-full object-cover" />
      {!PROFILE.photo && !small && (
        <span className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 font-mono text-[11px] text-white/70 backdrop-blur">
          photo coming soon
        </span>
      )}
    </div>
  );
}
