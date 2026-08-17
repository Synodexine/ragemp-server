import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';

import type { User as _common_User, User__Output as _common_User__Output } from './common/User';
import type { AffectMoneyRequest as _player_data_AffectMoneyRequest, AffectMoneyRequest__Output as _player_data_AffectMoneyRequest__Output } from './player_data/AffectMoneyRequest';
import type { GetPlayerDataRequest as _player_data_GetPlayerDataRequest, GetPlayerDataRequest__Output as _player_data_GetPlayerDataRequest__Output } from './player_data/GetPlayerDataRequest';
import type { PlayerDataResponse as _player_data_PlayerDataResponse, PlayerDataResponse__Output as _player_data_PlayerDataResponse__Output } from './player_data/PlayerDataResponse';
import type { PlayerDataServiceClient as _player_data_PlayerDataServiceClient, PlayerDataServiceDefinition as _player_data_PlayerDataServiceDefinition } from './player_data/PlayerDataService';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  common: {
    User: MessageTypeDefinition<_common_User, _common_User__Output>
  }
  player_data: {
    AffectMoneyRequest: MessageTypeDefinition<_player_data_AffectMoneyRequest, _player_data_AffectMoneyRequest__Output>
    GetPlayerDataRequest: MessageTypeDefinition<_player_data_GetPlayerDataRequest, _player_data_GetPlayerDataRequest__Output>
    PlayerDataResponse: MessageTypeDefinition<_player_data_PlayerDataResponse, _player_data_PlayerDataResponse__Output>
    PlayerDataService: SubtypeConstructor<typeof grpc.Client, _player_data_PlayerDataServiceClient> & { service: _player_data_PlayerDataServiceDefinition }
  }
}

