import React from 'react';

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = 'primary', size = 'md', className = '', ...props },
    ref
  ) => {
    const baseStyles =
      'font-medium transition-all duration-200 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95';

    const variantStyles = {
      primary:
        'bg-purple-secondary text-white hover:bg-purple-secondary/90 focus:ring-purple-secondary',
      secondary:
        'bg-blue-primary text-white hover:bg-blue-primary/90 focus:ring-blue-primary',
      danger:
        'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
      ghost:
        'text-navy-dark hover:bg-gray-200 focus:ring-gray-300',
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
