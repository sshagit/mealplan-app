# MealPlan - South Indian Meal Planning App

## Git Setup Instructions

Since Git is not currently installed on your system, here's how to set it up:

### 1. Install Git

**Option A: Download from official website**
1. Go to https://git-scm.com/download/win
2. Download the latest version for Windows
3. Run the installer with default settings
4. Restart VS Code after installation

**Option B: Install via Chocolatey (if you have it)**
```powershell
choco install git
```

**Option C: Install via Winget**
```powershell
winget install --id Git.Git -e --source winget
```

### 2. Configure Git (run these after installation)

```bash
# Set your name and email (replace with your actual details)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Optional: Set VS Code as default editor
git config --global core.editor "code --wait"
```

### 3. Initialize Repository

After Git is installed, run these commands in the project root:

```bash
# Navigate to project root
cd c:\Users\sshastri\Projects\16.mealplan

# Initialize Git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "🎉 Initial commit: Complete South Indian MealPlan app

✨ Features implemented:
- Backend: Node.js/Express with MongoDB
- Frontend: React 18 with cultural design
- Authentication: JWT-based auth system
- UI/UX: South Indian themed components
- Architecture: Modular and extensible

🎨 Cultural elements:
- Saffron/turmeric color palette
- Food emoji integration
- Responsive mobile-first design
- Traditional typography blend"
```

### 4. Optional: Connect to GitHub

If you want to backup your code to GitHub:

1. Create a new repository on GitHub.com
2. Add the remote origin:
```bash
git remote add origin https://github.com/yourusername/mealplan-app.git
git branch -M main
git push -u origin main
```

### 5. Useful Git Commands for Development

```bash
# Check status
git status

# Add specific files
git add filename.js

# Add all files
git add .

# Commit changes
git commit -m "feat: add new feature description"

# View commit history
git log --oneline

# Create and switch to new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature

# Push to remote
git push origin main
```

### 6. Recommended Commit Message Conventions

Use conventional commits for better project management:

- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation updates
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Examples:
```bash
git commit -m "feat: add user authentication system"
git commit -m "fix: resolve mobile navigation issue"
git commit -m "docs: update README with setup instructions"
```
