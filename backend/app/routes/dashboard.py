from fastapi import APIRouter
from app.config.database import get_db_connection

router = APIRouter()

@router.get("/stats")
async def get_dashboard_stats():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Get total analyses and average score
    cursor.execute('''
        SELECT 
            COUNT(*) as total_analyses,
            AVG(score) as average_score
        FROM resume_analyses
    ''')
    
    stats = cursor.fetchone()
    conn.close()
    
    return {
        "total_analyses": stats['total_analyses'] or 0,
        "average_score": round(stats['average_score'] or 0, 1),
        "resumes_built": 0,
        "jobs_found": 0
    }

@router.get("/recent-analyses")
async def get_recent_analyses():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT filename, job_role, analysis_type, score, created_at
        FROM resume_analyses 
        ORDER BY created_at DESC 
        LIMIT 5
    ''')
    
    analyses = cursor.fetchall()
    conn.close()
    
    return [
        {
            "filename": analysis['filename'],
            "job_role": analysis['job_role'],
            "analysis_type": analysis['analysis_type'],
            "score": analysis['score'],
            "date": analysis['created_at']
        }
        for analysis in analyses
    ]