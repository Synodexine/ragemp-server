import grpc

from api.rpc.protobuf import auth_pb2, auth_pb2_grpc
from app.use_cases import login, register
from app.dto import LoginDTO, RegisterDTO
from domain.exceptions.base import BaseException


class AuthService(auth_pb2_grpc.AuthServiceServicer):
    async def Login(
        self,
        request: auth_pb2.LoginRequest,
        context: grpc.aio.ServicerContext,
    ) -> auth_pb2.AuthResponse:
        try:
            user = await login.LoginUseCase().execute(
                LoginDTO(
                    email=request.email,
                    password=request.password,
                )
            )
            return auth_pb2.AuthResponse(success=True, user=user.model_dump(exclude=("created_at")), message="", error_message="")
        except BaseException as e:
            return auth_pb2.AuthResponse(success=False, message="", error_message=e.message)
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(str(e))
    
    async def Register(
        self,
        request: auth_pb2.RegisterRequest,
        context: grpc.aio.ServicerContext,
    ) -> auth_pb2.AuthResponse:
        try:
            user = await register.RegisterUseCase().execute(
                RegisterDTO(
                    email=request.email,
                    password=request.password,
                )
            )
            return auth_pb2.AuthResponse(success=True, message="", user=user.model_dump(exclude=("created_at")), error_message="")
        except BaseException as e:
            return auth_pb2.AuthResponse(success=False, message="", error_message=e.message)
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(str(e))
