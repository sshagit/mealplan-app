# Development Workflow Guide

## Project Structure for Version Control

```
16.mealplan/
├── .git/                 # Git repository data
├── .github/              # GitHub workflows and templates
│   └── copilot-instructions.md
├── .gitignore           # Files to ignore in version control
├── .gitmessage          # Commit message template
├── README.md            # Main project documentation
├── GIT_SETUP.md         # Git installation and setup guide
├── WORKFLOW.md          # This file
├── backend/             # Node.js backend
│   ├── .env             # Environment variables (ignored by git)
│   ├── .env.example     # Environment template
│   ├── package.json     # Backend dependencies
│   ├── server.js        # Entry point
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   └── services/        # Business logic
└── frontend/            # React frontend
    ├── package.json     # Frontend dependencies
    ├── public/          # Static assets
    └── src/             # React source code
```

## Branch Strategy

### Main Branches
- `main` - Production-ready code
- `develop` - Integration branch for features

### Feature Branches
- `feature/user-authentication`
- `feature/meal-plan-generator`
- `feature/recipe-browser`
- `fix/login-validation`
- `hotfix/security-patch`

## Development Workflow

### 1. Starting New Feature
```bash
# Switch to develop branch
git checkout develop

# Pull latest changes
git pull origin develop

# Create new feature branch
git checkout -b feature/new-feature-name

# Make your changes
# ... code, code, code ...

# Stage and commit changes
git add .
git commit -m "feat: add new feature description"

# Push feature branch
git push origin feature/new-feature-name
```

### 2. Code Review Process
- Create Pull Request from feature branch to develop
- Add descriptive title and description
- Request review from team members
- Address feedback and make changes
- Merge after approval

### 3. Release Process
```bash
# Switch to main branch
git checkout main

# Merge develop into main
git merge develop

# Tag the release
git tag -a v1.0.0 -m "Release version 1.0.0"

# Push main and tags
git push origin main --tags
```

## Commit Guidelines

### Frequency
- Commit early and often
- Each commit should represent a logical unit of work
- Don't commit broken code to shared branches

### Messages
- Use conventional commit format
- Write clear, descriptive messages
- Include context about why the change was made

### Examples of Good Commits
```bash
feat(auth): implement JWT token refresh mechanism

- Add refresh token endpoint
- Update auth middleware to handle token expiry
- Add automatic token refresh in frontend API client
- Include tests for token refresh flow

Closes #123
```

```bash
fix(ui): resolve mobile navigation menu overlap

The navigation menu was overlapping with content on mobile devices
due to incorrect z-index values. Updated CSS to fix stacking order.

- Increase navigation z-index to 1000
- Add backdrop overlay for mobile menu
- Update responsive breakpoints for better mobile experience

Fixes #456
```

## File Organization

### What to Commit
✅ Source code files
✅ Configuration files (.example versions)
✅ Documentation
✅ Package.json files
✅ Database migrations/schemas
✅ Tests

### What NOT to Commit
❌ node_modules/
❌ .env files with secrets
❌ Build outputs (dist/, build/)
❌ IDE-specific files
❌ OS-generated files
❌ Logs and temporary files

## Code Review Checklist

### Before Submitting PR
- [ ] Code follows project conventions
- [ ] All tests pass
- [ ] No console.log statements left
- [ ] Environment variables are not hardcoded
- [ ] Documentation is updated if needed
- [ ] Commit messages follow conventions

### During Review
- [ ] Code is readable and well-commented
- [ ] No security vulnerabilities
- [ ] Performance considerations addressed
- [ ] UI changes are responsive
- [ ] Error handling is appropriate

## Emergency Procedures

### Rollback Release
```bash
# Revert to previous version
git checkout main
git reset --hard v1.0.0
git push origin main --force-with-lease
```

### Hotfix Process
```bash
# Create hotfix from main
git checkout main
git checkout -b hotfix/critical-fix

# Make the fix
git add .
git commit -m "fix: critical security vulnerability"

# Merge to main and develop
git checkout main
git merge hotfix/critical-fix
git checkout develop
git merge hotfix/critical-fix

# Delete hotfix branch
git branch -d hotfix/critical-fix
```

## Backup Strategy

### Local Backups
- Keep local copies of important work
- Use Git stash for temporary work
- Regular pushes to remote repository

### Remote Backups
- Primary: GitHub/GitLab repository
- Secondary: Additional remote (optional)
- Automated backups of production data

## Collaboration Tips

### For Team Development
1. **Communication**: Always communicate changes that affect others
2. **Pull Requests**: Use PRs for all changes to main/develop
3. **Code Style**: Follow established conventions
4. **Testing**: Write tests for new features
5. **Documentation**: Keep documentation up-to-date

### For Solo Development
1. **Commit Often**: Don't lose work due to rare commits
2. **Branch Appropriately**: Even solo, use feature branches
3. **Tag Releases**: Mark stable versions
4. **Backup Regularly**: Push to remote frequently

## Useful Git Aliases

Add these to your Git config for faster workflow:
```bash
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.st status
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```
