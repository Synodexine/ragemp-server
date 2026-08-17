// Original file: C:/Users/worka/Desktop/server-files/_protobuf/common/user.proto

import type { Long } from '@grpc/proto-loader';

export interface User {
  'id'?: (number);
  'email'?: (string);
  'money'?: (number | string | Long);
}

export interface User__Output {
  'id'?: (number);
  'email'?: (string);
  'money'?: (Long);
}
