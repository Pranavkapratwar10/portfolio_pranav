# 🚀 Deploy Portfolio on Render - Step by Step

## Step 1: Sign Up on Render

1. Go to: **https://render.com/**
2. Click **"Get Started"** or **"Sign Up"**
3. Choose: **"Sign up with GitHub"** (RECOMMENDED)
4. Authorize Render to access your GitHub account
5. ✅ You're logged in!

---

## Step 2: Create a New Static Site

1. Click the **"New +"** button (top right)
2. Select **"Static Site"**
3. You'll see your GitHub repositories

---

## Step 3: Connect Your Repository

1. Find **"portfolio_pranav"** in the list
2. Click **"Connect"**

**OR** if you don't see it:
- Click **"Configure account"**
- Give Render access to **"portfolio_pranav"** repository
- Go back and click **"Connect"**

---

## Step 4: Configure the Site

You'll see a form. Fill it like this:

### Basic Settings:
- **Name**: `pranav-portfolio` (or any name you like)
  - This will be your URL: `pranav-portfolio.onrender.com`

- **Branch**: `main`

- **Root Directory**: Leave empty (or type `.`)

- **Build Command**: Leave empty (not needed for static HTML)

- **Publish Directory**: `.` (just a dot)

### Advanced (Optional):
- **Auto-Deploy**: Keep it **ON** ✅
  - Every time you push to GitHub, it auto-updates!

---

## Step 5: Deploy!

1. Click **"Create Static Site"** (bottom of page)
2. Render will start deploying...
3. Wait **1-2 minutes** ⏳
4. ✅ **Your site is LIVE!**

---

## 🎉 Your Live Portfolio URL:

```
https://pranav-portfolio.onrender.com
```

(Replace `pranav-portfolio` with whatever name you chose)

---

## ✅ What You Get with Render:

- ✅ **100% FREE** forever
- ✅ **HTTPS** automatically enabled
- ✅ **Auto-deploy** from GitHub
- ✅ **Fast global CDN**
- ✅ **Custom domain** support (optional)
- ✅ No credit card required

---

## 🔄 How to Update Your Portfolio Later:

Just push changes to GitHub:

```powershell
cd "d:\dell_c_drive\Downloads\Pranav-Cricket-Portfolio\pranav-portfolio"
git add .
git commit -m "Updated portfolio"
git push
```

Render will **automatically rebuild and deploy** in 1-2 minutes!

---

## 🎨 Add a Custom Domain (Optional)

1. Buy domain from Namecheap/GoDaddy
2. In Render dashboard, go to your site
3. Click **"Settings"** → **"Custom Domain"**
4. Add your domain (example: `pranavkapratwar.com`)
5. Update DNS records as instructed
6. ✅ Done!

---

## 📱 After Deployment - Test Everything:

- [ ] Contact form sends emails ✅
- [ ] Resume downloads ✅
- [ ] Net practice game works ✅
- [ ] All project links open ✅
- [ ] Day/night theme toggle ✅
- [ ] Mobile responsive ✅

---

## 🆘 Troubleshooting:

**Issue: Site shows 404 or blank page**
- Check "Publish Directory" is set to `.` (just a dot)
- Make sure `index.html` is in the root folder

**Issue: Can't find repository**
- Click "Configure account" and give Render access
- Make sure repository is **Public** on GitHub

**Issue: Build failed**
- For static HTML sites, you don't need a build command
- Leave "Build Command" empty

---

## 🚀 Quick Summary:

1. ✅ Go to: https://render.com/
2. ✅ Sign up with GitHub
3. ✅ New + → Static Site
4. ✅ Connect `portfolio_pranav` repo
5. ✅ Set Publish Directory to `.`
6. ✅ Click "Create Static Site"
7. ✅ Wait 2 minutes
8. ✅ **LIVE!** 🎉

---

## 📧 Support:

Render Docs: https://render.com/docs/static-sites

---

**Now go to Render.com and follow the steps!** 🚀

Your portfolio will be live at: `https://pranav-portfolio.onrender.com`
