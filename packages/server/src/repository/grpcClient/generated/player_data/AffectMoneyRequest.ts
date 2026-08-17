// Original file: C:/Users/worka/Desktop/server-files/_protobuf/player_data.proto

import type { Long } from '@grpc/proto-loader';

export interface AffectMoneyRequest {
  'player_id'?: (number);
  'amount'?: (number | string | Long);
}

export interface AffectMoneyRequest__Output {
  'player_id'?: (number);
  'amount'?: (Long);
}
