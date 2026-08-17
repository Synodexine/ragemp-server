// Original file: C:/Users/worka/Desktop/server-files/_protobuf/player_data.proto

import type { User as _common_User, User__Output as _common_User__Output } from '../common/User';

export interface PlayerDataResponse {
  'success'?: (boolean);
  'user'?: (_common_User | null);
  'error_message'?: (string);
}

export interface PlayerDataResponse__Output {
  'success'?: (boolean);
  'user'?: (_common_User__Output);
  'error_message'?: (string);
}
