from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.core.config import settings
from app.database.database import engine, Base

# Import models
from app.models.user import User
from app.models.employee import Employee

# Import routers
from app.api.auth import router as auth_router
from app.api.employee import router as employee_router

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    debug=settings.DEBUG,
    version="1.0.0",
    description="Employee Management System API built with FastAPI and MySQL",
)

# -----------------------------
# CORS Configuration
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth_router)
app.include_router(employee_router)


@app.get("/", tags=["Home"])
def home():
    return {
        "success": True,
        "message": "Employee Management System API Running Successfully"
    }


@app.get("/health", tags=["Health"])
def health_check():
    return {
        "status": "OK"
    }


@app.get("/test-db", tags=["Database"])
def test_database():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "success": True,
            "message": "Database Connected Successfully"
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }