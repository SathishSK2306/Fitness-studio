export default function Logo({ onClick, light = false }) {
  return (
    <a
      href="/madipakkam/"
      className={`mp-logo ${light ? "light" : ""}`}
      aria-label="Muscle Markz Fitness Studio Madipakkam home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img src="/logo.png" alt="Muscle Markz Fitness Studio" width="427" height="240" className="mp-logo-img" decoding="async" />
      <span className="mp-logo-branch">Madipakkam</span>
    </a>
  );
}
