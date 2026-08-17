import grpc

from api.rpc.protobuf import player_data_pb2, player_data_pb2_grpc
from app.use_cases import affect_money, get_user_data
from app.dto import AffectMoneyDTO, GetUserDataDTO
from domain.exceptions.base import BaseException


class PlayerDataService(player_data_pb2_grpc.PlayerDataServiceServicer):
    async def AffectMoney(
        self,
        request: player_data_pb2.AffectMoneyRequest,
        context: grpc.aio.ServicerContext
    ) -> player_data_pb2.PlayerDataResponse:
        try:
            user = await affect_money.AffectMoneyUseCase().execute(
                AffectMoneyDTO(
                    user_id=request.player_id,
                    amount=request.amount,
                )
            )
            return player_data_pb2.PlayerDataResponse(success=True, user=user.model_dump(exclude=("created_at")))
        except BaseException as e:
            return player_data_pb2.PlayerDataResponse(success=False, error_message=e.message)
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(str(e))

    async def GetPlayerData(
        self,
        request: player_data_pb2.GetPlayerDataRequest,
        context: grpc.aio.ServicerContext
    ) -> player_data_pb2.PlayerDataResponse:
        try:
            user = await get_user_data.GetUserDataUseCase().execute(
                GetUserDataDTO(
                    user_id=request.player_id,
                )
            )
            return player_data_pb2.PlayerDataResponse(success=True, user=user.model_dump(exclude=("created_at")))
        except BaseException as e:
            return player_data_pb2.PlayerDataResponse(success=False, error_message=e.message)
        except Exception as e:
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(str(e))
