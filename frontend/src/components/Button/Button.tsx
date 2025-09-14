import React from 'react';
import styled, { css } from 'styled-components';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const StyledButton = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans.join(', ')};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  
  ${({ size = 'md' }) => {
    switch (size) {
      case 'sm':
        return css`
          padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
          font-size: ${({ theme }) => theme.typography.fontSize.sm};
          min-height: 2rem;
        `;
      case 'lg':
        return css`
          padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.xl}`};
          font-size: ${({ theme }) => theme.typography.fontSize.lg};
          min-height: 3rem;
        `;
      default:
        return css`
          padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.lg}`};
          font-size: ${({ theme }) => theme.typography.fontSize.base};
          min-height: 2.5rem;
        `;
    }
  }}
  
  ${({ variant = 'primary' }) => {
    switch (variant) {
      case 'secondary':
        return css`
          background-color: ${({ theme }) => theme.colors.surface};
          color: ${({ theme }) => theme.colors.text.primary};
          border: 1px solid ${({ theme }) => theme.colors.border.medium};
          
          &:hover:not(:disabled) {
            background-color: ${({ theme }) => theme.colors.surfaceSecondary};
            border-color: ${({ theme }) => theme.colors.border.dark};
          }
        `;
      case 'danger':
        return css`
          background-color: ${({ theme }) => theme.colors.error};
          color: ${({ theme }) => theme.colors.text.inverse};
          
          &:hover:not(:disabled) {
            background-color: #DC2626;
          }
        `;
      case 'ghost':
        return css`
          background-color: transparent;
          color: ${({ theme }) => theme.colors.text.secondary};
          
          &:hover:not(:disabled) {
            background-color: ${({ theme }) => theme.colors.surfaceSecondary};
            color: ${({ theme }) => theme.colors.text.primary};
          }
        `;
      default:
        return css`
          background-color: ${({ theme }) => theme.colors.primary};
          color: ${({ theme }) => theme.colors.text.inverse};
          
          &:hover:not(:disabled) {
            background-color: ${({ theme }) => theme.colors.primaryDark};
          }
        `;
    }
  }}
  
  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}33;
  }
`;

const LoadingSpinner = styled.div`
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export const Button: React.FC<ButtonProps> = ({
  children,
  loading = false,
  disabled = false,
  ...props
}) => {
  return (
    <StyledButton disabled={disabled || loading} {...props}>
      {loading && <LoadingSpinner />}
      {children}
    </StyledButton>
  );
};
