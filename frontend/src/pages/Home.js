import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { colors, typography, spacing } from '../styles/theme';
import { Container, Title, Subtitle, Text, Button, Grid, Card } from '../styles/components';

const HeroSection = styled.section`
  background: ${colors.gradients.sunset};
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 600px;
    height: 600px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    z-index: 1;
  }

  &::after {
    content: '🍛';
    position: absolute;
    top: 20%;
    left: 10%;
    font-size: 8rem;
    opacity: 0.1;
    z-index: 1;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  color: white;
  max-width: 600px;
`;

const HeroTitle = styled(Title)`
  color: white;
  font-size: ${typography.fontSize['5xl']};
  margin-bottom: ${spacing.lg};

  @media (min-width: 768px) {
    font-size: ${typography.fontSize['6xl']};
  }
`;

const HeroSubtitle = styled(Text)`
  font-size: ${typography.fontSize.xl};
  margin-bottom: ${spacing['2xl']};
  opacity: 0.9;
`;

const CTAButtons = styled.div`
  display: flex;
  gap: ${spacing.md};
  flex-direction: column;
  
  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const FeatureSection = styled.section`
  padding: ${spacing['4xl']} 0;
  background: white;
`;

const FeatureGrid = styled(Grid)`
  margin-top: ${spacing['2xl']};
`;

const FeatureCard = styled(Card)`
  text-align: center;
  padding: ${spacing['2xl']};
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${spacing.lg};
`;

const BenefitsSection = styled.section`
  padding: ${spacing['4xl']} 0;
  background: ${colors.neutral.cream};
`;

const BenefitsList = styled.div`
  display: grid;
  gap: ${spacing.lg};
  margin-top: ${spacing['2xl']};

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const BenefitItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
`;

const BenefitIcon = styled.div`
  color: ${colors.secondary.main};
  margin-top: ${spacing.xs};
`;

const CTASection = styled.section`
  padding: ${spacing['4xl']} 0;
  background: ${colors.primary.main};
  color: white;
  text-align: center;
`;

const CTATitle = styled(Title)`
  color: white;
  margin-bottom: ${spacing.lg};
`;

const Home = () => {
  const features = [
    {
      icon: '🍛',
      title: 'Authentic South Indian Meals',
      description: 'Discover traditional recipes from Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh with proper nutrition balance.'
    },
    {
      icon: '🥗',
      title: 'Smart Nutrition Planning',
      description: 'AI-powered meal plans following Indian government and WHO nutrition guidelines for optimal health.'
    },
    {
      icon: '📱',
      title: 'Mobile-First Experience',
      description: 'Plan your meals on-the-go with our responsive design that works perfectly on all devices.'
    },
    {
      icon: '🔄',
      title: 'Variety & Rotation',
      description: 'Never get bored with intelligent meal rotation that ensures variety while avoiding recent repeats.'
    }
  ];

  const benefits = [
    'Personalized meal plans based on your cuisine preferences',
    'Nutritionally balanced meals following health guidelines',
    'Extensive database of authentic South Indian recipes',
    'Smart ingredient-based meal suggestions (coming soon)',
    'Weekly and monthly meal planning capabilities',
    'Cultural authenticity with modern convenience'
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <HeroSection>
        <Container>
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <HeroContent>
              <HeroTitle>
                Plan Perfect South Indian Meals
              </HeroTitle>
              <HeroSubtitle>
                Discover authentic recipes, balanced nutrition, and intelligent meal planning 
                tailored for South Indian households.
              </HeroSubtitle>
              <CTAButtons>
                <Button as={Link} to="/register" variant="secondary" size="lg">
                  Get Started Free
                  <FiArrowRight />
                </Button>
                <Button as={Link} to="/login" variant="outline" size="lg">
                  Sign In
                </Button>
              </CTAButtons>
            </HeroContent>
          </motion.div>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <FeatureSection>
        <Container>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Title align="center">Why Choose MealPlan?</Title>
            <Text align="center" size="lg" color={colors.neutral.gray}>
              Experience the perfect blend of tradition and technology
            </Text>
            
            <FeatureGrid columns="1fr" mdColumns="repeat(2, 1fr)" lgColumns="repeat(4, 1fr)">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <FeatureCard>
                    <FeatureIcon>{feature.icon}</FeatureIcon>
                    <Subtitle>{feature.title}</Subtitle>
                    <Text>{feature.description}</Text>
                  </FeatureCard>
                </motion.div>
              ))}
            </FeatureGrid>
          </motion.div>
        </Container>
      </FeatureSection>

      {/* Benefits Section */}
      <BenefitsSection>
        <Container>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Title align="center">What You'll Get</Title>
            <BenefitsList>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <BenefitItem>
                    <BenefitIcon>
                      <FiCheckCircle size={20} />
                    </BenefitIcon>
                    <Text>{benefit}</Text>
                  </BenefitItem>
                </motion.div>
              ))}
            </BenefitsList>
          </motion.div>
        </Container>
      </BenefitsSection>

      {/* CTA Section */}
      <CTASection>
        <Container>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <CTATitle>Ready to Transform Your Meal Planning?</CTATitle>
            <Text size="lg" mb={spacing['2xl']}>
              Join thousands of South Indian families who have simplified their meal planning
            </Text>
            <Button as={Link} to="/register" variant="secondary" size="lg">
              Start Your Journey
              <FiArrowRight />
            </Button>
          </motion.div>
        </Container>
      </CTASection>
    </motion.div>
  );
};

export default Home;
