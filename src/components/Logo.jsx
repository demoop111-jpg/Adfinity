export default function Logo({ size = "md" }) {
  return (
    <div className={`logo logo-${size}`}>
      <img src="/adfinity-logo.png" alt="Adfinity AI" className="logo-img" />
    </div>
  );
}
