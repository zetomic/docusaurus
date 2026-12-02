# `@docusaurus/react-router`

The React Router v5 fork used by `@docusaurus/core`. See https://github.com/meta/docusaurus/issues/13080

Sites and plugins should use `@docusaurus/router` instead.

## Origin

The code is vendored from the source modules of:

| Directory                 | Package               | Version |
| ------------------------- | --------------------- | ------- |
| `src/react-router`        | `react-router`        | 5.3.4   |
| `src/react-router-dom`    | `react-router-dom`    | 5.3.4   |
| `src/react-router-config` | `react-router-config` | 5.1.1   |
| `src/history`             | `history`             | 4.10.1  |

The only changes are the ones their build applied: imports between these packages are relative, relative imports have a `.js` extension, and the `__DEV__` and `process.env.BUILD_FORMAT` build constants are replaced.
