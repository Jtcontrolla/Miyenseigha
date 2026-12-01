import Link from 'next/link';
import Magnetic from './Magnetic';

// Single button primitive. `href` → Link (internal) or <a> (external); otherwise <button>.
export default function Button({ href, variant = 'solid', children, icon: Icon, external, className = '', magnetic = true, ...rest }) {
  const cls = `btn ${variant === 'solid' ? 'btn-solid' : 'btn-line'} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {Icon ? <Icon aria-hidden className="size-4" strokeWidth={1.75} /> : null}
    </>
  );
  let el;
  if (href && (external || /^(https?:|mailto:|tel:)/.test(href))) {
    el = (
      <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" {...rest}>
        {inner}
      </a>
    );
  } else if (href) {
    el = (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  } else {
    el = (
      <button className={cls} {...rest}>
        {inner}
      </button>
    );
  }
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el;
}
