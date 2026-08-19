from fastapi import Depends,FastAPI
from Student import student
from database import SessionLocal,engine
import database_models
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


database_models.Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



@app.get("/")
def home():
    return "Welcome..!!"

@app.get("/allStudents")
def show_students(db: Session = Depends(get_db)):
    db_students = db.query(database_models.student).all()
    return db_students

@app.get("/getStudent")
def get_student_by_id(id:int, db: Session = Depends(get_db)):
    db_students = db.query(database_models.student).filter(database_models.student.rollno == id).first()
    if db_students:
        return db_students
    return "Student not found"

@app.post("/addStudent")
def add_student(st:student,db: Session = Depends(get_db)):
    db.add(database_models.student(**st.model_dump()))
    db.commit()
    return st

@app.post("/updateDays")
def update_days(id:int,days:int, db: Session = Depends(get_db)):
    db_students = db.query(database_models.student).filter(database_models.student.rollno == id).first()
    if db_students:
        db_students.days = days
        db.commit()
        return "Student updated"
    return "Student not found"

@app.delete("/deleteStudent")
def delete_student(id:int, db: Session = Depends(get_db)):
    db_students = db.query(database_models.student).filter(database_models.student.rollno == id).first()
    if db_students:
        db.delete(db_students)
        db.commit()
        return "Student Deleted"
    return "Student not found"
