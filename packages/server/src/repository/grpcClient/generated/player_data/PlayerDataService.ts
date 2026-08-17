// Original file: C:/Users/worka/Desktop/server-files/_protobuf/player_data.proto

import type * as grpc from '@grpc/grpc-js'
import type { MethodDefinition } from '@grpc/proto-loader'
import type { AffectMoneyRequest as _player_data_AffectMoneyRequest, AffectMoneyRequest__Output as _player_data_AffectMoneyRequest__Output } from '../player_data/AffectMoneyRequest';
import type { GetPlayerDataRequest as _player_data_GetPlayerDataRequest, GetPlayerDataRequest__Output as _player_data_GetPlayerDataRequest__Output } from '../player_data/GetPlayerDataRequest';
import type { PlayerDataResponse as _player_data_PlayerDataResponse, PlayerDataResponse__Output as _player_data_PlayerDataResponse__Output } from '../player_data/PlayerDataResponse';

export interface PlayerDataServiceClient extends grpc.Client {
  AffectMoney(argument: _player_data_AffectMoneyRequest, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  AffectMoney(argument: _player_data_AffectMoneyRequest, metadata: grpc.Metadata, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  AffectMoney(argument: _player_data_AffectMoneyRequest, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  AffectMoney(argument: _player_data_AffectMoneyRequest, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  affectMoney(argument: _player_data_AffectMoneyRequest, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  affectMoney(argument: _player_data_AffectMoneyRequest, metadata: grpc.Metadata, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  affectMoney(argument: _player_data_AffectMoneyRequest, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  affectMoney(argument: _player_data_AffectMoneyRequest, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  
  GetPlayerData(argument: _player_data_GetPlayerDataRequest, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  GetPlayerData(argument: _player_data_GetPlayerDataRequest, metadata: grpc.Metadata, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  GetPlayerData(argument: _player_data_GetPlayerDataRequest, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  GetPlayerData(argument: _player_data_GetPlayerDataRequest, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  getPlayerData(argument: _player_data_GetPlayerDataRequest, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  getPlayerData(argument: _player_data_GetPlayerDataRequest, metadata: grpc.Metadata, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  getPlayerData(argument: _player_data_GetPlayerDataRequest, options: grpc.CallOptions, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  getPlayerData(argument: _player_data_GetPlayerDataRequest, callback: grpc.requestCallback<_player_data_PlayerDataResponse__Output>): grpc.ClientUnaryCall;
  
}

export interface PlayerDataServiceHandlers extends grpc.UntypedServiceImplementation {
  AffectMoney: grpc.handleUnaryCall<_player_data_AffectMoneyRequest__Output, _player_data_PlayerDataResponse>;
  
  GetPlayerData: grpc.handleUnaryCall<_player_data_GetPlayerDataRequest__Output, _player_data_PlayerDataResponse>;
  
}

export interface PlayerDataServiceDefinition extends grpc.ServiceDefinition {
  AffectMoney: MethodDefinition<_player_data_AffectMoneyRequest, _player_data_PlayerDataResponse, _player_data_AffectMoneyRequest__Output, _player_data_PlayerDataResponse__Output>
  GetPlayerData: MethodDefinition<_player_data_GetPlayerDataRequest, _player_data_PlayerDataResponse, _player_data_GetPlayerDataRequest__Output, _player_data_PlayerDataResponse__Output>
}
