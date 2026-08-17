import bcrypt
from kink import inject

from app.dto import GetUserDataDTO
from app.interfaces.auth import IUserRepository
from domain.entities import DatabaseUserEntity
from domain.exceptions import app as app_exceptions, db as db_exceptions


@inject
class GetUserDataUseCase():
    def __init__(self, user_repository: IUserRepository):
        self._user_repository = user_repository

    async def execute(self, dto: GetUserDataDTO) -> DatabaseUserEntity:
        try:
            user = await self._user_repository.get_by_id(dto.user_id)
            return DatabaseUserEntity(
                **user.model_dump()
            )
        except db_exceptions.NotFoundException:
            raise app_exceptions.UserNotFoundException(
                user_id=dto.user_id
            )
