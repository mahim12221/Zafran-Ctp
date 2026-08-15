# BazaarBD Marketplace - Deployment & Free Cloud Hosting Guide

This guide walks you step-by-step through deploying your **BazaarBD** multi-vendor e-commerce platform live to the public on 100% free hosting tiers (Vercel, Render, Railway) with MongoDB Atlas database setup.

---

## Part 1: Push Code to GitHub from Linux / Kali

1. **Create a GitHub Repository:**
   - Log into [GitHub.com](https://github.com).
   - Click the **+** (New Repository) button.
   - Name it `bazaarbd-marketplace`.
   - Set it to **Public** or **Private** (both work with free Vercel/Render).
   - Do NOT check "Initialize with README" if you already have the code locally.

2. **Push your code from Terminal:**
   ```bash
   cd /path/to/bazaarbd-marketplace
   git init
   git add .
   git commit -m "Initial commit: BazaarBD multi-vendor marketplace platform"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/bazaarbd-marketplace.git
   git push -u origin main
   ```

---

## Part 2: Free MongoDB Atlas Database Setup (Free M0 Cluster)

MongoDB Atlas offers a **permanent free tier (M0)** with 512MB storage, perfect for production e-commerce catalogs and user authentication.

1. **Register for Free:**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
   - Sign up for a free account.

2. **Create Free M0 Shared Cluster:**
   - Click **Create a Database**.
   - Select **M0 Free** (Shared tier).
   - Choose the closest Cloud Region: **AWS / GCP -> Singapore (ap-southeast-1)** or **Mumbai (ap-south-1)** for minimum latency to Bangladesh.
   - Click **Create Cluster**.

3. **Configure Security & Database Access:**
   - **Database User:** Create a username (e.g. `bazaarbd_admin`) and a strong password. Note this down!
   - **Network Access (IP Whitelist):**
     - Click **Network Access** in the left sidebar.
     - Click **Add IP Address**.
     - Click **Allow Access from Anywhere** (`0.0.0.0/0`) so Vercel or Render cloud workers can connect seamlessly.

4. **Copy Connection String:**
   - On the Cluster Overview, click **Connect**.
   - Choose **Drivers (Node.js)**.
   - Copy the connection URI:
     ```
     mongodb+srv://bazaarbd_admin:<password>@cluster0.abcde.mongodb.net/bazaarbd?retryWrites=true&w=majority
     ```
   - Replace `<password>` with your real database user password.

---

## Part 3: Deploy Live to Free Hosting Platforms

### Option A: Vercel (Recommended - Fastest Global CDN & Free SSL)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New...** -> **Project**.
3. Import your `bazaarbd-marketplace` GitHub repository.
4. **Build and Output Settings:**
   - Framework Preset: **Vite**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Environment Variables:** Add if applicable:
   - `NODE_ENV`: `production`
6. Click **Deploy**.
7. In ~60 seconds, your site will be live at:
   `https://bazaarbd-marketplace.vercel.app` (Free HTTPS included!)

---

### Option B: Render.com (Free Full-Stack Node/React Host)

1. Sign in to [render.com](https://render.com) using GitHub.
2. Click **New +** -> **Web Service** (or Static Site).
3. Connect your GitHub repository.
4. Set:
   - **Environment:** `Node`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start` (or `npx serve dist` for static)
5. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string.
6. Click **Create Web Service**.

---

### Option C: Railway.app (Free Full-Stack Container Host)

1. Sign up on [railway.app](https://railway.app).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select `bazaarbd-marketplace`.
4. Railway will automatically detect Node & Vite and deploy on a free public subdomain `*.up.railway.app`.

---

## Part 4: Custom Domain Setup (.com / .com.bd)

If you acquire a custom domain like `bazaarbd.com.bd` from BTCL or Namecheap:
1. In Vercel or Render, go to **Project Settings** -> **Domains**.
2. Enter your custom domain name.
3. Update your DNS records:
   - **CNAME Record:** `cname.vercel-dns.com`
   - **A Record:** `76.76.21.21`
4. Free automated SSL certificate will activate within minutes.
