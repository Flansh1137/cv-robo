from fastapi import APIRouter
from app.config.database import get_db_connection

router = APIRouter()

@router.get("/search")
async def search_jobs(keywords: str = "", location: str = ""):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Build query based on filters
    query = "SELECT * FROM jobs WHERE 1=1"
    params = []
    
    if keywords:
        query += " AND (title LIKE ? OR description LIKE ? OR company LIKE ?)"
        params.extend([f'%{keywords}%', f'%{keywords}%', f'%{keywords}%'])
    
    if location:
        query += " AND location LIKE ?"
        params.append(f'%{location}%')
    
    cursor.execute(query, params)
    jobs = cursor.fetchall()
    conn.close()
    
    return {
        "jobs": [
            {
                "id": job['id'],
                "title": job['title'],
                "company": job['company'],
                "location": job['location'],
                "description": job['description'],
                "salary": job['salary'],
                "posted_date": job['posted_date']
            }
            for job in jobs
        ],
        "total": len(jobs)
    }