// Licensed to the Apache Software Foundation (ASF) under one
// or more contributor license agreements.  See the NOTICE file
// distributed with this work for additional information
// regarding copyright ownership.  The ASF licenses this file
// to you under the Apache License, Version 2.0 (the
// "License"); you may not use this file except in compliance
// with the License.  You may obtain a copy of the License at
//
//   http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// Build parity with the microbundle output of @casbin/expression-eval 5.3.0:
// four single-file artifacts, jsep external in every format. This package
// is the workspace's ES5 exception: the shared preset keeps the TypeScript
// compiler default target, while this config pins target es5 for the
// legacy-parity artifacts.
//   dist/expression-eval.js          ES5   CJS   (main)
//   dist/expression-eval.module.js   ES5   ESM   (module)
//   dist/expression-eval.modern.js   ES2017 ESM
//   dist/expression-eval.umd.js      ES5   UMD   (unpkg; named global
//                                               `expressionEval`, reads
//                                               global `jsep`)
// Declarations follow the shared preset: the typescript plugin emits
// per-file .d.ts into dist and the preset's dtsHeaderPlugin prepends this
// package's attribution banner (HEADER.txt) at closeBundle.
const fs = require('fs');
const typescript = require('@rollup/plugin-typescript');
const { dtsHeaderPlugin } = require('../../../scripts/rollup.preset.js');

const banner = fs.readFileSync(`${__dirname}/HEADER.txt`, 'utf8').trimEnd();
const input = 'index.ts';
const external = ['jsep'];
const tsOptions = (extra) => ({
  tsconfig: 'tsconfig.json',
  compilerOptions: {
    // @rollup/plugin-typescript forces noEmitHelpers + importHelpers, so
    // TS helpers (__awaiter & co.) are imported from tslib and rollup
    // bundles that code into the output; the tslib 0BSD notice therefore
    // ships inside dist and is declared in this package's LICENSE.
    importHelpers: false,
    // Only the first output emits declarations; the others must not
    // inherit "declaration": true from tsconfig and rewrite the headed
    // .d.ts after the dtsHeaderPlugin pass.
    declaration: false,
    ...extra,
  },
});

module.exports = [
  {
    input,
    external,
    output: { file: 'dist/expression-eval.js', format: 'cjs', sourcemap: true, exports: 'named', banner },
    plugins: [
      typescript(
        tsOptions({
          module: 'es2015',
          target: 'es5',
          declaration: true,
          declarationDir: 'dist',
          sourceMap: true,
        })
      ),
      dtsHeaderPlugin(`${__dirname}/dist`, banner),
    ],
  },
  {
    input,
    external,
    output: { file: 'dist/expression-eval.module.js', format: 'esm', sourcemap: true, banner },
    plugins: [typescript(tsOptions({ module: 'es2015', target: 'es5' }))],
  },
  {
    input,
    external,
    output: { file: 'dist/expression-eval.modern.js', format: 'esm', sourcemap: true, banner },
    plugins: [typescript(tsOptions({ module: 'es2015', target: 'es2017' }))],
  },
  {
    input,
    external,
    output: {
      file: 'dist/expression-eval.umd.js',
      format: 'umd',
      name: 'expressionEval',
      globals: { jsep: 'jsep' },
      sourcemap: true,
      exports: 'named',
      banner,
    },
    plugins: [typescript(tsOptions({ module: 'es2015', target: 'es5' }))],
  },
];
