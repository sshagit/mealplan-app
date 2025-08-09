import styled, { createGlobalStyle } from 'styled-components';
import { colors, typography, spacing } from './theme';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${typography.fontFamily.body};
    background-color: ${colors.neutral.cream};
    color: ${colors.neutral.black};
    line-height: ${typography.lineHeight.normal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  html, body, #root {
    height: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
  }

  input, textarea, select {
    font-family: inherit;
    outline: none;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${typography.fontFamily.display};
    font-weight: ${typography.fontWeight.semibold};
    line-height: ${typography.lineHeight.tight};
    color: ${colors.neutral.darkGray};
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${colors.neutral.lightGray};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb {
    background: ${colors.primary.main};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${colors.primary.dark};
  }
`;

// Layout Components
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${spacing.md};

  @media (min-width: 768px) {
    padding: 0 ${spacing.lg};
  }
`;

export const Grid = styled.div`
  display: grid;
  gap: ${props => props.gap || spacing.md};
  grid-template-columns: ${props => props.columns || '1fr'};

  @media (min-width: 768px) {
    grid-template-columns: ${props => props.mdColumns || props.columns || '1fr'};
  }

  @media (min-width: 1024px) {
    grid-template-columns: ${props => props.lgColumns || props.mdColumns || props.columns || '1fr'};
  }
`;

export const Flex = styled.div`
  display: flex;
  flex-direction: ${props => props.direction || 'row'};
  justify-content: ${props => props.justify || 'flex-start'};
  align-items: ${props => props.align || 'stretch'};
  gap: ${props => props.gap || '0'};
  flex-wrap: ${props => props.wrap || 'nowrap'};
`;

// Card Components
export const Card = styled.div`
  background: ${colors.neutral.white};
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(255, 107, 53, 0.1);
  padding: ${props => props.padding || spacing.lg};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(255, 107, 53, 0.15);
  }
`;

export const MealCard = styled(Card)`
  position: relative;
  overflow: hidden;
  cursor: pointer;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => {
      switch(props.mealType) {
        case 'breakfast': return colors.accent.turmeric;
        case 'lunch': return colors.primary.main;
        case 'snacks': return colors.secondary.main;
        case 'dinner': return colors.accent.tamarind;
        default: return colors.primary.main;
      }
    }};
  }
`;

// Typography Components
export const Title = styled.h1`
  font-size: ${typography.fontSize['4xl']};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.primary.main};
  text-align: ${props => props.align || 'left'};
  margin-bottom: ${spacing.lg};

  @media (min-width: 768px) {
    font-size: ${typography.fontSize['5xl']};
  }
`;

export const Subtitle = styled.h2`
  font-size: ${typography.fontSize['2xl']};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutral.darkGray};
  margin-bottom: ${spacing.md};

  @media (min-width: 768px) {
    font-size: ${typography.fontSize['3xl']};
  }
`;

export const Text = styled.p`
  font-size: ${props => props.size === 'sm' ? typography.fontSize.sm : 
    props.size === 'lg' ? typography.fontSize.lg : typography.fontSize.base};
  color: ${props => props.color || colors.neutral.darkGray};
  line-height: ${typography.lineHeight.relaxed};
  margin-bottom: ${props => props.mb || '0'};
`;

// Button Components
export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  padding: ${spacing.md} ${spacing.lg};
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.medium};
  border-radius: 12px;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
  min-height: 48px;

  ${props => {
    switch(props.variant) {
      case 'primary':
        return `
          background: ${colors.gradients.primary};
          color: white;
          &:hover {
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(255, 107, 53, 0.3);
          }
        `;
      case 'secondary':
        return `
          background: ${colors.secondary.main};
          color: white;
          &:hover {
            background: ${colors.secondary.dark};
            transform: translateY(-1px);
          }
        `;
      case 'outline':
        return `
          background: transparent;
          color: ${colors.primary.main};
          border: 2px solid ${colors.primary.main};
          &:hover {
            background: ${colors.primary.main};
            color: white;
          }
        `;
      default:
        return `
          background: ${colors.neutral.lightGray};
          color: ${colors.neutral.darkGray};
          &:hover {
            background: ${colors.neutral.gray};
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }
`;

// Input Components
export const Input = styled.input`
  width: 100%;
  padding: ${spacing.md};
  font-size: ${typography.fontSize.base};
  border: 2px solid ${colors.neutral.lightGray};
  border-radius: 8px;
  background: white;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${colors.primary.main};
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
  }

  &::placeholder {
    color: ${colors.neutral.gray};
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: ${spacing.md};
  font-size: ${typography.fontSize.base};
  border: 2px solid ${colors.neutral.lightGray};
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: ${colors.primary.main};
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
  }
`;

// Badge Component
export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: ${spacing.xs} ${spacing.sm};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.medium};
  border-radius: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  ${props => {
    switch(props.variant) {
      case 'success':
        return `
          background: ${colors.status.success}20;
          color: ${colors.status.success};
        `;
      case 'warning':
        return `
          background: ${colors.status.warning}20;
          color: ${colors.status.warning};
        `;
      case 'error':
        return `
          background: ${colors.status.error}20;
          color: ${colors.status.error};
        `;
      default:
        return `
          background: ${colors.primary.main}20;
          color: ${colors.primary.main};
        `;
    }
  }}
`;

// Loading Spinner
export const Spinner = styled.div`
  width: ${props => props.size || '20px'};
  height: ${props => props.size || '20px'};
  border: 2px solid ${colors.neutral.lightGray};
  border-top: 2px solid ${colors.primary.main};
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// Section divider with cultural motif
export const Divider = styled.div`
  width: 100%;
  height: 2px;
  background: ${colors.gradients.primary};
  margin: ${spacing.xl} 0;
  border-radius: 1px;
  position: relative;

  &::before {
    content: '❋';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: ${colors.neutral.cream};
    color: ${colors.primary.main};
    padding: 0 ${spacing.md};
    font-size: ${typography.fontSize.lg};
  }
`;
