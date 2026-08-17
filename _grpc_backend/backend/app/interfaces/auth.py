from typing import Protocol

from domain.entities import CreateUserEntity, DatabaseUserInternalEntity, UpdateUserDataEntity



class IUserRepository(Protocol):
    async def get_by_email(self, email: str) -> DatabaseUserInternalEntity:
        ...

    async def get_by_id(self, user_id: int) -> DatabaseUserInternalEntity:
        ...

    async def create(self, create_data: CreateUserEntity) -> DatabaseUserInternalEntity:
        ...

    async def update_user_data(self, user_id: int, user_data: UpdateUserDataEntity) -> DatabaseUserInternalEntity:
        ...
