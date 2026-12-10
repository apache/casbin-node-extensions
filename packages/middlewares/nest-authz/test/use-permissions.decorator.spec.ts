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
  UsePermissions,
  PERMISSIONS_METADATA,
  Permission,
  AuthActionVerb,
  AuthPossession
} from '../src';

describe('@UsePermissions()', () => {
  it('should set metadata correctly', () => {
    const permissions: Permission[] = [
      {
        resource: 'test',
        action: AuthActionVerb.READ,
        possession: AuthPossession.ANY
      },
      {
        resource: {type: 'testType', id: 'testId'},
        action: AuthActionVerb.CREATE,
        possession: AuthPossession.OWN,
      }
    ];
    class TestController {
      @UsePermissions(...permissions)
      getData(): boolean {
        return false;
      }
    }
    const res = Reflect.getMetadata(
      PERMISSIONS_METADATA,
      TestController.prototype.getData
    );
    expect(res).toEqual(permissions);
  });
});
