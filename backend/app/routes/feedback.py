from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.config.database import get_db_connection

router = APIRouter()

class FeedbackRequest(BaseModel):
    rating: int
    comments: str
    category: str

@router.post("/submit")
async def submit_feedback(feedback: FeedbackRequest):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            rating INTEGER,
            comments TEXT,
            category TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute(
        "INSERT INTO feedback (rating, comments, category) VALUES (?, ?, ?)",
        (feedback.rating, feedback.comments, feedback.category)
    )
    
    conn.commit()
    conn.close()
    
    return {"message": "Feedback submitted successfully"}

@router.get("/stats")
async def get_feedback_stats():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT 
            COUNT(*) as total_feedback,
            AVG(rating) as average_rating,
            category
        FROM feedback 
        GROUP BY category
    ''')
    
    stats = cursor.fetchall()
    conn.close()
    
    return {
        "total_feedback": len(stats),
        "average_rating": round(stats[0]['average_rating'] if stats else 0, 1),
        "categories": [dict(row) for row in stats]
    }