import bcrypt
from kink import inject

from app.dto import LoginDTO
from app.interfaces.auth import IUserRepository
from domain.entities import DatabaseUserEntity
from domain.exceptions import app as app_exceptions, db as db_exceptions


@inject
class LoginUseCase():
    def __init__(self, user_repository: IUserRepository):
        self._user_repository = user_repository

    async def execute(self, dto: LoginDTO) -> DatabaseUserEntity:
        wrong_creds_exception = app_exceptions.InvalidCredentialsException(
            "Неверно введены учётные данные",
            email=dto.email
        )
        try:
            user = await self._user_repository.get_by_email(dto.email)
        except db_exceptions.NotFoundException:
            raise wrong_creds_exception
        if user and bcrypt.checkpw(dto.password.encode(), user.password_hash.encode()):
            return DatabaseUserEntity(
                **user.model_dump()
            )
        else:
            raise wrong_creds_exception
