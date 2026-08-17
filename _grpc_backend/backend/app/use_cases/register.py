from bcrypt import gensalt, hashpw
from kink import inject
from pydantic import ValidationError

from app.dto import RegisterDTO
from app.interfaces.auth import IUserRepository
from infrastructure.repositories.user import UserRepository
from domain.entities import DatabaseUserEntity, CreateUserEntity
from domain.exceptions import app as app_exceptions, db as db_exceptions


@inject
class RegisterUseCase:
    def __init__(self, user_repository: IUserRepository):
        self._user_repository = user_repository

    async def execute(self, dto: RegisterDTO) -> DatabaseUserEntity:
        salt = gensalt(rounds=12)
        password_hash = hashpw(dto.password.encode(), salt)
        try:
            user_entity = CreateUserEntity(
                email=dto.email,
                password_hash=password_hash.decode(),
            )
        except ValidationError as e:
            raise app_exceptions.DataValidationException(message="Неверный формат учётных данных", fields=e.errors())

        try:
            user = await self._user_repository.get_by_email(user_entity.email)
        except db_exceptions.NotFoundException as e:            
            created_user = await self._user_repository.create(user_entity)
            
            return DatabaseUserEntity(
                **created_user.model_dump()
            )
        raise app_exceptions.UserAlreadyExistsException(message="Пользователь с введёнными учётными данными уже зарегистрирован", email=user_entity.email)
