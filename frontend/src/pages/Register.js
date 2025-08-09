import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { colors, spacing, typography } from '../styles/theme';
import { 
  Container, 
  Card, 
  Title, 
  Text, 
  Button, 
  Input, 
  Select,
  Spinner,
  Grid
} from '../styles/components';

const RegisterWrapper = styled.div`
  min-height: 100vh;
  background: ${colors.gradients.warm};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.lg};
`;

const RegisterCard = styled(Card)`
  width: 100%;
  max-width: 600px;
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

const PreferencesSection = styled.div`
  padding: ${spacing.lg};
  background: ${colors.neutral.cream};
  border-radius: 12px;
  border: 1px solid ${colors.neutral.lightGray};
`;

const SectionTitle = styled.h3`
  font-size: ${typography.fontSize.lg};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.neutral.darkGray};
  margin-bottom: ${spacing.md};
`;

const LoginPrompt = styled.div`
  text-align: center;
  margin-top: ${spacing.lg};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.neutral.lightGray};
`;

const LoginLink = styled(Link)`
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

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    preferences: {
      breakfast: 'south-indian',
      lunch: 'south-indian',
      snacks: 'south-indian',
      dinner: 'south-indian',
      spiceLevel: 'medium'
    },
    nutritionGoals: {
      dailyCalories: 2000,
      protein: 50,
      carbs: 250,
      fat: 65
    }
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const cuisineOptions = [
    { value: 'south-indian', label: 'South Indian' },
    { value: 'north-indian', label: 'North Indian' },
    { value: 'western', label: 'Western' },
    { value: 'continental', label: 'Continental' }
  ];

  const spiceLevelOptions = [
    { value: 'mild', label: 'Mild' },
    { value: 'medium', label: 'Medium' },
    { value: 'spicy', label: 'Spicy' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handlePreferenceChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [name]: value
      }
    }));
  };

  const handleNutritionChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      nutritionGoals: {
        ...prev.nutritionGoals,
        [name]: parseInt(value) || 0
      }
    }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password) {
      return 'Please fill in all required fields';
    }
    
    if (formData.password.length < 6) {
      return 'Password must be at least 6 characters long';
    }
    
    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match';
    }
    
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setIsLoading(false);
      return;
    }

    const { confirmPassword, ...registrationData } = formData;
    const result = await register(registrationData);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Registration failed');
    }
    
    setIsLoading(false);
  };

  return (
    <RegisterWrapper>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <RegisterCard>
            <LogoSection>
              <Logo>MealPlan</Logo>
              <Text color={colors.neutral.gray}>
                Create your account and start planning delicious meals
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

              {/* Basic Information */}
              <Grid columns="1fr" mdColumns="repeat(2, 1fr)" gap={spacing.md}>
                <InputGroup>
                  <InputIcon>
                    <FiUser />
                  </InputIcon>
                  <StyledInput
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                </InputGroup>

                <InputGroup>
                  <InputIcon>
                    <FiMail />
                  </InputIcon>
                  <StyledInput
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                </InputGroup>
              </Grid>

              <Grid columns="1fr" mdColumns="repeat(2, 1fr)" gap={spacing.md}>
                <InputGroup>
                  <PasswordInput>
                    <InputIcon>
                      <FiLock />
                    </InputIcon>
                    <StyledInput
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      placeholder="Password"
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

                <InputGroup>
                  <PasswordInput>
                    <InputIcon>
                      <FiLock />
                    </InputIcon>
                    <StyledInput
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      disabled={isLoading}
                    />
                    <PasswordToggle
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                    </PasswordToggle>
                  </PasswordInput>
                </InputGroup>
              </Grid>

              {/* Meal Preferences */}
              <PreferencesSection>
                <SectionTitle>Meal Preferences</SectionTitle>
                <Grid columns="1fr" mdColumns="repeat(2, 1fr)" gap={spacing.md}>
                  <div>
                    <Text size="sm" mb={spacing.xs}>Breakfast Cuisine</Text>
                    <Select
                      name="breakfast"
                      value={formData.preferences.breakfast}
                      onChange={handlePreferenceChange}
                      disabled={isLoading}
                    >
                      {cuisineOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div>
                    <Text size="sm" mb={spacing.xs}>Lunch Cuisine</Text>
                    <Select
                      name="lunch"
                      value={formData.preferences.lunch}
                      onChange={handlePreferenceChange}
                      disabled={isLoading}
                    >
                      {cuisineOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div>
                    <Text size="sm" mb={spacing.xs}>Dinner Cuisine</Text>
                    <Select
                      name="dinner"
                      value={formData.preferences.dinner}
                      onChange={handlePreferenceChange}
                      disabled={isLoading}
                    >
                      {cuisineOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div>
                    <Text size="sm" mb={spacing.xs}>Spice Level</Text>
                    <Select
                      name="spiceLevel"
                      value={formData.preferences.spiceLevel}
                      onChange={handlePreferenceChange}
                      disabled={isLoading}
                    >
                      {spiceLevelOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                </Grid>
              </PreferencesSection>

              <Button 
                type="submit" 
                variant="primary" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Spinner size="20px" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </Form>

            <LoginPrompt>
              <Text>
                Already have an account?{' '}
                <LoginLink to="/login">Sign in here</LoginLink>
              </Text>
            </LoginPrompt>
          </RegisterCard>
        </motion.div>
      </Container>
    </RegisterWrapper>
  );
};

export default Register;
