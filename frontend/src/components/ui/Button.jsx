import React from "react";
import { Link } from "react-router-dom";

const Button = ({ children, variant = "primary", as = "button", ...props }) => {
  const base =
    "inline-flex items-center justify-center font-medium rounded-lg px-6 py-3 transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const variants = {
    primary:
      "bg-[#1f3554] text-white hover:brightness-105 active:scale-95 shadow-md focus-visible:outline-[#3f5f9a]",
    subtle:
      "bg-white text-[#1f3554] border border-[#1f3554] hover:bg-[#f0f4fa] active:scale-95 focus-visible:outline-[#1f3554]",
  };
  const className = `${base} ${variants[variant]}`;

  if (as === "link") {
    return (
      <Link className={className} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};

export default Button;
