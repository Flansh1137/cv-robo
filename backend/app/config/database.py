import sqlite3

def get_db_connection():
    """Get SQLite database connection"""
    conn = sqlite3.connect('cv_robo.db')
    conn.row_factory = sqlite3.Row
    return conn