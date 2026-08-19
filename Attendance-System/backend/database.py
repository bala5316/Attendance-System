

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

db_url = "postgresql://postgres:Baladitya2006#@localhost:5432/student"
engine = create_engine(db_url)
SessionLocal = sessionmaker(autocommit = False,autoflush=False,bind=engine)