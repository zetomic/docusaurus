/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {createRequire} from 'node:module';
import {describe, expect, it} from 'vitest';

describe('@docusaurus/react-router', () => {
  // Vite resolves imports that Node.js ESM rejects, like extensionless ones
  it('can be required by Node.js, like the broken links checker does', () => {
    const require = createRequire(import.meta.url);
    const reactRouter = require('../../lib/index.js');
    expect(reactRouter.matchRoutes).toBeInstanceOf(Function);
  });
});
