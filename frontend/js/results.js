// RESULTS JS - Enhanced Display

document.addEventListener('DOMContentLoaded', () => {
    initResults();
});

function initResults() {
    const rawResults = localStorage.getItem('analysisResults');
    if (!rawResults) {
        window.location.href = 'analyzer.html';
        return;
    }

    let results;
    try {
        results = JSON.parse(rawResults);
    } catch (e) {
        console.error("Failed to parse results:", e);
        showNotification("Error loading results", "error");
        return;
    }

    console.log("Analysis Data:", results);

    // 1. Overall Score
    const score = results.match_score || 0;
    animateScore(score);
    updateRecommendation(score, results);

    // 2. Skills Display
    displaySkills('matched-skills', results.matched_skills || [], 'success');
    displaySkills('missing-skills', results.missing_skills || [], 'danger');

    // 3. Detailed Gaps
    displayGaps(results.gaps || []);

    // 4. Weak Claims
    displayWeakClaims(results.weak_claims || []);

    // 5. Detailed Suggestions
    displaySuggestions(results.suggestions || []);

    // 6. Breakdown
    if (results.breakdown) {
        displayBreakdown(results.breakdown);
    }

    // 7. Stats
    updateStats(results);
}

// --- DISPLAY HELPERS ---

function updateRecommendation(score, results) {
    const title = document.getElementById('recommendation-title');
    const text = document.getElementById('recommendation-text');
    const interp = document.getElementById('score-interpretation');

    let recommendation = '';
    let summary = '';
    let explanation = '';

    const criticalGaps = results.critical_gaps || 0;

    if (score >= 80 && criticalGaps === 0) {
        recommendation = 'STRONG APPLY ✅';
        summary = 'Excellent match! You meet most requirements.';
        explanation = `Your skills align very well (${score}%). Apply with confidence and highlight your matching skills in the cover letter.`;
    } else if (score >= 60) {
        recommendation = 'APPLY WITH STRATEGY 📝';
        summary = `Good match with ${results.total_gaps || 0} gaps to address.`;
        explanation = `You have a solid foundation (${score}% match). ${criticalGaps > 0 ? `Focus on the ${criticalGaps} critical gaps` : 'Address missing skills'} in your cover letter or prep for interviews.`;
    } else if (score >= 40) {
        recommendation = 'UPSKILL FIRST 📚';
        summary = `Fair match, but ${results.total_gaps || 0} significant gaps exist.`;
        explanation = `Consider building the missing skills (especially ${criticalGaps} critical ones) before applying to increase your chances significantly.`;
    } else {
        recommendation = 'NOT RECOMMENDED ⚠️';
        summary = `Major skill gaps detected (${results.total_gaps || 0} total).`;
        explanation = 'This role requires skills you currently lack. Consider roles better aligned with your experience or invest time in upskilling.';
    }

    if (title) title.textContent = recommendation;
    if (text) text.textContent = summary;
    if (interp) interp.textContent = explanation;
}

function displaySkills(containerId, skills, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    if (!skills || skills.length === 0) {
        container.innerHTML = '<span style="color:#64748b; font-style:italic;">None</span>';
        return;
    }

    skills.forEach((skill, index) => {
        const pill = document.createElement('span');
        pill.className = `pill pill-${type} fade-in`;
        pill.textContent = skill;
        pill.style.animationDelay = `${index * 0.05}s`;
        container.appendChild(pill);
    });
}

