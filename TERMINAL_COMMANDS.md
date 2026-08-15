# BazaarBD Marketplace - Complete Terminal Commands Guide (Linux / Kali / Ubuntu / macOS)

This guide provides all terminal commands required to run, test, build, and deploy the **BazaarBD** multi-vendor e-commerce platform in your local Linux (e.g. Kali Linux, Debian, Ubuntu) or server environment.

---

## 1. System Prerequisites Check

Verify your Node.js and npm versions in terminal:
```bash
node -v    # Recommended: v18.0.0 or higher (v20+ LTS preferred)
npm -v     # Recommended: v9.0.0 or higher
git --version
```

If Node.js is not installed on Kali Linux:
```bash
# Update package repositories
sudo apt update && sudo apt upgrade -y

# Install Node.js 20 LTS via NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs build-essential
```

---

## 2. Project Installation & Setup

Clone the repository and install all dependencies:
```bash
# Navigate to your workspace directory
cd ~/projects   # or your preferred folder

# If you cloned from git:
# git clone https://github.com/YOUR_USERNAME/bazaarbd-marketplace.git
# cd bazaarbd-marketplace

# Install all npm dependencies
npm install
```

---

## 3. Development Server (Live Preview)

Run the local Vite development server:
```bash
# Start local development server
npm run dev

# The application will launch on:
# http://localhost:3000
```

---

## 4. Production Build & Optimization

Test the production compilation:
```bash
# Run TypeScript compilation and Vite production bundler
npm run build

# Preview the production build locally
npm run preview
```

---

## 5. Code Quality & Linting

Run automated linting checks:
```bash
npm run lint
```

---

## 6. Full-Stack Backend Integration (Node / Express / MongoDB)

When transitioning to a standalone full-stack Express server:
```bash
# Install Express and MongoDB driver / Mongoose
npm install express mongoose dotenv cors
npm install -D @types/express @types/cors tsx nodemon

# Start full-stack server
npx tsx server.ts
```

---

## 7. Useful Git Commands for Linux (Kali)

```bash
# Initialize local git repository if not already done
git init
git add .
git commit -m "feat: complete BazaarBD multi-vendor marketplace with Bangladesh geo-delivery and live tracking"

# Create a main branch and push to GitHub
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bazaarbd-marketplace.git
git push -u origin main
```

---

## 8. Common Troubleshooting Commands

- **Port 3000 already in use:**
  ```bash
  # Find process occupying port 3000
  sudo lsof -i :3000
  # Terminate process by PID
  sudo kill -9 <PID>
  ```
- **Clear npm cache & clean install:**
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```
