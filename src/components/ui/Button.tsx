import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  as?: React.ElementType;
}

export function Button({ variant = "primary", size = "md", className = "", href, as: Component = "button", children, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-heading font-bold uppercase tracking-wider transition-all duration-300 rounded-full";
  
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "bg-gradient-primary text-black hover:-translate-y-1 hover:box-glow shadow-lg",
    secondary: "bg-white/5 border border-white/35 backdrop-blur-md text-white hover:border-brand-primary hover:text-brand-primary hover:-translate-y-1 transition-all shadow-md",
    ghost: "text-brand-primary hover:text-white transition-colors"
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "px-6 py-2 text-xs",
    md: "px-8 py-3.5 text-sm",
    lg: "px-10 py-4.5 text-base"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http");
    const externalProps = isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <Link href={href} className={combinedClassName} {...(props as any)} {...externalProps}>
        {children}
      </Link>
    );
  }

  return (
    <Component 
      className={combinedClassName}
      {...props}
    >
      {children}
    </Component>
  );
}
