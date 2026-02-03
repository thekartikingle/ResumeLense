from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz  # PyMuPDF
import json
import re
import base64

app = Flask(__name__)
CORS(app)

# Load skills database
with open('backend/skills_database.json', 'r') as f:
    SKILLS_DB = json.load(f)

# Flatten all skills into a single list
ALL_SKILLS = []
for category, skills in SKILLS_DB.items():
    ALL_SKILLS.extend(skills)

def extract_text_from_pdf(pdf_base64):
    """Extract text from base64 encoded PDF"""
    try:
        pdf_bytes = base64.b64decode(pdf_base64)
        doc = fitz.open(stream=pdf_bytes, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text()
        doc.close()
        return text.strip()
    except Exception as e:
        print(f"PDF Extraction Error: {e}")
        return ""

def extract_skills(text):
    """Extract skills from text using regex matching"""
    text_lower = text.lower()
    found_skills = []
    
    for skill in ALL_SKILLS:
        # Use word boundary to match whole words
        pattern = r'\b' + re.escape(skill.lower()) + r'\b'
        if re.search(pattern, text_lower):
            found_skills.append(skill)
    
    return list(set(found_skills))  # Remove duplicates

def categorize_skills(skills):
    """Categorize skills by type"""
    categorized = {
        'languages': [],
        'frameworks': [],
        'databases': [],
        'cloud': [],
        'tools': [],
        'concepts': []
    }
    
    for skill in skills:
        skill_lower = skill.lower()
        for category, skill_list in SKILLS_DB.items():
            if skill_lower in skill_list:
                categorized[category].append(skill)
                break
    
    return categorized

def analyze_gaps(resume_skills, jd_skills, resume_text, jd_text):
    """Detailed gap analysis with severity and solutions"""
    resume_set = set(s.lower() for s in resume_skills)
    jd_set = set(s.lower() for s in jd_skills)
    
    missing = list(jd_set - resume_set)
    gaps = []
    
    # Categorize missing skills
    for skill in missing:
        gap_info = {
            'skill': skill,
            'severity': 'Important',
            'category': get_skill_category(skill),
            'current_state': 'Not mentioned in resume',
            'why_it_matters': '',
            'solution': '',
            'resources': [],
            'timeline': ''
        }
        
        # Determine severity based on frequency in JD
        jd_lower = jd_text.lower()
        frequency = len(re.findall(r'\b' + re.escape(skill) + r'\b', jd_lower))
        
        if frequency >= 3 or 'required' in jd_lower or 'must have' in jd_lower:
            gap_info['severity'] = 'Critical'
            gap_info['why_it_matters'] = f'{skill.title()} is explicitly required and mentioned {frequency} times in the job description.'
        elif frequency >= 2:
            gap_info['severity'] = 'Important'
            gap_info['why_it_matters'] = f'{skill.title()} is important for this role and appears multiple times in requirements.'
        else:
            gap_info['severity'] = 'Nice-to-have'
            gap_info['why_it_matters'] = f'{skill.title()} would strengthen your application but may not be critical.'
        
        # Generate specific solutions
        category = gap_info['category']
        if category == 'languages':
            gap_info['solution'] = f'Learn {skill.title()} through online courses and build 2-3 projects to demonstrate proficiency.'
            gap_info['resources'] = [f'Codecademy {skill.title()}', f'freeCodeCamp', f'{skill.title()} official documentation']
            gap_info['timeline'] = '2-3 months for basic proficiency'
        elif category == 'frameworks':
            gap_info['solution'] = f'Complete a {skill.title()} tutorial and build a full-stack project using it.'
            gap_info['resources'] = [f'{skill.title()} official docs', f'YouTube tutorials', f'Build a portfolio project']
            gap_info['timeline'] = '1-2 months'
        elif category == 'databases':
            gap_info['solution'] = f'Set up {skill.title()}, learn CRUD operations, and integrate it into a project.'
            gap_info['resources'] = [f'{skill.title()} tutorial', f'Database design course', f'Practice on LeetCode']
            gap_info['timeline'] = '2-4 weeks'
        elif category == 'cloud':
            gap_info['solution'] = f'Get certified in {skill.title()} or complete hands-on labs to gain practical experience.'
            gap_info['resources'] = [f'{skill.title()} free tier', f'Cloud certification prep', f'Hands-on labs']
            gap_info['timeline'] = '1-3 months'
        elif category == 'tools':
            gap_info['solution'] = f'Start using {skill.title()} in your daily workflow and explore advanced features.'
            gap_info['resources'] = [f'{skill.title()} documentation', f'YouTube tutorials', f'Practice projects']
            gap_info['timeline'] = '1-2 weeks'
        else:  # concepts
            gap_info['solution'] = f'Study {skill.title()} fundamentals and apply them in real projects.'
            gap_info['resources'] = [f'Online courses', f'Technical blogs', f'Practice problems']
            gap_info['timeline'] = '2-6 weeks'
        
        gaps.append(gap_info)
    
    # Sort by severity
    severity_order = {'Critical': 0, 'Important': 1, 'Nice-to-have': 2}
    gaps.sort(key=lambda x: severity_order.get(x['severity'], 3))
    
    return gaps

def get_skill_category(skill):
    """Get the category of a skill"""
    skill_lower = skill.lower()
    for category, skills in SKILLS_DB.items():
        if skill_lower in skills:
            return category
    return 'other'

def analyze_weak_claims(resume_text, resume_skills):
    """Enhanced weak claim detection"""
    weak_claims = []
    text_lower = resume_text.lower()
    
    # Evidence keywords
    strong_evidence = ['developed', 'built', 'created', 'implemented', 'designed', 'architected', 'led']
    medium_evidence = ['worked', 'used', 'familiar', 'experience']
    claim_keywords = ['expert', 'advanced', 'proficient', 'master', 'skilled', 'senior']
    
    for skill in resume_skills[:15]:  # Check top 15 skills
        skill_lower = skill.lower()
        
        # Find skill mentions
        if skill_lower not in text_lower:
            continue
        
        # Check for claims
        has_strong_claim = False
        for claim in claim_keywords:
            pattern = f'{claim}.*{re.escape(skill_lower)}|{re.escape(skill_lower)}.*{claim}'
            if re.search(pattern, text_lower):
                has_strong_claim = True
                break
        
        if has_strong_claim:
            # Check for evidence
            has_strong_evidence = any(evidence in text_lower for evidence in strong_evidence)
            
            # Check for quantifiable metrics
            has_metrics = bool(re.search(r'\d+\s*(years?|months?|projects?|users?|%)', text_lower))
            
            if not has_strong_evidence and not has_metrics:
                weak_claims.append({
                    'skill': skill,
                    'claim_type': 'Expertise claimed',
                    'evidence_level': 'Weak',
                    'issue': f'Claims expertise in {skill} but lacks concrete project examples or metrics',
                    'recommendation': f'Add specific projects where you used {skill}, include metrics (e.g., "Built 3 applications using {skill}, serving 10K+ users")',
                    'impact': 'Recruiters may question credibility without proof'
                })
    
    return weak_claims

def generate_detailed_suggestions(gaps, weak_claims, resume_skills, jd_skills, resume_text):
    """Generate comprehensive, actionable suggestions"""
    suggestions = []
    
    # 1. Critical gaps
    critical_gaps = [g for g in gaps if g['severity'] == 'Critical']
    if critical_gaps:
        for gap in critical_gaps[:3]:
            suggestions.append({
                'category': 'Critical Gap',
                'priority': 'High',
                'action': f"Add {gap['skill'].title()} to your skillset",
                'details': gap['solution'],
                'impact': 'Significantly increases interview chances',
                'timeline': gap['timeline']
            })
    
    # 2. Resume optimization
    if weak_claims:
        suggestions.append({
            'category': 'Resume Improvement',
            'priority': 'High',
            'action': 'Strengthen skill claims with evidence',
            'details': f"For skills like {', '.join([w['skill'] for w in weak_claims[:3]])}, add specific projects, metrics, and outcomes",
            'impact': 'Builds credibility and trust',
            'timeline': 'Immediate (1-2 hours)'
        })
    
    # 3. Keyword optimization
    jd_keywords = extract_keywords_from_jd(jd_skills)
    suggestions.append({
        'category': 'ATS Optimization',
        'priority': 'High',
        'action': 'Add missing keywords from job description',
        'details': f"Include terms like: {', '.join(jd_keywords[:5])}. Ensure they appear naturally in your experience descriptions",
        'impact': 'Helps pass ATS (Applicant Tracking Systems)',
        'timeline': 'Immediate (30 minutes)'
    })
    
    # 4. Project recommendations
    important_gaps = [g for g in gaps if g['severity'] == 'Important']
    if important_gaps:
        top_gap = important_gaps[0]
        suggestions.append({
            'category': 'Skill Building',
            'priority': 'Medium',
            'action': f"Build a portfolio project using {top_gap['skill'].title()}",
            'details': f"Create a real-world application that demonstrates {top_gap['skill']} skills. Host it on GitHub and deploy it live",
            'impact': 'Practical proof of capability',
            'timeline': top_gap['timeline']
        })
    
    # 5. Quantification
    if not re.search(r'\d+\s*(years?|projects?|users?|%|million|thousand)', resume_text):
        suggestions.append({
            'category': 'Resume Impact',
            'priority': 'High',
            'action': 'Add quantifiable metrics to achievements',
            'details': 'Include numbers: "Increased performance by 40%", "Managed team of 5", "Served 100K+ users"',
            'impact': 'Makes achievements concrete and impressive',
            'timeline': 'Immediate (1 hour)'
        })
    
    # 6. Certification recommendations
    cloud_gaps = [g for g in gaps if g['category'] == 'cloud']
    if cloud_gaps:
        suggestions.append({
            'category': 'Certification',
            'priority': 'Medium',
            'action': f"Get certified in {cloud_gaps[0]['skill'].upper()}",
            'details': f"Pursue {cloud_gaps[0]['skill'].upper()} certification to validate your cloud skills",
            'impact': 'Industry-recognized credential',
            'timeline': '1-3 months'
        })
    
    # 7. Experience level
    suggestions.append({
        'category': 'Application Strategy',
        'priority': 'Medium',
        'action': 'Tailor your resume for this specific role',
        'details': 'Reorder your experience to highlight relevant projects first. Use similar language as the job description',
        'impact': 'Shows you understand the role requirements',
        'timeline': 'Immediate (2 hours)'
    })
    
    return suggestions

def extract_keywords_from_jd(jd_skills):
    """Extract key terms from JD"""
    return [skill.title() for skill in jd_skills[:10]]

def calculate_breakdown(resume_text, jd_text, matched_skills, jd_skills, resume_skills):
    """Enhanced breakdown calculation"""
    resume_lower = resume_text.lower()
    jd_lower = jd_text.lower()
    
    # Technical skills match
    if len(jd_skills) > 0:
        technical_score = int((len(matched_skills) / len(jd_skills)) * 100)
    else:
        technical_score = 0
    
    # Experience match
    resume_years = re.findall(r'(\d+)\+?\s*years?', resume_lower)
    jd_years = re.findall(r'(\d+)\+?\s*years?', jd_lower)
    
    if resume_years and jd_years:
        resume_exp = max([int(y) for y in resume_years])
        jd_exp = max([int(y) for y in jd_years])
        experience_score = min(100, int((resume_exp / jd_exp) * 100))
    else:
        experience_score = 50
    
    # Education match
    education_keywords = ['bachelor', 'master', 'phd', 'degree', 'computer science', 'engineering']
    resume_edu = sum(1 for kw in education_keywords if kw in resume_lower)
    jd_edu = sum(1 for kw in education_keywords if kw in jd_lower)
    
    if jd_edu > 0:
        education_score = min(100, int((resume_edu / jd_edu) * 100))
    else:
        education_score = 100
    
    # Overall quality score
    has_metrics = len(re.findall(r'\d+\s*(years?|projects?|users?|%)', resume_lower))
    has_action_verbs = len(re.findall(r'\b(developed|built|created|led|managed|designed|implemented)\b', resume_lower))
    
    quality_score = min(100, (has_metrics * 10 + has_action_verbs * 5))
    
    return {
        'technical': technical_score,
        'experience': experience_score,
        'education': education_score,
        'quality': quality_score
    }

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        data = request.json
        resume_base64 = data.get('resume')
        jd_text = data.get('job_description', '')
        
        if not resume_base64 or not jd_text:
            return jsonify({'error': 'Resume and Job Description are required'}), 400
        
        # Extract text from PDF
        resume_text = extract_text_from_pdf(resume_base64)
        if not resume_text:
            return jsonify({'error': 'Failed to extract text from PDF'}), 400
        
        # Extract skills
        resume_skills = extract_skills(resume_text)
        jd_skills = extract_skills(jd_text)
        
        # Calculate match
        resume_set = set(s.lower() for s in resume_skills)
        jd_set = set(s.lower() for s in jd_skills)
        
        matched = list(resume_set & jd_set)
        missing = list(jd_set - resume_set)
        extra = list(resume_set - jd_set)
        
        if len(jd_set) > 0:
            match_score = int((len(matched) / len(jd_set)) * 100)
        else:
            match_score = 0
        
        # Detailed gap analysis
        gaps = analyze_gaps(resume_skills, jd_skills, resume_text, jd_text)
        
        # Weak claims analysis
        weak_claims = analyze_weak_claims(resume_text, resume_skills)
        
        # Generate detailed suggestions
        suggestions = generate_detailed_suggestions(gaps, weak_claims, resume_skills, jd_skills, resume_text)
        
        # Calculate breakdown
        breakdown = calculate_breakdown(resume_text, jd_text, matched, jd_skills, resume_skills)
        
        # Categorize skills
        resume_categorized = categorize_skills(resume_skills)
        jd_categorized = categorize_skills(jd_skills)
        
        # Build response
        response = {
            'match_score': match_score,
            'matched_skills': matched,
            'missing_skills': missing,
            'extra_skills': extra,
            'gaps': gaps,
            'weak_claims': weak_claims,
            'suggestions': suggestions,
            'breakdown': breakdown,
            'resume_skills_by_category': resume_categorized,
            'jd_skills_by_category': jd_categorized,
            'total_resume_skills': len(resume_skills),
            'total_jd_skills': len(jd_skills),
            'total_gaps': len(gaps),
            'critical_gaps': len([g for g in gaps if g['severity'] == 'Critical'])
        }
        
        return jsonify(response)
        
    except Exception as e:
        print(f"Error in /api/analyze: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'active', 'version': 'enhanced-regex'})

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
