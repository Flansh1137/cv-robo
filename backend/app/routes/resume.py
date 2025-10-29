from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import os
import tempfile
from typing import Optional

router = APIRouter()

# Your existing job roles configuration
JOB_ROLES = {
    "Technology": {
        "Software Engineer": {
            "description": "Develop and maintain software applications",
            "required_skills": ["Python", "JavaScript", "SQL", "Git", "REST APIs"]
        },
        "Data Scientist": {
            "description": "Analyze and interpret complex data",
            "required_skills": ["Python", "Machine Learning", "SQL", "Statistics", "Pandas"]
        },
        "Web Developer": {
            "description": "Build and maintain websites and web applications",
            "required_skills": ["HTML", "CSS", "JavaScript", "React", "Node.js"]
        }
    },
    "Business": {
        "Business Analyst": {
            "description": "Analyze business processes and requirements",
            "required_skills": ["Requirements Gathering", "Process Modeling", "SQL", "Analytics"]
        }
    }
}

@router.get("/job-roles")
async def get_job_roles():
    return JOB_ROLES

@router.post("/analyze/standard")
async def analyze_standard(
    file: UploadFile = File(...),
    job_role: str = Form(...),
    job_category: str = Form(...)
):
    # Validate file type
    if not file.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported")
    
    # Create temp file
    with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(file.filename)[1]) as temp_file:
        content = await file.read()
        temp_file.write(content)
        temp_path = temp_file.name
    
    try:
        # Simple analysis - replace with your actual analysis logic
        analysis_result = {
            "ats_score": 78,
            "keyword_match": {
                "score": 75,
                "missing_skills": ["Python", "Machine Learning"],
                "matched_skills": ["SQL", "Data Analysis"]
            },
            "format_score": 82,
            "section_score": 79,
            "suggestions": [
                "Add more quantifiable achievements",
                "Include relevant keywords from job description",
                "Improve professional summary"
            ],
            "document_type": "resume"
        }
        
        return {
            "analysis": analysis_result,
            "courses": [
                ["Python Mastery", "https://example.com/python"],
                ["Machine Learning Fundamentals", "https://example.com/ml"]
            ]
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")
    finally:
        # Clean up temp file
        if os.path.exists(temp_path):
            os.remove(temp_path)

@router.post("/analyze/ai")
async def analyze_ai(
    file: UploadFile = File(...),
    job_role: str = Form(...),
    custom_job_description: Optional[str] = Form("")
):
    # AI analysis - you can integrate your Gemini AI here
    analysis_result = {
        "resume_score": 82,
        "ats_score": 79,
        "analysis": "## Overall Assessment\n\nYour resume shows strong technical skills but could benefit from more quantifiable achievements. The formatting is clean and professional.\n\n## Key Strengths\n- Good technical skills section\n- Clear work experience timeline\n- Professional layout\n\n## Areas for Improvement\n- Add more metrics and numbers to quantify achievements\n- Include more relevant keywords from the job description\n- Expand on project descriptions",
        "strengths": ["Good technical skills", "Relevant experience", "Clean formatting"],
        "weaknesses": ["Lack of metrics", "Could use more keywords"],
        "model_used": "Google Gemini"
    }
    
    return {
        "analysis": analysis_result,
        "used_custom_job_desc": bool(custom_job_description)
    }