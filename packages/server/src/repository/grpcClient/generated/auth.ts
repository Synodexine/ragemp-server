import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';

import type { AuthResponse as _auth_AuthResponse, AuthResponse__Output as _auth_AuthResponse__Output } from './auth/AuthResponse';
import type { AuthServiceClient as _auth_AuthServiceClient, AuthServiceDefinition as _auth_AuthServiceDefinition } from './auth/AuthService';
import type { LoginRequest as _auth_LoginRequest, LoginRequest__Output as _auth_LoginRequest__Output } from './auth/LoginRequest';
import type { RegisterRequest as _auth_RegisterRequest, RegisterRequest__Output as _auth_RegisterRequest__Output } from './auth/RegisterRequest';
import type { User as _common_User, User__Output as _common_User__Output } from './common/User';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  auth: {
    AuthResponse: MessageTypeDefinition<_auth_AuthResponse, _auth_AuthResponse__Output>
    AuthService: SubtypeConstructor<typeof grpc.Client, _auth_AuthServiceClient> & { service: _auth_AuthServiceDefinition }
    LoginRequest: MessageTypeDefinition<_auth_LoginRequest, _auth_LoginRequest__Output>
    RegisterRequest: MessageTypeDefinition<_auth_RegisterRequest, _auth_RegisterRequest__Output>
  }
  common: {
    User: MessageTypeDefinition<_common_User, _common_User__Output>
  }
}

