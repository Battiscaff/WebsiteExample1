import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

type Variant = 'primary' | 'outline' | 'ghost';

interface CommonProps {
  variant?: Variant;
  size?: 'md' | 'sm';
  block?: boolean;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton extends CommonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: undefined;
}

interface ButtonAsLink extends CommonProps {
  to: string;
  onClick?: () => void;
  'aria-label'?: string;
}

function classes({ variant = 'primary', size = 'md', block, className }: CommonProps) {
  return [
    styles.button,
    styles[variant],
    size === 'sm' && styles.small,
    block && styles.block,
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const cls = classes(props);
  const content = <>{props.children}</>;

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} onClick={props.onClick} aria-label={props['aria-label']}>
        {content}
      </Link>
    );
  }

  const { variant, size, block, className, children, to: _to, ...rest } = props as ButtonAsButton;
  void _to;
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}
