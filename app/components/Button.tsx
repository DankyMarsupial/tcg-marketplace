"use client";

import React from 'react';
import Link from 'next/link';

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

const variantClasses: Record<string, string> = {
  primary: 'bg-green-600 text-white hover:bg-green-700',
  secondary: 'bg-gray-100 text-gray-900 border border-gray-200',
  danger: 'bg-red-600 text-white',
};

export default function Button({ children, href, onClick, disabled = false, variant = 'primary', className = '', type = 'button' }: Props) {
  const base = 'px-3 py-2 rounded-md transition transform duration-150';
  const stateClass = disabled ? 'opacity-50 cursor-not-allowed translate-y-0 shadow-none' : 'hover:-translate-y-1 hover:shadow-md cursor-pointer';
  const classes = `${base} ${variantClasses[variant]} ${stateClass} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
