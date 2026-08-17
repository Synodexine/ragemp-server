import bcrypt
from kink import inject

from app.dto import AffectMoneyDTO
from app.interfaces.auth import IUserRepository
from domain.entities import DatabaseUserEntity, UpdateUserDataEntity
from domain.exceptions import app as app_exceptions, db as db_exceptions


@inject
class AffectMoneyUseCase():
    def __init__(self, user_repository: IUserRepository):
        self._user_repository = user_repository

    async def execute(self, dto: AffectMoneyDTO) -> DatabaseUserEntity:
        try:
            user = await self._user_repository.get_by_id(dto.user_id)
            expected_amount = user.money + dto.amount
            if expected_amount >= 0:
                await self._user_repository.update_user_data(
                    user_id=dto.user_id,
                    user_data=UpdateUserDataEntity(
                        money=expected_amount
                    )
                )
                user.money = expected_amount
                return DatabaseUserEntity(
                    **user.model_dump()
                )
            raise app_exceptions.InsufficientBalanceException(
                user_id=user.id
            )
        except db_exceptions.NotFoundException:
            raise app_exceptions.UserNotFoundException(
                user_id=dto.user_id
            )
