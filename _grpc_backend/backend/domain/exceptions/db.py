from domain.exceptions.base import BaseException


class NotFoundException(BaseException):
    def __init__(self, message: str | None = None, **kwargs) -> None:
        super().__init__(
            message=message,
            details=kwargs,
        )
