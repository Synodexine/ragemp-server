from datetime import datetime

from pydantic import BaseModel, Field


class LoginUserEntity(BaseModel):
    email: str = Field(max_length=512)
    password: str = Field(max_length=1024)


class RegisterUserEntity(BaseModel):
    email: str = Field(max_length=512)
    password: str = Field(max_length=1024)


class CreateUserEntity(BaseModel):
    email: str = Field(max_length=512)
    password_hash: str = Field(max_length=1024)


class UpdateUserDataEntity(BaseModel):
    money: int = Field()


class DatabaseUserEntity(BaseModel):
    id: int = Field()
    email: str = Field()
    money: int = Field()
    created_at: datetime = Field()


class DatabaseUserInternalEntity(DatabaseUserEntity):
    password_hash: str = Field()
