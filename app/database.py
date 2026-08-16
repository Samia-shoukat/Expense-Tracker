from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.config import settings

engine = create_engine(settings.DATABASE_URL)

# SessionLocal = har request ke liye naya session banata hai
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base = saare model classes isi se inherit karenge
Base = declarative_base()


def get_db():
    """FastAPI dependency: request ko DB session deta hai, phir band kar deta hai."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()