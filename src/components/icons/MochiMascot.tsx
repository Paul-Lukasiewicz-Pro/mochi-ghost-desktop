export type MochiMood = "idle" | "recording" | "working";

const BODY =
  "M12 46a28 28 0 0 1 56 0V73Q58.67 61 49.33 73Q40 61 30.67 73Q21.33 61 12 73z";
const INK = "#2a2440";

/** Mochi, drawn like the Android app's bubble; the body colour follows the mood. */
const MochiMascot = ({
  className = "",
  mood = "idle",
}: {
  className?: string;
  mood?: MochiMood;
}) => {
  const color = {
    idle: "#c9bdfb",
    recording: "#ff9e8a",
    working: "#d5d5dc",
  }[mood];

  return (
    <svg
      viewBox="8 14 64 63"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d={BODY}
        fill={color}
        stroke={color}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <g fill="#ff7f9a" fillOpacity="0.55">
        <ellipse cx="23.5" cy="49.5" rx="4.2" ry="2.7" />
        <ellipse cx="56.5" cy="49.5" rx="4.2" ry="2.7" />
      </g>
      {mood === "working" ? (
        <path
          d="M27.5 42q4 4.5 8 0M44.5 42q4 4.5 8 0"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      ) : (
        <g fill={INK}>
          <circle cx="31.5" cy="43" r="3.2" />
          <circle cx="48.5" cy="43" r="3.2" />
        </g>
      )}
      {mood === "recording" && (
        <ellipse cx="40" cy="52" rx="3.2" ry="3.8" fill={INK} />
      )}
      {mood === "idle" && (
        <path
          d="M36.5 49.5q3.5 4 7 0"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export default MochiMascot;
