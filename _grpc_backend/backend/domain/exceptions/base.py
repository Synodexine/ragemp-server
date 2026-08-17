from typing import Any, Dict, Optional


class BaseException(Exception):    
    def __init__(
        self, 
        message: str | None, 
        details: Optional[Dict[str, Any]] = None
    ) -> None:
        self.message = message
        self.details = details or {}
        super().__init__(self.message)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "error": self.__class__.__name__,
            "message": self.message,
            "details": self.details
        }
    
    def __str__(self) -> str:
        details_mapped = ", ".join([f"{k}={v}" for k, v in self.details.items()]) if self.details else ""
        return f"{self.__class__.__name__}. {self.message}. {details_mapped}"
