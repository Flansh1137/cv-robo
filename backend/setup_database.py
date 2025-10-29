import sqlite3
import os

def setup_database():
    """Create database and tables"""
    print("🔄 Setting up database...")
    
    # Remove old database file if it exists
    if os.path.exists('cv_robo.db'):
        os.remove('cv_robo.db')
        print("🗑️  Removed old database file")
    
    # Create new database
    conn = sqlite3.connect('cv_robo.db')
    cursor = conn.cursor()
    
    # Create users table
    cursor.execute('''
        CREATE TABLE users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    print("✅ Created users table")
    
    # Create resume_analyses table
    cursor.execute('''
        CREATE TABLE resume_analyses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            filename TEXT,
            job_role TEXT,
            analysis_type TEXT,
            score INTEGER,
            analysis_data TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    print("✅ Created resume_analyses table")
    
    # Create jobs table
    cursor.execute('''
        CREATE TABLE jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            company TEXT,
            location TEXT,
            description TEXT,
            salary TEXT,
            posted_date TEXT
        )
    ''')
    print("✅ Created jobs table")
    
    # Insert sample jobs
    cursor.execute('''
        INSERT INTO jobs (title, company, location, description, salary, posted_date)
        VALUES 
        ('Software Engineer', 'Tech Corp', 'Remote', 'Looking for software engineer with Python skills.', '$80,000 - $120,000', '2024-01-15'),
        ('Data Scientist', 'Data Insights', 'New York, NY', 'Join our data science team.', '$90,000 - $130,000', '2024-01-14'),
        ('Web Developer', 'Web Solutions', 'San Francisco, CA', 'Frontend developer needed.', '$75,000 - $110,000', '2024-01-13')
    ''')
    print("✅ Added sample jobs")
    
    conn.commit()
    conn.close()
    print("🎉 Database setup completed successfully!")
    print("📊 Database file: cv_robo.db")

if __name__ == "__main__":
    setup_database()