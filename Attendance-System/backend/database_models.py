
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column,Integer,String,Float

Base = declarative_base()

class student(Base):

    __tablename__ = "student"
    rollno = Column(Integer,primary_key=True,index=True)
    name = Column(String)
    days = Column(Integer) 