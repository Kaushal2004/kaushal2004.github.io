import { useRef } from 'react';
import useMagnetic from '../../hooks/useMagnetic.js';
import './MagButton.css';

const VARIANT = { primary: 'p', outline: 'o' };

export default function MagButton({ href, variant = 'primary', children, ...rest }) {
  const ref = useRef(null);
  useMagnetic(ref);
  const className = `mag ${VARIANT[variant] || variant}`;
  const label = <span>{children}</span>;
  return href ? (
    <a ref={ref} className={className} href={href} {...rest}>
      {label}
    </a>
  ) : (
    <button ref={ref} type="button" className={className} {...rest}>
      {label}
    </button>
  );
}
