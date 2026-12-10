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
  AuthActionVerb,
  AuthPossession,
  CustomAuthActionVerb,
  AuthResource,
  BatchApproval
} from '../types';
import { ExecutionContext } from '@nestjs/common';

export interface Permission {
  resource: AuthResource;
  action: AuthActionVerb | CustomAuthActionVerb;
  possession?: AuthPossession;
  isOwn?: (ctx: ExecutionContext) => boolean;
  resourceFromContext?: boolean | ResourceFromContextFn;
  batchApproval?: BatchApproval;
}

export type PermissionData = Omit<Permission, 'requestFromContext' | 'isOwn'>;
export type ResourceFromContextFn = (
  context: ExecutionContext,
  permission: PermissionData
) => AuthResource | AuthResource[];
