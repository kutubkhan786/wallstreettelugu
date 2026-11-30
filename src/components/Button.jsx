import { Link } from "react-router-dom";

const styles = {
  primary: "btn-flash rounded-full bg-[#F5C400] font-bold text-ink hover:bg-[#FFE14A]",
  ghost: "rounded-full border border-white/30 text-white hover:border-[#F5C400] hover:text-[#F5C400]",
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
