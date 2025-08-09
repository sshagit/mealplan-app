import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { colors, spacing, typography } from '../styles/theme';
import { 
  Container, 
  Card, 
  Title, 
  Text, 
  Button, 
  Input, 
  Spinner 
} from '../styles/components';

const LoginWrapper = styled.div`
  min-height: 100vh;
  background: ${colors.gradients.warm};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.lg};
`;

const LoginCard = styled(Card)`
  width: 100%;
  max-width: 400px;
  padding: ${spacing['2xl']};
`;

const LogoSection = styled.div`
  text-align: center;
  margin-bottom: ${spacing['2xl']};
`;

const Logo = styled.h1`
  font-family: ${typography.fontFamily.display};
  font-size: ${typography.fontSize['3xl']};
  color: ${colors.primary.main};
  margin-bottom: ${spacing.sm};
  
  &::after {
    content: '🍛';
    margin-left: ${spacing.sm};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const InputGroup = styled.div`
  position: relative;
`;

const InputIcon = styled.div`
  position: absolute;
  left: ${spacing.md};
  top: 50%;
  transform: translateY(-50%);
  color: ${colors.neutral.gray};
  z-index: 1;
`;

const StyledInput = styled(Input)`
  padding-left: 3rem;
`;

const PasswordInput = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: ${spacing.md};
  background: none;
  border: none;
  color: ${colors.neutral.gray};
  cursor: pointer;
  padding: ${spacing.sm};
  z-index: 1;

  &:hover {
    color: ${colors.primary.main};
  }
`;

const ForgotLink = styled(Link)`
  color: ${colors.primary.main};
  font-size: ${typography.fontSize.sm};
  text-align: right;
  
  &:hover {
    text-decoration: underline;
  }
`;

const RegisterPrompt = styled.div`
  text-align: center;
  margin-top: ${spacing.lg};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.neutral.lightGray};
`;

const RegisterLink = styled(Link)`
  color: ${colors.primary.main};
  font-weight: ${typography.fontWeight.medium};
  
  &:hover {
    text-decoration: underline;
  }
`;

const ErrorMessage = styled.div`
  background: ${colors.status.error}10;
  color: ${colors.status.error};
  padding: ${spacing.md};
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  border: 1px solid ${colors.status.error}20;
`;

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    const result = await login(formData);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Login failed');
    }
    
    setIsLoading(false);
  };

  return (
    <LoginWrapper>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <LoginCard>
            <LogoSection>
              <Logo>MealPlan</Logo>
              <Text color={colors.neutral.gray}>
                Welcome back! Sign in to your account
              </Text>
            </LogoSection>

            <Form onSubmit={handleSubmit}>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ErrorMessage>{error}</ErrorMessage>
                </motion.div>
              )}

              <InputGroup>
                <InputIcon>
                  <FiMail />
                </InputIcon>
                <StyledInput
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </InputGroup>

              <InputGroup>
                <PasswordInput>
                  <InputIcon>
                    <FiLock />
                  </InputIcon>
                  <StyledInput
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </PasswordToggle>
                </PasswordInput>
              </InputGroup>

              <ForgotLink to="/forgot-password">
                Forgot your password?
              </ForgotLink>

              <Button 
                type="submit" 
                variant="primary" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Spinner size="20px" />
                    Signing In...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </Form>

            <RegisterPrompt>
              <Text>
                Don't have an account?{' '}
                <RegisterLink to="/register">Sign up here</RegisterLink>
              </Text>
            </RegisterPrompt>
          </LoginCard>
        </motion.div>
      </Container>
    </LoginWrapper>
  );
};

export default Login;
