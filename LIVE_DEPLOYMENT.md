# 🚀 LIVE DEPLOYMENT GUIDE - Get Your Link!

## 🌐 Deploy to Render.com (FREE - Recommended)

**Get a live link in 5 minutes!**

### Step 1: Push Latest Changes to GitHub

```bash
git add .
git commit -m "Add deployment configuration"
git push origin main
```

### Step 2: Deploy to Render

1. **Go to Render.com**: https://render.com
2. **Sign up/Login** with your GitHub account
3. **Click "New +"** → **"Web Service"**
4. **Connect Repository**: 
   - Select `thekartikingle/ResumeLense`
   - Click "Connect"

5. **Configure Service**:
   - **Name**: `resumelense-api`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn --chdir backend app:app --bind 0.0.0.0:$PORT`
   - **Plan**: `Free` (0$/month)

6. **Click "Create Web Service"**

7. **Wait 2-3 minutes** for deployment

8. **Your API will be live at**: `https://resumelense-api.onrender.com`

### Step 3: Update Frontend to Use Live API

Update `frontend/js/common.js`:

```javascript
// Change this line:
const API_URL = 'http://localhost:5000/api/analyze';

// To this (replace with your actual Render URL):
const API_URL = 'https://resumelense-api.onrender.com/api/analyze';
```

### Step 4: Deploy Frontend to GitHub Pages

```bash
# Create gh-pages branch
git checkout -b gh-pages

# Copy frontend files to root
cp frontend/index.html ./
cp frontend/analyzer.html ./
cp frontend/results.html ./
cp frontend/about.html ./
cp -r frontend/css ./
cp -r frontend/js ./
cp -r frontend/assets ./

# Update API URL in js/common.js (already done in step 3)

# Commit and push
git add .
git commit -m "Deploy frontend to GitHub Pages"
git push origin gh-pages

# Go back to main branch
git checkout main
```

### Step 5: Enable GitHub Pages

1. Go to your repository: https://github.com/thekartikingle/ResumeLense
2. Click **Settings** → **Pages**
3. Under "Source", select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
4. Click **Save**
5. Wait 1-2 minutes

### 🎉 Your Live Links:

**Frontend (GitHub Pages)**: 
```
https://thekartikingle.github.io/ResumeLense/
```

**Backend API (Render)**:
```
https://resumelense-api.onrender.com/api/health
```

---

## ⚡ Alternative: Deploy to Vercel (Frontend Only)

### Quick Deploy:

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
cd frontend
vercel
```

3. **Follow prompts**:
   - Login with GitHub
   - Link to existing project: No
   - Project name: resumelense
   - Directory: `./`
   - Override settings: No

4. **Your frontend will be live at**: `https://resumelense.vercel.app`

5. **Update API URL** in `js/common.js` to your Render backend URL

---

## 🔥 Alternative: Deploy to Netlify (Frontend)

### Drag & Drop Deploy:

1. Go to: https://app.netlify.com/drop
2. Drag the `frontend` folder
3. Your site is live instantly!
4. Update API URL in `js/common.js`

### Or use Netlify CLI:

```bash
npm install -g netlify-cli
cd frontend
netlify deploy --prod
```

---

## 📋 Deployment Checklist

- [ ] Backend deployed to Render
- [ ] Backend health check working: `/api/health`
- [ ] Frontend API URL updated to Render URL
- [ ] Frontend deployed to GitHub Pages/Vercel/Netlify
- [ ] Test file upload on live site
- [ ] Test analysis functionality
- [ ] Update README with live links

---

## 🐛 Troubleshooting

### Backend Issues:

**"Application failed to start"**
- Check Render logs
- Verify `requirements.txt` has all dependencies
- Ensure `Procfile` is correct

**"CORS error"**
- Backend CORS is already configured for all origins
- If needed, update `backend/app.py` CORS settings

**"Cold start delay"**
- Free Render services sleep after 15 min inactivity
- First request may take 30-60 seconds
- Consider upgrading to paid plan for always-on

### Frontend Issues:

**"Failed to fetch"**
- Check API URL in `js/common.js`
- Verify backend is running
- Check browser console for errors

**"404 on GitHub Pages"**
- Ensure files are in root of `gh-pages` branch
- Wait 2-3 minutes for GitHub to deploy
- Check Settings → Pages for deployment status

---

## 💰 Cost Breakdown

| Service | Plan | Cost | Features |
|---------|------|------|----------|
| **Render** | Free | $0/month | 750 hrs/month, sleeps after 15min |
| **GitHub Pages** | Free | $0/month | Unlimited bandwidth |
| **Vercel** | Hobby | $0/month | 100GB bandwidth |
| **Netlify** | Free | $0/month | 100GB bandwidth |

**Total Cost**: **$0/month** 🎉

---

## 🎯 Recommended Setup

**Best Free Setup:**
- ✅ Backend: Render.com (Free tier)
- ✅ Frontend: GitHub Pages (Free)
- ✅ Total Cost: $0/month
- ✅ Custom domain: Optional (free with GitHub Pages)

**Upgrade Path:**
- Render Pro ($7/month) - Always-on backend
- Vercel Pro ($20/month) - Advanced features
- Custom domain ($10-15/year)

---

## 📝 After Deployment

### Update Your README.md:

Add live links at the top:

```markdown
## 🌐 Live Demo

**Try it now**: https://thekartikingle.github.io/ResumeLense/

**API Endpoint**: https://resumelense-api.onrender.com
```

### Share Your Project:

**LinkedIn Post:**
```
🚀 Excited to share ResumeLense - now LIVE!

Try it: https://thekartikingle.github.io/ResumeLense/

Features:
✅ AI-powered resume analysis
✅ Detailed gap detection
✅ Smart suggestions
✅ 100% free and open-source

Built with Python, Flask, and modern web tech.

#WebDevelopment #Python #OpenSource #CareerTools
```

---

## 🎉 You're Live!

Your ResumeLense analyzer will be accessible worldwide at:
- **Frontend**: https://thekartikingle.github.io/ResumeLense/
- **Backend**: https://resumelense-api.onrender.com

**Next Steps:**
1. Test the live site
2. Share the link
3. Add to your portfolio
4. Monitor usage on Render dashboard

---

**Questions?** Check Render.com docs or GitHub Pages documentation.
