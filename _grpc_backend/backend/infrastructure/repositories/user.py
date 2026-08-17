from tortoise.exceptions import DoesNotExist

from app.interfaces.auth import IUserRepository
from domain.entities import CreateUserEntity, DatabaseUserInternalEntity, UpdateUserDataEntity
from domain.exceptions import db as db_exceptions
from infrastructure.db.models import User, UserPydantic


class UserRepository(IUserRepository):
    async def get_by_email(self, email: str) -> DatabaseUserInternalEntity:
        try:
            return await UserPydantic.from_tortoise_orm(
                await User.get(email=email)
            )
        except DoesNotExist:
            raise db_exceptions.NotFoundException(message="Пользователь не найден", email=email)
    
    async def get_by_id(self, user_id: int) -> DatabaseUserInternalEntity:
        try:
            return await UserPydantic.from_tortoise_orm(
                await User.get(id=user_id)
            )
        except DoesNotExist:
            raise db_exceptions.NotFoundException(message="Пользователь не найден", user_id=user_id)
        
    async def update_user_data(self, user_id: int, user_data: UpdateUserDataEntity) -> DatabaseUserInternalEntity:
        update_dict = user_data.model_dump()
        updated_count = await User.filter(id=user_id).update(**update_dict)
        if not updated_count:
            raise db_exceptions.NotFoundException(message="Пользователь не найден", user_id=user_id)
        updated_user = await User.get(id=user_id)
        return await UserPydantic.from_tortoise_orm(updated_user)
    
    async def create(self, user_data: CreateUserEntity) -> DatabaseUserInternalEntity:
        return await UserPydantic.from_tortoise_orm(
            await User.create(**user_data.model_dump())
        )
