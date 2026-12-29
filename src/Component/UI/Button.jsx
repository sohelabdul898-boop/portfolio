// src/components/ui/Button.jsx

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-3 font-semibold transition duration-300 hover:scale-105 active:scale-95";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-[#F0F0FA] shadow-lg shadow-purple-900/40",
    outline:
      "border border-[#A855F7] bg-transparent text-[#F0F0FA] hover:bg-[#A855F7]/10",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}