from pydantic import BaseModel

class student(BaseModel):
    rollno : int
    name : str
    days : int 
