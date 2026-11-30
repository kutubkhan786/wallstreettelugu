import { Link } from "react-router-dom";

const styles = {
  primary: "bg-gold text-ink hover:bg-gold-soft",
  ghost: "border border-white/30 text-white hover:border-gold/70",
};

export function Button({
  href,
  to,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const cls = `group inline-flex items-center justify-center gap-2 px-5 py-3.5 text-center text-[12px] font-semibold tracking-[0.16em] uppercase transition duration-300 ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
}
