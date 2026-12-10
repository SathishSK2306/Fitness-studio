export default function Logo({ onClick, light = false }) {
  return (
    <a
      href={import.meta.env.DEV ? "/madipakkam/" : "/"}
      className={`mp-logo ${light ? "light" : ""}`}
      aria-label="Muscle Markz Fitness Studio Madipakkam home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <span className="mp-logo-mark">M</span>
      <span className="mp-logo-text">
        Muscle Markz<small>Madipakkam</small>
      </span>
    </a>
  );
}
