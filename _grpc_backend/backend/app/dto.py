from dataclasses import dataclass


@dataclass
class LoginDTO:
    email: str
    password: str


@dataclass
class RegisterDTO:
    email: str
    password: str


@dataclass
class AffectMoneyDTO:
    user_id: int
    amount: int


@dataclass 
class GetUserDataDTO:
    user_id: int
