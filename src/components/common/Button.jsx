import React from "react";

const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  icon,
  type = "button",
}) => {
  const baseStyles =
    "flex items-center justify-center gap-3 transition-all duration-300 font-semibold rounded-full active:scale-95";

  const variants = {
    primary:
      "bg-[#e11d48] text-white px-8 py-3 shadow-lg hover:bg-[#be123c] hover:shadow-pink-500/20",
    outline:
      "border border-white/30 bg-white/10 backdrop-blur-sm text-white px-8 py-3 hover:bg-white hover:text-black",
    secondary:
      "bg-white text-gray-900 px-8 py-3 border border-gray-200 shadow-sm hover:border-brand-pink hover:text-brand-pink",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span className="tracking-wide text-sm md:text-base">{children}</span>
    </button>
  );
};

export default Button;
