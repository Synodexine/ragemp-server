from api.rpc import (
    auth,
    player_data,
)

def register_rpc_services(server):
    auth.auth_pb2_grpc.add_AuthServiceServicer_to_server(
        servicer=auth.AuthService(),
        server=server,
    )
    player_data.player_data_pb2_grpc.add_PlayerDataServiceServicer_to_server(
        servicer=player_data.PlayerDataService(),
        server=server,
    )
