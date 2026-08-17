// Original file: C:/Users/worka/Desktop/server-files/_protobuf/auth.proto

import type { User as _common_User, User__Output as _common_User__Output } from '../common/User';

export interface AuthResponse {
  'success'?: (boolean);
  'message'?: (string);
  'error_message'?: (string);
  'user'?: (_common_User | null);
}

export interface AuthResponse__Output {
  'success'?: (boolean);
  'message'?: (string);
  'error_message'?: (string);
  'user'?: (_common_User__Output);
}
