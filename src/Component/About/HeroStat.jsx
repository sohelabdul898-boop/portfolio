// src/components/About/HeroStat.jsx

export default function HeroStat({ value, label }) {
  return (
    <div>
      <p className="text-4xl font-bold text-[#A855F7] md:text-5xl">{value}</p>
      <p className="mt-2 text-sm text-[#9696AC]">{label}</p>
    </div>
  );
}