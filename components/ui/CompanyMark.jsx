import Image from 'next/image';

// Company logo, or a clean typographic mark when no logo file has been supplied yet.
export default function CompanyMark({ company, size = 56, className = '' }) {
  if (company.logo) {
    return (
      <span className={`relative block shrink-0 overflow-hidden rounded-xl bg-white ${className}`} style={{ width: size, height: size }}>
        <Image src={company.logo.src} alt={company.logo.alt} fill sizes={`${size}px`} className="object-contain p-1" />
      </span>
    );
  }
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-xl font-semibold tracking-[-0.06em] text-white ${className}`}
      style={{ width: size, height: size, background: company.theme.accent, fontSize: size * 0.42 }}
      aria-label={`${company.name} mark`}
      role="img"
    >
      {company.short
        .split(' ')
        .map((w) => w[0])
        .join('')}
    </span>
  );
}
