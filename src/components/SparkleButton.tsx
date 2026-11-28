import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

export interface SparkleButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'outline' | 'compact';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
  iconPosition?: 'left' | 'right';
}

function SparkleStar({ className = 'w-3 h-3 text-[#FFE5A3]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
    </svg>
  );
}

export const SparkleButton = React.forwardRef<HTMLButtonElement, SparkleButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      showIcon: _showIcon = true,
      iconPosition: _iconPosition = 'left',
      className = '',
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    // Base styles
    const hasDisplay = /\b(hidden|flex|inline-flex|block|inline-block)\b/.test(className);
    const displayClass = hasDisplay ? '' : 'inline-flex';
    const baseStyle =
      `relative ${displayClass} items-center justify-center font-semibold rounded-full overflow-hidden cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 whitespace-nowrap select-none group`;

    // Size styles
    const sizeStyles = {
      sm: 'px-4 py-1.5 text-xs gap-1.5',
      md: 'px-5 py-2.5 text-sm gap-2',
      lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5',
    }[size];

    // Variant color styles
    const variantStyles = {
      primary:
        'bg-[#0071e3] hover:bg-[#0077ed] text-white shadow-[0_2px_12px_rgba(0,113,227,0.25)] hover:shadow-[0_0_28px_rgba(0,113,227,0.75)] focus-visible:ring-[#0071e3]',
      secondary:
        'bg-[#1d1d1f] hover:bg-[#2c2c2e] text-white shadow-[0_2px_12px_rgba(29,29,31,0.2)] hover:shadow-[0_0_24px_rgba(29,29,31,0.55)] focus-visible:ring-[#1d1d1f]',
      light:
        'bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_0_22px_rgba(0,113,227,0.25)] focus-visible:ring-[#d2d2d7]',
      outline:
        'bg-white hover:bg-[#f5f5f7] border border-[#d2d2d7] text-[#1d1d1f] hover:shadow-[0_0_22px_rgba(0,113,227,0.3)] focus-visible:ring-[#0071e3]',
      compact:
        'bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs px-4 py-2 rounded-full shadow-xs hover:shadow-[0_0_24px_rgba(0,113,227,0.65)] focus-visible:ring-[#0071e3]',
    }[variant];

    // Star color depending on variant
    const starColor1 = variant === 'light' ? 'text-[#C66E23]' : 'text-[#FFE5A3]';
    const starColor2 = variant === 'light' ? 'text-[#AD5D1A]' : 'text-white';
    const starColor3 = variant === 'light' ? 'text-[#475133]' : 'text-[#FFF2C2]';

    return (
      <motion.button
        ref={ref}
        type={type}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.16 }}
        className={`${baseStyle} ${sizeStyles} ${variantStyles} ${className}`}
        {...rest}
      >
        {/* Continuous Glint / Shimmer Sheen Beam */}
        <motion.span
          className="absolute inset-0 -translate-x-full pointer-events-none bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg]"
          animate={{
            translateX: ['-120%', '220%'],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            repeatDelay: 2.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          aria-hidden="true"
        />

        {/* Twinkling Sparkle Star 1 (Top Right) */}
        <motion.span
          className={`absolute -top-1 -right-0.5 pointer-events-none drop-shadow-[0_0_6px_rgba(255,229,163,0.8)] ${starColor1}`}
          animate={{
            scale: [0, 1.25, 0],
            rotate: [0, 45, 90],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 0.9,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        >
          <SparkleStar className="w-3.5 h-3.5" />
        </motion.span>

        {/* Twinkling Sparkle Star 2 (Bottom Left) */}
        <motion.span
          className={`absolute -bottom-1 left-2 pointer-events-none drop-shadow-[0_0_5px_rgba(255,255,255,0.7)] ${starColor2}`}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, -45, -90],
            opacity: [0, 0.9, 0],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 1.3,
            delay: 0.9,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        >
          <SparkleStar className="w-2.5 h-2.5" />
        </motion.span>

        {/* Twinkling Sparkle Star 3 (Top Left / Center) */}
        <motion.span
          className={`absolute top-0.5 left-5 pointer-events-none drop-shadow-[0_0_4px_rgba(255,255,255,0.6)] ${starColor3}`}
          animate={{
            scale: [0, 0.9, 0],
            rotate: [15, 60, 105],
            opacity: [0, 0.85, 0],
          }}
          transition={{
            duration: 1.9,
            repeat: Infinity,
            repeatDelay: 1.6,
            delay: 1.7,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        >
          <SparkleStar className="w-2 h-2" />
        </motion.span>

        {/* Button Content Label */}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  },
);

SparkleButton.displayName = 'SparkleButton';
