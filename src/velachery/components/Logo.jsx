export default function Logo({ onClick }) {
  return (
    <a
      href="/"
      className="logo"
      aria-label="Muscle Markz Fitness Studio Velachery home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <span className="logo-mark">M</span>
      <span className="logo-text">
        MUSCLE MARKZ<small>FITNESS · VELACHERY</small>
      </span>
    </a>
  );
}
