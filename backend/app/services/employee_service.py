from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.employee import Employee


class EmployeeService:

    @staticmethod
    def create(db: Session, data):

        existing_email = db.query(Employee).filter(
            Employee.email == data.email
        ).first()

        if existing_email:
            raise HTTPException(
                status_code=400,
                detail="Email already exists."
            )

        existing_employee = db.query(Employee).filter(
            Employee.employee_id == data.employee_id
        ).first()

        if existing_employee:
            raise HTTPException(
                status_code=400,
                detail="Employee ID already exists."
            )

        employee = Employee(**data.model_dump())

        db.add(employee)
        db.commit()
        db.refresh(employee)

        return employee

    @staticmethod
    def get_all(db: Session):
        return db.query(Employee).all()

    @staticmethod
    def get_by_id(db: Session, employee_id: int):

        employee = db.query(Employee).filter(
            Employee.id == employee_id
        ).first()

        if not employee:
            raise HTTPException(
                status_code=404,
                detail="Employee not found."
            )

        return employee

    @staticmethod
    def update(db: Session, employee_id: int, data):

        employee = db.query(Employee).filter(
            Employee.id == employee_id
        ).first()

        if not employee:
            raise HTTPException(
                status_code=404,
                detail="Employee not found."
            )

        duplicate_email = db.query(Employee).filter(
            Employee.email == data.email,
            Employee.id != employee_id
        ).first()

        if duplicate_email:
            raise HTTPException(
                status_code=400,
                detail="Email already exists."
            )

        duplicate_employee = db.query(Employee).filter(
            Employee.employee_id == data.employee_id,
            Employee.id != employee_id
        ).first()

        if duplicate_employee:
            raise HTTPException(
                status_code=400,
                detail="Employee ID already exists."
            )

        for key, value in data.model_dump().items():
            setattr(employee, key, value)

        db.commit()
        db.refresh(employee)

        return employee

    @staticmethod
    def delete(db: Session, employee_id: int):

        employee = db.query(Employee).filter(
            Employee.id == employee_id
        ).first()

        if not employee:
            raise HTTPException(
                status_code=404,
                detail="Employee not found."
            )

        db.delete(employee)
        db.commit()

        return {
            "message": "Employee deleted successfully."
        }