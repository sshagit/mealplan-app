import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiCalendar, FiTrendingUp, FiHeart, FiClock } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { colors, spacing } from '../styles/theme';
import { 
  Title, 
  Subtitle, 
  Text, 
  Button, 
  Grid, 
  Card, 
  Badge 
} from '../styles/components';

const DashboardWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const WelcomeSection = styled.section`
  margin-bottom: ${spacing['2xl']};
`;

const WelcomeCard = styled(Card)`
  background: ${colors.gradients.primary};
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '🍛';
    position: absolute;
    top: -20px;
    right: -20px;
    font-size: 6rem;
    opacity: 0.1;
  }
`;

const StatsGrid = styled(Grid)`
  margin-bottom: ${spacing['2xl']};
`;

const StatCard = styled(Card)`
  text-align: center;
  padding: ${spacing.xl};
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${spacing.md};
  background: ${props => props.bgColor || colors.primary.main}20;
  color: ${props => props.color || colors.primary.main};
  font-size: 1.5rem;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${colors.neutral.darkGray};
  margin-bottom: ${spacing.xs};
`;

const StatLabel = styled.div`
  color: ${colors.neutral.gray};
  font-size: 0.9rem;
`;

const QuickActionsSection = styled.section`
  margin-bottom: ${spacing['2xl']};
`;

const ActionCard = styled(Card)`
  padding: ${spacing.xl};
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(255, 107, 53, 0.15);
  }
`;

const ActionIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: ${spacing.md};
`;

const RecentMealsSection = styled.section`
  margin-bottom: ${spacing['2xl']};
`;

const MealCard = styled(Card)`
  padding: ${spacing.lg};
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`;

const MealImage = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  background: ${colors.gradients.warm};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
`;

const MealInfo = styled.div`
  flex: 1;
`;

const MealName = styled.div`
  font-weight: 600;
  color: ${colors.neutral.darkGray};
  margin-bottom: ${spacing.xs};
`;

const MealMeta = styled.div`
  font-size: 0.9rem;
  color: ${colors.neutral.gray};
  display: flex;
  gap: ${spacing.md};
  align-items: center;
`;

const Dashboard = () => {
  const { user } = useAuth();

  // Mock data - in real app, this would come from API
  const stats = [
    {
      icon: FiCalendar,
      value: '7',
      label: 'Days Planned',
      color: colors.primary.main,
      bgColor: colors.primary.main
    },
    {
      icon: FiHeart,
      value: '42',
      label: 'Recipes Tried',
      color: colors.status.error,
      bgColor: colors.status.error
    },
    {
      icon: FiTrendingUp,
      value: '89%',
      label: 'Nutrition Goal',
      color: colors.secondary.main,
      bgColor: colors.secondary.main
    },
    {
      icon: FiClock,
      value: '15min',
      label: 'Avg Prep Time',
      color: colors.accent.tamarind,
      bgColor: colors.accent.tamarind
    }
  ];

  const quickActions = [
    {
      title: 'Generate Today\'s Plan',
      description: 'Get AI-powered meal suggestions for today',
      icon: '🤖',
      action: () => console.log('Generate meal plan')
    },
    {
      title: 'Browse Recipes',
      description: 'Explore our collection of authentic recipes',
      icon: '📖',
      action: () => console.log('Browse recipes')
    },
    {
      title: 'Update Preferences',
      description: 'Modify your cuisine and dietary preferences',
      icon: '⚙️',
      action: () => console.log('Update preferences')
    },
    {
      title: 'View Analytics',
      description: 'Track your nutrition and meal patterns',
      icon: '📊',
      action: () => console.log('View analytics')
    }
  ];

  const recentMeals = [
    {
      name: 'Masala Dosa',
      type: 'Breakfast',
      cuisine: 'South Indian',
      calories: 350,
      emoji: '🥞'
    },
    {
      name: 'Sambar Rice',
      type: 'Lunch',
      cuisine: 'South Indian',
      calories: 425,
      emoji: '🍛'
    },
    {
      name: 'Idli Vada',
      type: 'Snacks',
      cuisine: 'South Indian',
      calories: 180,
      emoji: '🟤'
    }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <DashboardWrapper>
        {/* Welcome Section */}
        <WelcomeSection>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <WelcomeCard>
              <Title align="center" style={{ color: 'white', marginBottom: spacing.md }}>
                {getGreeting()}, {user?.name}!
              </Title>
              <Text size="lg" style={{ opacity: 0.9 }}>
                Ready to plan some delicious South Indian meals today?
              </Text>
            </WelcomeCard>
          </motion.div>
        </WelcomeSection>

        {/* Stats Section */}
        <StatsGrid columns="1fr" mdColumns="repeat(2, 1fr)" lgColumns="repeat(4, 1fr)">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <StatCard>
                <StatIcon color={stat.color} bgColor={stat.bgColor}>
                  <stat.icon />
                </StatIcon>
                <StatValue>{stat.value}</StatValue>
                <StatLabel>{stat.label}</StatLabel>
              </StatCard>
            </motion.div>
          ))}
        </StatsGrid>

        {/* Quick Actions */}
        <QuickActionsSection>
          <Subtitle>Quick Actions</Subtitle>
          <Grid columns="1fr" mdColumns="repeat(2, 1fr)" lgColumns="repeat(4, 1fr)">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              >
                <ActionCard onClick={action.action}>
                  <ActionIcon>{action.icon}</ActionIcon>
                  <Subtitle style={{ fontSize: '1.1rem', marginBottom: spacing.sm }}>
                    {action.title}
                  </Subtitle>
                  <Text size="sm" color={colors.neutral.gray}>
                    {action.description}
                  </Text>
                </ActionCard>
              </motion.div>
            ))}
          </Grid>
        </QuickActionsSection>

        {/* Recent Meals */}
        <RecentMealsSection>
          <Subtitle>Recent Meals</Subtitle>
          <Grid columns="1fr" gap={spacing.md}>
            {recentMeals.map((meal, index) => (
              <motion.div
                key={index}
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
              >
                <MealCard>
                  <MealImage>{meal.emoji}</MealImage>
                  <MealInfo>
                    <MealName>{meal.name}</MealName>
                    <MealMeta>
                      <Badge variant="success">{meal.type}</Badge>
                      <span>{meal.cuisine}</span>
                      <span>{meal.calories} cal</span>
                    </MealMeta>
                  </MealInfo>
                  <Button variant="outline" size="sm">
                    View Recipe
                  </Button>
                </MealCard>
              </motion.div>
            ))}
          </Grid>
        </RecentMealsSection>
      </DashboardWrapper>
    </motion.div>
  );
};

export default Dashboard;
