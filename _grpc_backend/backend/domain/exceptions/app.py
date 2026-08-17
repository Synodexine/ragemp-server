from domain.exceptions.base import BaseException


class DataValidationException(BaseException):
    def __init__(self, message: str | None, fields: dict) -> None:
        super().__init__(
            message=f"Неверный формат переданных данных",
            details=fields
        )


class UserAlreadyExistsException(BaseException):
    def __init__(self, message: str | None, email: str) -> None:
        super().__init__(
            message=message,
            details={
                "email": email,
            }
        )


class InvalidCredentialsException(BaseException):
    def __init__(self, message: str | None, email: str) -> None:
        super().__init__(
            message=message,
            details={
                "email": email,
            }
        )


class UserNotFoundException(BaseException):
    def __init__(self, message: str | None = None, user_id: int = 0) -> None:
        super().__init__(
            message=f"Пользователь с id `{user_id}` не найден",
            details={
                "user_id": user_id,
            }
        )


class InsufficientBalanceException(BaseException):
    def __init__(self, message: str | None = None, user_id: int = 0) -> None:
        super().__init__(
            message=f"Недостаточно средств",
            details={
                "user_id": user_id,
            }
        )
