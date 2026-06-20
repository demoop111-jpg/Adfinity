export default function Logo({ size = 'md' }) {
  return (
    <div className={`logo logo-${size}`}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#35a2ff" />
            <stop offset="1" stopColor="#1268ff" />
          </linearGradient>
        </defs>
        <circle cx="17" cy="17" r="16" stroke="url(#logoGrad)" strokeWidth="1.4" opacity="0.5" />
        <path d="M17 5 L26 27 L20.5 27 L17 18 L13.5 27 L8 27 Z" fill="url(#logoGrad)" />
        <circle cx="17" cy="9" r="2.4" fill="#fff" />
      </svg>
      <div className="logo-text">
        <span className="logo-name">ADFINITY <span>AI</span></span>
        <span className="logo-tag">AI Ads To Infinity</span>
      </div>
    </div>
  );
}
