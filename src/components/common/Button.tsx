import React from 'react';
import type { ReactNode } from 'react';
import MuiButton, { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { styled } from '@mui/material/styles';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'clear'
  | 'search'
  | 'export'
  | 'export-selected'
  | 'menu'
  | 'action'
  | 'outline';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant' | 'size'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  type?: 'button' | 'submit' | 'reset';
  component?: React.ElementType;
  to?: string;
  href?: string;
}

const StyledMuiButton = styled(MuiButton, {
  shouldForwardProp: (prop) =>
    prop !== 'customVariant' && prop !== 'customSize',
})<{ customVariant: ButtonVariant; customSize: ButtonSize }>(({
  customVariant,
  customSize,
}) => {
  let bg = '#ffffff';
  let color = '#1a3654';
  let border = '1px solid #d9e4ee';
  let hoverBg = '#ffffff';
  let hoverColor = '#075ec5';
  const hoverBorder = '#b5d5f9';
  let boxShadow = '0 2px 6px rgba(22, 67, 111, 0.04)';
  let hoverBoxShadow = '0 6px 14px rgba(8, 120, 249, 0.12)';
  let minHeight = '38px';
  let padding = '0.45rem 1rem';
  let fontSize = '0.85rem';

  if (customSize === 'sm') {
    minHeight = '34px';
    padding = '0.35rem 0.75rem';
    fontSize = '0.8rem';
  } else if (customSize === 'lg') {
    minHeight = '44px';
    padding = '0.65rem 1.25rem';
    fontSize = '0.95rem';
  }

  if (customVariant === 'primary' || customVariant === 'search') {
    bg = 'linear-gradient(135deg, #0878f9, #075ec5)';
    color = '#ffffff';
    border = '1px solid #0878f9';
    hoverBg = 'linear-gradient(135deg, #0878f9, #075ec5)';
    hoverColor = '#ffffff';
    boxShadow = '0 6px 18px rgba(8, 120, 249, 0.25)';
    hoverBoxShadow = '0 10px 24px rgba(8, 120, 249, 0.35)';
  } else if (customVariant === 'clear') {
    bg = '#f4f8fc';
    color = '#486158';
    border = '1px solid #d9e4ee';
    hoverBg = '#eaf4ff';
    hoverColor = '#075ec5';
  } else if (customVariant === 'export') {
    bg = 'linear-gradient(135deg, #05aeb8, #048b9a)';
    color = '#ffffff';
    border = '1px solid #05aeb8';
    hoverBg = 'linear-gradient(135deg, #05aeb8, #048b9a)';
    hoverColor = '#ffffff';
    boxShadow = '0 4px 14px rgba(5, 174, 184, 0.25)';
    hoverBoxShadow = '0 8px 20px rgba(5, 174, 184, 0.35)';
  } else if (customVariant === 'export-selected') {
    bg = 'linear-gradient(135deg, #0878f9, #065ec4)';
    color = '#ffffff';
    border = '1px solid #0878f9';
    hoverBg = 'linear-gradient(135deg, #0878f9, #065ec4)';
    hoverColor = '#ffffff';
    boxShadow = '0 4px 14px rgba(8, 120, 249, 0.25)';
    hoverBoxShadow = '0 8px 20px rgba(8, 120, 249, 0.35)';
  } else if (customVariant === 'action') {
    bg = '#ffffff';
    border = '1px solid #d0e1f3';
    color = '#244b70';
    fontSize = '0.8rem';
    minHeight = '34px';
  } else if (customVariant === 'menu') {
    bg = '#ffffff';
    border = '1px solid #d9e4ee';
    color = '#274964';
  }

  return {
    background: bg,
    color,
    border,
    boxShadow,
    minHeight,
    padding,
    fontSize,
    fontWeight: 700,
    textTransform: 'none',
    borderRadius: '0.65rem',
    whiteSpace: 'nowrap',
    transition: 'all 180ms ease',
    '&:hover': {
      background: hoverBg,
      color: hoverColor,
      borderColor: hoverBorder,
      boxShadow: hoverBoxShadow,
      transform: 'translateY(-1px)',
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
      transform: 'none',
      boxShadow: 'none',
    },
  };
});

export const Button: React.FC<ButtonProps> = ({
  type = 'button',
  variant = 'secondary',
  size = 'md',
  isLoading = false,
  icon,
  iconPosition = 'left',
  disabled,
  children,
  ...props
}) => {
  return (
    <StyledMuiButton
      type={type}
      customVariant={variant}
      customSize={size}
      disabled={disabled || isLoading}
      startIcon={
        !isLoading && icon && iconPosition === 'left' ? icon : undefined
      }
      endIcon={
        !isLoading && icon && iconPosition === 'right' ? icon : undefined
      }
      {...props}
    >
      {isLoading ? <CircularProgress size={18} color="inherit" /> : children}
    </StyledMuiButton>
  );
};
