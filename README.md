# 🎯 ResumeLense - AI-Powered Resume Analyzer

**Stop guessing. Start matching.**

ResumeLense is an intelligent resume analyzer that tells you exactly why you aren't getting interviews. Get a detailed match score, gap analysis, and actionable suggestions in seconds.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/flask-3.0.0-green.svg)

## ✨ Features

### 🎯 **Comprehensive Analysis**
- **Match Score**: 0-100% compatibility rating with detailed verdict
- **Skill Matching**: Identifies matched, missing, and extra skills
- **Gap Analysis**: Detailed breakdown of what you're missing with severity levels
- **Weak Claim Detection**: Flags skills claimed without evidence
- **Smart Suggestions**: 7+ actionable recommendations with timelines

### 📊 **Detailed Insights**
- **Severity Levels**: Critical / Important / Nice-to-have gaps
- **Category Breakdown**: Languages, Frameworks, Databases, Cloud, Tools, Concepts
- **Timeline Estimates**: Realistic timeframes for skill acquisition
- **Resource Recommendations**: Courses, tutorials, and learning paths
- **Quality Scoring**: Resume quality based on metrics and action verbs

### 🚀 **Key Capabilities**
- ✅ **Skill Gap Detection** - Exactly which keywords the JD requires that you're missing
- ✅ **Realistic Fit Assessment** - Objective score based on tangible skill matches
- ✅ **Overclaim Detection** - Flags skills listed without evidence
- ✅ **Smart Suggestions** - Actionable advice with priority levels and impact
- ✅ **ATS Optimization** - Keyword recommendations for applicant tracking systems
- ✅ **Portfolio Guidance** - Project recommendations to fill gaps

## 🖼️ Screenshots

### Landing Page
Modern 3D design with animated elements and clear value proposition.

### Analyzer Interface
Simple drag-and-drop PDF upload with job description input.

### Results Dashboard
Comprehensive analysis with match score, gaps, suggestions, and breakdown scores.

## 🛠️ Tech Stack

**Backend:**
- Flask 3.0.0 (Python web framework)
- PyMuPDF (PDF text extraction)
- Flask-CORS (Cross-origin resource sharing)
- Regex-based skill matching (100+ technical skills)

**Frontend:**
- HTML5, CSS3, JavaScript (Vanilla)
- Modern glassmorphism design
- 3D animations and parallax effects
- Responsive layout

## 📦 Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/resumelense.git
cd resumelense
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Run the backend server**
```bash
python backend/app.py
```

The server will start on `http://localhost:5000`

4. **Open the frontend**
- Open `frontend/index.html` in your web browser
- Or navigate to `frontend/analyzer.html` directly

## 🚀 Usage

### Quick Start

1. **Upload Resume**: Drag & drop your PDF resume (max 5MB, text-based PDFs only)
2. **Paste Job Description**: Copy the full job description from the posting
3. **Analyze**: Click "Analyze Match" button
4. **Review Results**: Get comprehensive analysis with:
   - Overall match score and verdict
   - Matched and missing skills
   - Detailed gap analysis with solutions
   - Weak claims with recommendations
   - Actionable suggestions prioritized by impact

### Example Analysis

**Input:**
- Resume: Software Developer with Python, React, MySQL
- Job Description: Senior Developer role requiring Python, React, Docker, Kubernetes, AWS

**Output:**
```
Match Score: 60% - APPLY WITH STRATEGY

Matched Skills: python, react
Missing Skills: docker, kubernetes, aws

Gaps (3):
🚨 Docker [Critical]
   Timeline: 1-3 months
   Solution: Get certified in Docker or complete hands-on labs
   Resources: Docker free tier, Cloud certification prep

⚠️ Kubernetes [Important]
   Timeline: 1-3 months
   Solution: Complete Kubernetes tutorial and deploy a project

⚠️ AWS [Important]
   Timeline: 2-4 weeks
   Solution: Get AWS certification or complete hands-on labs

Suggestions (7):
1. Add Docker to your skillset [High Priority]
2. Strengthen skill claims with evidence [High Priority]
3. Add missing ATS keywords [High Priority]
4. Build portfolio project using Kubernetes [Medium]
5. Add quantifiable metrics to achievements [High]
```

## 📁 Project Structure

```
resumelense/
├── backend/
│   ├── app.py                  # Main Flask application
│   ├── skills_database.json    # 100+ technical skills database
│   └── utils.py                # Helper functions
├── frontend/
│   ├── index.html              # Landing page
│   ├── analyzer.html           # Analyzer interface
│   ├── results.html            # Results display
│   ├── about.html              # About page
│   ├── css/
│   │   ├── common.css          # Shared styles
│   │   ├── index.css           # Landing page styles
│   │   ├── analyzer.css        # Analyzer styles
│   │   └── results.css         # Results page styles
│   └── js/
│       ├── common.js           # Shared utilities
│       ├── index.js            # Landing page scripts
│       ├── analyzer.js         # Analyzer logic
│       └── results.js          # Results display logic
├── requirements.txt            # Python dependencies
└── README.md                   # This file
```

## 🔧 Configuration

### Skills Database
The analyzer uses a comprehensive skills database (`backend/skills_database.json`) with 100+ technical skills across:
- **Languages**: Python, JavaScript, Java, TypeScript, C++, Go, Rust, etc.
- **Frameworks**: React, Angular, Vue, Django, Flask, Spring Boot, etc.
- **Databases**: MySQL, PostgreSQL, MongoDB, Redis, etc.
- **Cloud**: AWS, Azure, GCP, Docker, Kubernetes, etc.
- **Tools**: Git, GitHub, Jira, Postman, VS Code, etc.
- **Concepts**: REST API, GraphQL, Microservices, Agile, CI/CD, etc.

You can customize this database by editing `backend/skills_database.json`.

## 🎨 Features Breakdown

### Gap Analysis
Each gap includes:
- **Severity**: Critical / Important / Nice-to-have
- **Category**: Type of skill (language, framework, etc.)
- **Why It Matters**: Impact explanation
- **Solution**: Step-by-step action plan
- **Resources**: Learning materials
- **Timeline**: Realistic timeframe

### Weak Claims Detection
Identifies skills claimed without evidence:
- Checks for expertise keywords (expert, advanced, proficient)
- Validates with project evidence
- Looks for quantifiable metrics
- Provides specific recommendations

### Smart Suggestions
Categorized recommendations:
- **Critical Gaps**: Must-have skills to add
- **Resume Improvement**: How to strengthen claims
- **ATS Optimization**: Keywords for tracking systems
- **Skill Building**: Portfolio projects
- **Certification**: Industry credentials
- **Application Strategy**: Resume tailoring tips

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Flask and modern web technologies
- Inspired by the need for transparent, actionable resume feedback
- Skills database curated from industry standards

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ for job seekers everywhere**

Stop guessing why you're not getting interviews. Start matching with ResumeLense.
