export default function Logo({ size = "md" }) {
  return (
    <div className={`logo logo-${size}`}>
      <img src="/logo.png" alt="Adfinity AI" className="logo-img" />
    </div>
  );
}
