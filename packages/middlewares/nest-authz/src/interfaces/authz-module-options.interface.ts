/**
 * Derived from nest-authz v2.17.0, commit
 * 8cb1097dff90e4585670db49fcec74bc69ad982b
 * (https://github.com/apache/casbin-nest-authz).
 * Copyright (c) 2019 Mingkai Guo. Modifications for the Apache Casbin
 * node-extensions distribution: Copyright (c) 2019-2026 The casbin Authors
 * and contributors. Licensed under the MIT License; see LICENSE for the
 * full text.
 */

import {
  ExecutionContext,
  Provider,
  DynamicModule,
  ForwardReference,
  Type
} from '@nestjs/common';
import { AuthUser, BatchApproval } from '../types';
import { ResourceFromContextFn } from './permission.interface';

export interface AuthZModuleOptions<T = any> {
  model?: string;
  policy?: string | Promise<T>;
  enablePossession?: boolean;
  userFromContext: (context: ExecutionContext) => AuthUser;
  resourceFromContext?: ResourceFromContextFn;
  batchApproval?: BatchApproval;
  enforcerProvider?: Provider<any>;
  /**
   * Optional list of imported modules that export the providers which are
   * required in this module.
   */
  imports?: Array<
    Type<any> | DynamicModule | Promise<DynamicModule> | ForwardReference
  >;
}
