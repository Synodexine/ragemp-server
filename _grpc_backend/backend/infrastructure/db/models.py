from tortoise import Model, fields
from tortoise.contrib.pydantic import pydantic_model_creator


class User(Model):
    id = fields.IntField(pk=True)
    email = fields.CharField(max_length=512, unique=True)
    money = fields.IntField(default=0)
    password_hash = fields.CharField(max_length=1024)
    created_at = fields.DatetimeField(auto_now_add=True)

    def __str__(self):
        return self.email


UserPydantic = pydantic_model_creator(User, name="User")
