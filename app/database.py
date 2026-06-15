from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# SQLite database (simple for student projects)
DATABASE_URL = "sqlite:///./flags.db"

# Create engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for models
Base = declarative_base()

# ✅ THIS is the function your error is asking for
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()