import re # Import regex module for text processing
import json # Import json for potential json operations

def clean_text(text): # Define function to clean text
    """Cleans the input text by removing extra whitespace and special characters.""" # Docstring for clean_text
    if not text: # Check if text is empty or None
        return "" # Return empty string if no text
    text = re.sub(r'\s+', ' ', text) # Replace multiple whitespace with single space
    text = re.sub(r'[^\w\s]', '', text) # Remove special characters, keeping alphanumeric
    text = text.lower() # Convert text to lowercase
    return text.strip() # Return stripped text

def calculate_breakdown_scores(resume_text, jd_text): # Define function to calculate breakdown scores
    """Calculates breakdown scores for technical, experience, and education.""" # Docstring for calculate_breakdown_scores
    # Simple heuristic-based scoring for demonstration # Comment explaining method
    technical_score = 0 # Initialize technical score
    experience_score = 0 # Initialize experience score
    education_score = 0 # Initialize education score
    
    # Technical score based on keyword overlap (simplified) # Comment for technical score logic
    if "python" in resume_text and "python" in jd_text: # Check for python match
        technical_score += 20 # Add points
    if "javascript" in resume_text and "javascript" in jd_text: # Check for javascript match
        technical_score += 20 # Add points
    # ... more logic would go here in real app ... # Placeholder comment
    technical_score = min(technical_score + 40, 95) # Cap score and add base

    # Experience match (looking for years keywords) # Comment for experience score logic
    resume_years = re.findall(r'(\d+)\+?\s*years?', resume_text) # Find years in resume
    jd_years = re.findall(r'(\d+)\+?\s*years?', jd_text) # Find years in JD
    if resume_years and jd_years: # If both have years
        if max(map(int, resume_years)) >= min(map(int, jd_years)): # Compare max resume exp vs min jd exp
            experience_score = 90 # High score if satisfied
        else: # If not satisfied
            experience_score = 60 # Lower score
    else: # If no years found
        experience_score = 70 # Default score

    # Education match (looking for degree keywords) # Comment for education score logic
    if "bachelor" in resume_text or "master" in resume_text or "phd" in resume_text: # Check for degrees
        education_score = 85 # Good score for having degree
    else: # No degree found
        education_score = 60 # Default score

    return { # Return dict of scores
        "technical": technical_score, # Add technical score
        "experience": experience_score, # Add experience score
        "education": education_score # Add education score
    } # Close dict

def format_response(data): # Define function to format the final response
    """Formats the response data to ensure all fields exist.""" # Docstring for format_response
    if not data: # Check if data is empty
        return {} # Return empty dict
    
    # Ensure all keys exist with defaults # Comment explaining fail-safes
    data.setdefault("match_score", 0) # Default match score
    data.setdefault("matched_skills", []) # Default matched skills
    data.setdefault("missing_skills", []) # Default missing skills
    data.setdefault("weak_claims", []) # Default weak claims
    data.setdefault("suggestions", []) # Default suggestions
    data.setdefault("breakdown", {"technical": 0, "experience": 0, "education": 0}) # Default breakdown
    
    return data # Return formatted data
