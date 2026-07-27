from datetime import date

from pydantic import (
    BaseModel,
    EmailStr,
    Field,
    field_validator,
    ConfigDict
)


class EmployeeBase(BaseModel):
    employee_id: str = Field(..., min_length=1, max_length=20)
    full_name: str = Field(..., min_length=2, max_length=200)
    email: EmailStr
    phone: str
    department: str
    designation: str
    salary: float = Field(..., gt=0)
    joining_date: date

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value):
        if not value.isdigit():
            raise ValueError("Phone number must contain only digits")

        if len(value) != 10:
            raise ValueError("Phone number must be exactly 10 digits")

        return value


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(EmployeeBase):
    pass


class EmployeeResponse(EmployeeBase):
    id: int

    model_config = ConfigDict(from_attributes=True)