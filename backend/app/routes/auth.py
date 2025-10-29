from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import sqlite3
import hashlib

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    email: str
    password: str

def get_db_connection():
    """Get database connection"""
    try:
        conn = sqlite3.connect('cv_robo.db')
        conn.row_factory = sqlite3.Row
        return conn
    except Exception as e:
        print(f"❌ Database connection failed: {e}")
        raise

def hash_password(password: str) -> str:
    """Simple password hashing using SHA-256"""
    return hashlib.sha256(password.encode()).hexdigest()

@router.post("/register")
async def register(register_data: RegisterRequest):
    print(f"📝 Registration attempt for: {register_data.email}")
    
    # Validate input
    if not register_data.email or not register_data.password:
        raise HTTPException(status_code=400, detail="Email and password are required")
    
    if len(register_data.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")
    
    conn = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check if user already exists
        cursor.execute("SELECT id FROM users WHERE email = ?", (register_data.email,))
        existing_user = cursor.fetchone()
        
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        # Create new user
        password_hash = hash_password(register_data.password)
        cursor.execute(
            "INSERT INTO users (email, password_hash) VALUES (?, ?)",
            (register_data.email, password_hash)
        )
        
        user_id = cursor.lastrowid
        conn.commit()
        
        print(f"✅ User registered successfully: {register_data.email} (ID: {user_id})")
        
        return {
            "success": True,
            "message": "User created successfully",
            "user_id": user_id
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Registration error: {e}")
        raise HTTPException(status_code=500, detail=f"Registration failed: {str(e)}")
    finally:
        if conn:
            conn.close()

@router.post("/login")
async def login(login_data: LoginRequest):
    print(f"🔐 Login attempt for: {login_data.email}")
    
    # Validate input
    if not login_data.email or not login_data.password:
        raise HTTPException(status_code=400, detail="Email and password are required")
    
    conn = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Find user
        cursor.execute(
            "SELECT id, email, password_hash FROM users WHERE email = ?", 
            (login_data.email,)
        )
        user = cursor.fetchone()
        
        if not user:
            print(f"❌ User not found: {login_data.email}")
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Verify password
        input_password_hash = hash_password(login_data.password)
        if user['password_hash'] != input_password_hash:
            print(f"❌ Invalid password for: {login_data.email}")
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Login successful
        print(f"✅ Login successful for: {login_data.email}")
        
        # Create a simple token (in real app, use JWT)
        token = f"user_{user['id']}_{hashlib.sha256(login_data.email.encode()).hexdigest()[:16]}"
        
        return {
            "success": True,
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": user['id'],
                "email": user['email']
            }
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Login error: {e}")
        raise HTTPException(status_code=500, detail=f"Login failed: {str(e)}")
    finally:
        if conn:
            conn.close()

@router.get("/test")
async def test_auth():
    return {"message": "Auth routes are working!"}