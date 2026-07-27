from sqlalchemy.orm import Session

from app.models.user import User
from app.core.security import (
    hash_password,
    verify_password,
)


class AuthService:

    @staticmethod
    def get_user_by_username(
        db: Session,
        username: str
    ):
        return (
            db.query(User)
            .filter(User.username == username)
            .first()
        )

    @staticmethod
    def create_user(
        db: Session,
        username: str,
        password: str
    ):

        existing_user = AuthService.get_user_by_username(
            db,
            username
        )

        if existing_user:
            raise ValueError("Username already exists")

        user = User(
            username=username,
            password=hash_password(password)
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        return user

    @staticmethod
    def authenticate_user(
        db: Session,
        username: str,
        password: str
    ):

        user = AuthService.get_user_by_username(
            db,
            username
        )

        if not user:
            return None

        if not verify_password(
            password,
            user.password
        ):
            return None

        return user