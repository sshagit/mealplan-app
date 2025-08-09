import React from 'react';
import styled from 'styled-components';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FiHome, 
  FiCalendar, 
  FiBook, 
  FiUser, 
  FiLogOut,
  FiMenu,
  FiX 
} from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { colors, spacing, typography } from '../styles/theme';
import { Container, Flex, Button } from '../styles/components';

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${colors.neutral.cream};
`;

const Sidebar = styled.aside`
  width: 280px;
  background: white;
  box-shadow: 2px 0 10px rgba(255, 107, 53, 0.1);
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  transition: transform 0.3s ease;
  z-index: 1000;

  @media (min-width: 768px) {
    position: relative;
    transform: none;
  }
`;

const SidebarHeader = styled.div`
  padding: ${spacing.xl} ${spacing.lg};
  border-bottom: 1px solid ${colors.neutral.lightGray};
`;

const Logo = styled.h1`
  font-family: ${typography.fontFamily.display};
  font-size: ${typography.fontSize['2xl']};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.primary.main};
  margin: 0;
  
  &::after {
    content: '🍛';
    margin-left: ${spacing.sm};
  }
`;

const NavList = styled.ul`
  list-style: none;
  padding: ${spacing.lg} 0;
  margin: 0;
`;

const NavItem = styled.li`
  margin-bottom: ${spacing.xs};
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  color: ${props => props.isActive ? colors.primary.main : colors.neutral.darkGray};
  background: ${props => props.isActive ? `${colors.primary.main}10` : 'transparent'};
  border-right: ${props => props.isActive ? `3px solid ${colors.primary.main}` : '3px solid transparent'};
  font-weight: ${props => props.isActive ? typography.fontWeight.medium : typography.fontWeight.normal};
  transition: all 0.2s ease;

  &:hover {
    background: ${colors.primary.main}10;
    color: ${colors.primary.main};
  }

  svg {
    font-size: ${typography.fontSize.lg};
  }
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 0;
  transition: margin-left 0.3s ease;

  @media (min-width: 768px) {
    margin-left: 280px;
  }
`;

const TopBar = styled.header`
  background: white;
  padding: ${spacing.md} ${spacing.lg};
  box-shadow: 0 1px 3px rgba(255, 107, 53, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const MenuButton = styled.button`
  display: block;
  background: none;
  border: none;
  font-size: ${typography.fontSize.xl};
  color: ${colors.primary.main};
  cursor: pointer;
  padding: ${spacing.sm};

  @media (min-width: 768px) {
    display: none;
  }
`;

const ContentArea = styled.div`
  padding: ${spacing.xl} ${spacing.lg};
  min-height: calc(100vh - 80px);
`;

const UserInfo = styled.div`
  margin-top: auto;
  padding: ${spacing.lg};
  border-top: 1px solid ${colors.neutral.lightGray};
`;

const UserName = styled.div`
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.neutral.darkGray};
  margin-bottom: ${spacing.sm};
`;

const LogoutButton = styled(Button)`
  width: 100%;
  justify-content: flex-start;
  background: none;
  color: ${colors.neutral.darkGray};
  padding: ${spacing.sm} 0;

  &:hover {
    color: ${colors.primary.main};
    background: none;
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: ${props => props.show ? 'block' : 'none'};

  @media (min-width: 768px) {
    display: none;
  }
`;

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/meal-plan', label: 'Meal Plan', icon: FiCalendar },
    { path: '/recipes', label: 'Recipes', icon: FiBook },
    { path: '/profile', label: 'Profile', icon: FiUser },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <LayoutWrapper>
      <Overlay show={sidebarOpen} onClick={closeSidebar} />
      
      <Sidebar isOpen={sidebarOpen}>
        <SidebarHeader>
          <Flex justify="space-between" align="center">
            <Logo>MealPlan</Logo>
            <MenuButton onClick={closeSidebar}>
              <FiX />
            </MenuButton>
          </Flex>
        </SidebarHeader>

        <NavList>
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavItem key={path}>
              <NavLink 
                to={path} 
                isActive={location.pathname === path}
                onClick={closeSidebar}
              >
                <Icon />
                {label}
              </NavLink>
            </NavItem>
          ))}
        </NavList>

        <UserInfo>
          <UserName>Welcome, {user?.name}</UserName>
          <LogoutButton onClick={handleLogout}>
            <FiLogOut />
            Logout
          </LogoutButton>
        </UserInfo>
      </Sidebar>

      <MainContent>
        <TopBar>
          <Flex justify="space-between" align="center">
            <MenuButton onClick={() => setSidebarOpen(true)}>
              <FiMenu />
            </MenuButton>
            
            <Flex align="center" gap={spacing.md}>
              <span>Good day, {user?.name}!</span>
            </Flex>
          </Flex>
        </TopBar>

        <ContentArea>
          <Container>
            {children}
          </Container>
        </ContentArea>
      </MainContent>
    </LayoutWrapper>
  );
};

export default Layout;
