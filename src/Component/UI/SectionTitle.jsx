// src/components/ui/SectionTitle.jsx

export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-16 text-center">
      <h2 className="text-4xl font-bold uppercase tracking-wide text-[#F0F0FA] md:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899]" />
      {subtitle && (
        <p className="mx-auto mt-6 max-w-2xl text-[#9696AC]">{subtitle}</p>
      )}
    </div>
  );
}