function displayGaps(gaps) {
    const container = document.getElementById('gaps-container');
    if (!container) return;
    container.innerHTML = '';

    if (!gaps || gaps.length === 0) {
        container.innerHTML = '<div class="glass-card"><p style="color:#10b981;">✅ No gaps found! You match all required skills.</p></div>';
        return;
    }

    // Show all gaps with full details
    gaps.forEach((gap, index) => {
        const card = document.createElement('div');
        card.className = `gap-card severity-${gap.severity.toLowerCase().replace(' ', '-')} slide-up`;
        card.style.animationDelay = `${index * 0.1}s`;

        const severityColor = gap.severity === 'Critical' ? '#ef4444' :
            gap.severity === 'Important' ? '#f59e0b' : '#64748b';

        const severityIcon = gap.severity === 'Critical' ? '🚨' :
            gap.severity === 'Important' ? '⚠️' : 'ℹ️';

        card.innerHTML = `
            <div class="gap-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; padding-bottom:0.5rem; border-bottom:2px solid ${severityColor};">
                <h4 style="margin:0; color:${severityColor};">${severityIcon} ${gap.skill.toUpperCase()}</h4>
                <span style="background:${severityColor}; color:white; padding:0.25rem 0.75rem; border-radius:20px; font-size:0.75rem; font-weight:600;">${gap.severity}</span>
            </div>
            
            <div style="margin-bottom:1rem;">
                <p style="font-size:0.9rem; color:#475569; margin:0.5rem 0;"><strong>Category:</strong> ${gap.category}</p>
                <p style="font-size:0.9rem; color:#475569; margin:0.5rem 0;"><strong>Why it matters:</strong> ${gap.why_it_matters}</p>
                <p style="font-size:0.9rem; color:#64748b; margin:0.5rem 0;"><strong>Current state:</strong> ${gap.current_state}</p>
            </div>
            
            <div class="gap-solution" style="background:rgba(99,102,241,0.05); padding:1rem; border-radius:8px; border-left:4px solid var(--primary);">
                <p style="margin:0 0 0.5rem 0;"><strong>💡 Solution:</strong></p>
                <p style="margin:0 0 0.75rem 0; color:#334155;">${gap.solution}</p>
                
                <p style="margin:0.5rem 0;"><strong>⏱️ Timeline:</strong> <span style="color:var(--primary);">${gap.timeline}</span></p>
                
                ${gap.resources && gap.resources.length > 0 ? `
                    <div style="margin-top:0.75rem;">
                        <strong>📚 Resources:</strong>
                        <ul style="margin:0.25rem 0 0 1.5rem; padding:0;">
                            ${gap.resources.map(r => `<li style="color:#64748b; font-size:0.85rem;">${r}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

function displayWeakClaims(weakClaims) {
    const container = document.getElementById('overclaims-list');
    if (!container) return;
    container.innerHTML = '';

    if (!weakClaims || weakClaims.length === 0) {
        container.innerHTML = '<span style="color:#10b981; font-style:italic;">✅ No overclaims detected - Your claims are well-supported!</span>';
        return;
    }

    weakClaims.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'overclaim-item slide-up';
        div.style.animationDelay = `${index * 0.1}s`;
        div.innerHTML = `
            <div style="display:flex; align-items:start; gap:1rem;">
                <div style="background:#f59e0b; color:white; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-weight:bold;">!</div>
                <div style="flex:1;">
                    <h4 style="margin:0 0 0.5rem 0; color:#1e293b;">${item.skill}</h4>
                    <p style="margin:0.25rem 0; color:#64748b; font-size:0.9rem;"><strong>Issue:</strong> ${item.issue}</p>
                    <p style="margin:0.25rem 0; color:#64748b; font-size:0.9rem;"><strong>Evidence Level:</strong> <span style="color:#ef4444;">${item.evidence_level}</span></p>
                    <div style="background:rgba(16,185,129,0.1); padding:0.75rem; border-radius:6px; margin-top:0.5rem; border-left:3px solid #10b981;">
                        <p style="margin:0; font-size:0.85rem;"><strong>✅ Fix:</strong> ${item.recommendation}</p>
                    </div>
                    ${item.impact ? `<p style="margin:0.5rem 0 0 0; font-size:0.8rem; color:#94a3b8;"><em>Impact: ${item.impact}</em></p>` : ''}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function displaySuggestions(suggestions) {
    const container = document.getElementById('action-plan-container');
    if (!container) return;
    container.innerHTML = '';

    if (!suggestions || suggestions.length === 0) {
        container.innerHTML = '<p style="color:#64748b;">No suggestions available.</p>';
        return;
    }

    suggestions.forEach((suggestion, idx) => {
        const div = document.createElement('div');
        div.className = 'action-card slide-up';
        div.style.animationDelay = `${idx * 0.1}s`;

        const priorityColor = suggestion.priority === 'High' ? '#ef4444' :
            suggestion.priority === 'Medium' ? '#f59e0b' : '#64748b';

        const categoryIcon = {
            'Critical Gap': '🚨',
            'Resume Improvement': '📝',
            'ATS Optimization': '🤖',
            'Skill Building': '🛠️',
            'Resume Impact': '💪',
            'Certification': '🎓',
            'Application Strategy': '🎯'
        }[suggestion.category] || '💡';

        div.innerHTML = `
            <div style="display:flex; gap:1rem;">
                <div style="background:var(--primary); color:white; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-weight:bold;">${idx + 1}</div>
                <div style="flex:1;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <h4 style="margin:0; color:#1e293b;">${categoryIcon} ${suggestion.action}</h4>
                        <span style="background:${priorityColor}; color:white; padding:0.25rem 0.5rem; border-radius:12px; font-size:0.7rem; font-weight:600;">${suggestion.priority}</span>
                    </div>
                    <p style="margin:0.25rem 0; color:#64748b; font-size:0.85rem;"><strong>Category:</strong> ${suggestion.category}</p>
                    <p style="margin:0.5rem 0; color:#475569;">${suggestion.details}</p>
                    <div style="display:flex; gap:1.5rem; margin-top:0.5rem; font-size:0.85rem;">
                        <span style="color:#10b981;"><strong>Impact:</strong> ${suggestion.impact}</span>
                        <span style="color:#6366f1;"><strong>Timeline:</strong> ${suggestion.timeline}</span>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function displayBreakdown(breakdown) {
    // Technical Skills
    const techBar = document.getElementById('tech-bar');
    const techPercent = document.getElementById('tech-percent');
    if (techBar && techPercent) {
        setTimeout(() => {
            techBar.style.width = breakdown.technical + '%';
            techPercent.textContent = breakdown.technical + '%';
        }, 300);
    }

    // Experience
    const expBar = document.getElementById('exp-bar');
    const expPercent = document.getElementById('exp-percent');
    if (expBar && expPercent) {
        setTimeout(() => {
            expBar.style.width = breakdown.experience + '%';
            expPercent.textContent = breakdown.experience + '%';
        }, 500);
    }

    // Education
    const eduBar = document.getElementById('edu-bar');
    const eduPercent = document.getElementById('edu-percent');
    if (eduBar && eduPercent) {
        setTimeout(() => {
            eduBar.style.width = breakdown.education + '%';
            eduPercent.textContent = breakdown.education + '%';
        }, 700);
    }

    // Quality (if exists)
    const qualityBar = document.getElementById('quality-bar');
    const qualityPercent = document.getElementById('quality-percent');
    if (qualityBar && qualityPercent && breakdown.quality !== undefined) {
        setTimeout(() => {
            qualityBar.style.width = breakdown.quality + '%';
            qualityPercent.textContent = breakdown.quality + '%';
        }, 900);
    }
}

function updateStats(results) {
    const statsContainer = document.getElementById('stats-container');
    if (!statsContainer) return;

    statsContainer.innerHTML = `
        <div class="stat-item">
            <div class="stat-value" style="color:#6366f1;">${results.total_resume_skills || 0}</div>
            <div class="stat-label">Skills in Resume</div>
        </div>
        <div class="stat-item">
            <div class="stat-value" style="color:#8b5cf6;">${results.total_jd_skills || 0}</div>
            <div class="stat-label">Skills Required</div>
        </div>
        <div class="stat-item">
            <div class="stat-value" style="color:#10b981;">${(results.matched_skills || []).length}</div>
            <div class="stat-label">Matched</div>
        </div>
        <div class="stat-item">
            <div class="stat-value" style="color:#ef4444;">${results.total_gaps || 0}</div>
            <div class="stat-label">Total Gaps</div>
        </div>
        <div class="stat-item">
            <div class="stat-value" style="color:#dc2626;">${results.critical_gaps || 0}</div>
            <div class="stat-label">Critical Gaps</div>
        </div>
    `;
}

// --- ANIMATION HELPERS ---

function animateScore(target) {
    const scoreText = document.getElementById('score-text');
    const ring = document.getElementById('score-ring-progress');

    if (!scoreText || !ring) return;

    // Ensure 0-100
    if (target > 100) target = 100;
    if (target < 0) target = 0;

    const radius = 45;
    const circumference = 2 * Math.PI * radius;

    ring.style.strokeDasharray = circumference;

    let current = 0;
    const interval = setInterval(() => {
        current += 1;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        scoreText.textContent = current + '%';
        const offset = circumference - (current / 100) * circumference;
        ring.style.strokeDashoffset = offset;

        // Color
        if (current >= 80) {
            ring.style.stroke = '#10b981';
            scoreText.style.color = '#10b981';
        } else if (current >= 60) {
            ring.style.stroke = '#f59e0b';
            scoreText.style.color = '#f59e0b';
        } else {
            ring.style.stroke = '#ef4444';
            scoreText.style.color = '#ef4444';
        }
    }, 15);
}
