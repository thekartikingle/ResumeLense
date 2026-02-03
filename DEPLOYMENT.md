# 🚀 Deployment Guide for ResumeLense

## Step 1: Create GitHub Repository

1. **Go to GitHub** and create a new repository:
   - Repository name: `resumelense` (or your preferred name)
   - Description: "AI-Powered Resume Analyzer with comprehensive gap analysis and smart suggestions"
   - Visibility: Public (or Private)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

2. **Copy the repository URL** (it will look like: `https://github.com/yourusername/resumelense.git`)

## Step 2: Push to GitHub

Run these commands in your terminal (replace `yourusername` with your GitHub username):

```bash
# Add remote repository
git remote add origin https://github.com/yourusername/resumelense.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Verify Deployment

1. Go to your GitHub repository URL
2. Verify all files are uploaded
3. Check that README.md displays correctly

## 🌐 Deployment Options

### Option 1: Local Deployment (Current Setup)

**Already configured!** Just run:
```bash
python backend/app.py
```
Then open `frontend/index.html` in your browser.

---

### Option 2: Deploy Backend to Heroku

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli

2. **Create `Procfile`** in root directory:
```
web: python backend/app.py
```

3. **Update `backend/app.py`** (last line):
```python
if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)
```

4. **Deploy**:
```bash
heroku login
heroku create resumelense-api
git push heroku main
```

5. **Update frontend** `js/common.js`:
```javascript
const API_URL = 'https://resumelense-api.herokuapp.com/api/analyze';
```

---

### Option 3: Deploy Frontend to GitHub Pages

1. **Create `gh-pages` branch**:
```bash
git checkout -b gh-pages
```

2. **Copy frontend files to root**:
```bash
cp -r frontend/* .
```

3. **Update API URL** in `js/common.js` to your deployed backend

4. **Push to GitHub Pages**:
```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

5. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be at: `https://yourusername.github.io/resumelense/`

---

### Option 4: Deploy to Vercel (Recommended for Frontend)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Create `vercel.json`** in root:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "frontend/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/frontend/$1"
    }
  ]
}
```

3. **Deploy**:
```bash
vercel
```

4. **Update API URL** in `js/common.js` to your backend URL

---

### Option 5: Full Stack on Render.com

1. **Create account** on https://render.com

2. **Create Web Service**:
   - Connect your GitHub repository
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python backend/app.py`
   - Environment: Python 3

3. **Create Static Site** for frontend:
   - Publish directory: `frontend`
   - Update API URL in `js/common.js`

---

## 📝 Post-Deployment Checklist

- [ ] Repository created on GitHub
- [ ] All files pushed successfully
- [ ] README.md displays correctly
- [ ] Backend server accessible
- [ ] Frontend loads without errors
- [ ] File upload works
- [ ] Analysis returns results
- [ ] CORS configured correctly (if backend and frontend on different domains)

## 🔧 Configuration for Production

### Update CORS (if needed)

In `backend/app.py`, update CORS settings:

```python
from flask_cors import CORS

# For specific domain
CORS(app, origins=["https://yourdomain.com"])

# Or for all domains (development only)
CORS(app, origins="*")
```

### Environment Variables

For production, use environment variables:

```python
import os

DEBUG = os.environ.get('DEBUG', 'False') == 'True'
PORT = int(os.environ.get('PORT', 5000))

if __name__ == '__main__':
    app.run(debug=DEBUG, port=PORT, host='0.0.0.0')
```

## 🎉 You're Done!

Your ResumeLense analyzer is now deployed and ready to help job seekers!

**Share your repository:**
- Add topics: `resume-analyzer`, `job-search`, `python`, `flask`, `career-tools`
- Add a description
- Add the repository URL to your portfolio

---

**Need help?** Open an issue on GitHub or check the README.md for more details.
