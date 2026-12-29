// src/components/ui/Card.jsx

export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-[#A855F7] bg-[#14122A] p-6 text-[#F0F0FA] shadow-[0_0_30px_rgba(168,85,247,0.15)] ${className}`}
    >
      {children}
    </div>
  );
}