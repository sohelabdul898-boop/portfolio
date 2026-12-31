// src/components/Skills/SkillChip.jsx

export default function SkillChip({ name, muted = false, onPauseChange }) {
  return (
    <span
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      className={`inline-block cursor-default whitespace-nowrap rounded-full border border-[#A855F7]/70 bg-[#14122A] px-4 py-1.5 text-sm font-bold transition duration-300 hover:scale-110 hover:border-[#EC4899] hover:text-[#F0F0FA] ${
        muted ? "text-[#9696AC]" : "text-[#E4E4F0]"
      }`}
    >
      {name}
    </span>
  );
}