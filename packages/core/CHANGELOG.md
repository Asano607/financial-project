# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.0.0](https://github.com/reactivemarkets/react-financial-charts/compare/v1.3.2...v2.0.0) (2023-05-12)

### Bug Fixes

-   ChartCanvas no longer uses UNSAFE_componentWillReceiveProps ([a9643a2](https://github.com/reactivemarkets/react-financial-charts/commit/a9643a2441d5d59a9587ef7f489613df6b0907fd))
-   Circular import causing use before initialization ([5921432](https://github.com/reactivemarkets/react-financial-charts/commit/592143285d23b1b0f8f82157ea86e76f296ec73f))
-   **core:** fixing chart flickering ([9fe8cc7](https://github.com/reactivemarkets/react-financial-charts/commit/9fe8cc7ec212949db46f14664e6ebe1272aa752d))
-   **core:** fixing spreading interaction props ([c6a98fb](https://github.com/reactivemarkets/react-financial-charts/commit/c6a98fbed9f3c08a6f912440b056b95e72596ef0))
-   Data updates cause chart to immediately render with correct scale and data ([729d3c3](https://github.com/reactivemarkets/react-financial-charts/commit/729d3c3ddbec63c18b8f6f56a780cc51a31c9b01))
-   Fixed warning from React about using getSnapshotBeforeUpdate without componentDidUpdate ([5da4fd0](https://github.com/reactivemarkets/react-financial-charts/commit/5da4fd0430a916233d3e561f05f99c70266dcfac))
-   Resolved another circular dependency ([8ac704c](https://github.com/reactivemarkets/react-financial-charts/commit/8ac704c8a557413933513a2b69ff608990f168ff))

-   feat!: removing type module from package config ([c6be298](https://github.com/reactivemarkets/react-financial-charts/commit/c6be298ef6e556a30644fdcad4faaf3b77a25599))

### Features

-   Eliminated unsafe lifecycle methods, rewrote GenericComponent and GenericChartComponent ([7841001](https://github.com/reactivemarkets/react-financial-charts/commit/7841001b3c88df621361f638411f359af9cbab92))
-   Migrated to new React context API ([bec345b](https://github.com/reactivemarkets/react-financial-charts/commit/bec345b62153ecdf5c01380a8e29ad7398daaafd))

### BREAKING CHANGES

-   no need for extensions in imports now

## [1.3.1](https://github.com/reactivemarkets/react-financial-charts/compare/v1.3.0...v1.3.1) (2021-06-16)

### Bug Fixes

-   do not capture wheel when pan and zoom disabled ([357383b](https://github.com/reactivemarkets/react-financial-charts/commit/357383bbb823122806f6d7ec398bd885365bd908))

# [1.3.0](https://github.com/reactivemarkets/react-financial-charts/compare/v1.2.2...v1.3.0) (2021-05-23)

### Bug Fixes

-   adding module to type property in package.json ([1359ac6](https://github.com/reactivemarkets/react-financial-charts/commit/1359ac6e93d9638792c7bb478bba5fe1e5484a82)), closes [#520](https://github.com/reactivemarkets/react-financial-charts/issues/520)

# [1.1.0](https://github.com/reactivemarkets/react-financial-c