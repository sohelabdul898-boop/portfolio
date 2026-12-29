// src/components/ui/Chip.jsx

export default function Chip({ children, className = "" }) {
  return (
    <span
      className={`inline-block rounded-full border border-[#A855F7] bg-[#14122A] px-4 py-1 text-sm font-bold text-[#F0F0FA] ${className}`}
    >
      {children}
    </span>
  );
}