from kink import di
from app.interfaces.auth import IUserRepository
from infrastructure.repositories.user import UserRepository

def register_di():
    di[IUserRepository] = lambda _di: UserRepository()
