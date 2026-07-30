import "./Button.css";

export default function Button({
  children,
  href,
  variant = "solid",
  type = "button",
  onClick,
  className = "",
}) {
  const classes = `btn btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
