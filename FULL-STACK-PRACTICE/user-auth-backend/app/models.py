from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Annotated
from datetime import date

class SignupModel(BaseModel):
    first_name: Annotated[str, Field(min_length=2, max_length=50)]
    last_name: Annotated[str, Field(min_length=2, max_length=50)]
    email: EmailStr
    password: Annotated[str, Field(min_length=6, max_length=50)]
    phone: Annotated[str, Field(min_length=10, max_length=20)]
    gender: Annotated[str, Field(min_length=4, max_length=10)]
    date_of_birth: date
    address: Annotated[str, Field(min_length=5, max_length=255)]
    city: Annotated[str, Field(min_length=2, max_length=50)]
    state: Annotated[str, Field(min_length=2, max_length=50)]
    country: Annotated[str, Field(min_length=2, max_length=50)]
    postal_code: Annotated[str, Field(min_length=3, max_length=10)]

    @field_validator("gender")
    @classmethod
    def validate_gender(cls, value):
        allowed = ["Male", "Female", "Other"]
        if value not in allowed:
            raise ValueError("Gender must be Male, Female, or Other.")
        return value

    @field_validator("date_of_birth")
    @classmethod
    def validate_dob(cls, value):
        if value > date.today():
            raise ValueError("Date of birth cannot be in the future.")
        return value


class LoginModel(BaseModel):
    email: EmailStr
    password: Annotated[str, Field(min_length=6, max_length=50)]
