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
      <img src="/logo.png" alt="Muscle Markz Fitness Studio" width="427" height="240" className="logo-img" decoding="async" />
      <span className="logo-branch">Velachery</span>
    </a>
  );
}
