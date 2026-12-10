/**
 * Derived from nest-authz v2.17.0, commit
 * 8cb1097dff90e4585670db49fcec74bc69ad982b
 * (https://github.com/apache/casbin-nest-authz).
 * Copyright (c) 2019 Mingkai Guo. Modifications for the Apache Casbin
 * node-extensions distribution: Copyright (c) 2019-2026 The casbin Authors
 * and contributors. Licensed under the MIT License; see LICENSE for the
 * full text.
 */

import { SetMetadata } from '@nestjs/common';
import { Permission, PermissionData } from '../interfaces/permission.interface';
import { PERMISSIONS_METADATA } from '../authz.constants';
import { ExecutionContext } from '@nestjs/common';
import { AuthPossession, BatchApproval } from '../types';

const defaultIsOwn = (ctx: ExecutionContext): boolean => false;
const defaultResourceFromContext = (
  ctx: ExecutionContext,
  perm: PermissionData
) => perm.resource;
/**
 * You can define multiple permissions, but only
 * when all of them satisfied, could you access the route.
 */
export const UsePermissions = (...permissions: Permission[]): any => {
  const perms = permissions.map(item => {
    if (!item.possession) {
      item.possession = AuthPossession.ANY;
    }
    if (!item.isOwn) {
      item.isOwn = defaultIsOwn;
    }

    if (!item.resourceFromContext) {
      item.resourceFromContext = defaultResourceFromContext;
    }

    if (!item.batchApproval) {
      item.batchApproval = BatchApproval.ALL;
    }

    return item;
  });

  return SetMetadata(PERMISSIONS_METADATA, perms);
};
