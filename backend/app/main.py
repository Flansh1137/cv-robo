from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
import os

app = FastAPI(
    title="CV Robo API",
    description="AI-Powered Resume Analysis Platform",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers
from app.routes.auth import router as auth_router
from app.routes.resume import router as resume_router
from app.routes.jobs import router as jobs_router
from app.routes.dashboard import router as dashboard_router

app.include_router(auth_router, prefix="/api/auth", tags=["authentication"])
app.include_router(resume_router, prefix="/api/resume", tags=["resume"])
app.include_router(jobs_router, prefix="/api/jobs", tags=["jobs"])
app.include_router(dashboard_router, prefix="/api/dashboard", tags=["dashboard"])

@app.get("/")
async def root():
    return {"message": "CV Robo API is running!", "status": "success"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.get("/test-db")
async def test_database():
    """Test database connection and tables"""
    try:
        conn = sqlite3.connect('cv_robo.db')
        cursor = conn.cursor()
        
        # Check if tables exist
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = [table[0] for table in cursor.fetchall()]
        
        # Check users table
        cursor.execute("SELECT COUNT(*) FROM users")
        user_count = cursor.fetchone()[0]
        
        # Check jobs table
        cursor.execute("SELECT COUNT(*) FROM jobs")
        job_count = cursor.fetchone()[0]
        
        conn.close()
        
        return {
            "status": "success",
            "tables": tables,
            "user_count": user_count,
            "job_count": job_count,
            "message": f"Database has {len(tables)} tables: {', '.join(tables)}"
        }
        
    except Exception as e:
        return {
            "status": "error",
            "message": f"Database error: {str(e)}",
            "tables": []
        }

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting CV Robo API Server...")
    print("📡 Server will run on: http://localhost:8000")
    print("📊 API Documentation: http://localhost:8000/docs")
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)