from common import user_pb2 as _user_pb2
from google.protobuf import descriptor as _descriptor
from google.protobuf import message as _message
from collections.abc import Mapping as _Mapping
from typing import ClassVar as _ClassVar, Optional as _Optional, Union as _Union

DESCRIPTOR: _descriptor.FileDescriptor

class AffectMoneyRequest(_message.Message):
    __slots__ = ("player_id", "amount")
    PLAYER_ID_FIELD_NUMBER: _ClassVar[int]
    AMOUNT_FIELD_NUMBER: _ClassVar[int]
    player_id: int
    amount: int
    def __init__(self, player_id: _Optional[int] = ..., amount: _Optional[int] = ...) -> None: ...

class GetPlayerDataRequest(_message.Message):
    __slots__ = ("player_id",)
    PLAYER_ID_FIELD_NUMBER: _ClassVar[int]
    player_id: int
    def __init__(self, player_id: _Optional[int] = ...) -> None: ...

class PlayerDataResponse(_message.Message):
    __slots__ = ("success", "user", "error_message")
    SUCCESS_FIELD_NUMBER: _ClassVar[int]
    USER_FIELD_NUMBER: _ClassVar[int]
    ERROR_MESSAGE_FIELD_NUMBER: _ClassVar[int]
    success: bool
    user: _user_pb2.User
    error_message: str
    def __init__(self, success: _Optional[bool] = ..., user: _Optional[_Union[_user_pb2.User, _Mapping]] = ..., error_message: _Optional[str] = ...) -> None: ...
