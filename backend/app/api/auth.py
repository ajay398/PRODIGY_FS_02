from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from fastapi.security import OAuth2PasswordRequestForm

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.auth import UserCreate

from app.services.auth_service import AuthService

from app.core.security import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/register")
def register(

    user: UserCreate,

    db: Session = Depends(get_db)

):

    AuthService.create_user(
        db,
        user.username,
        user.password
    )

    return {
        "message": "User Created Successfully"
    }


@router.post("/login")
def login(

    form_data: OAuth2PasswordRequestForm = Depends(),

    db: Session = Depends(get_db)

):

    user = AuthService.authenticate_user(

        db,

        form_data.username,

        form_data.password

    )

    if user is None:

        raise HTTPException(

            status_code=401,

            detail="Incorrect Username or Password"

        )

    access_token = create_access_token(

        {

            "sub": user.username

        }

    )

    return {

        "access_token": access_token,

        "token_type": "bearer"

    }