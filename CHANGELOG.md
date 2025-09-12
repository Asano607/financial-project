# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.0.1](https://github.com/markmcdowell/react-financial-charts/compare/v2.0.0...v2.0.1) (2023-05-13)

**Note:** Version bump only for package root

# [2.0.0](https://github.com/markmcdowell/react-financial-charts/compare/v1.3.2...v2.0.0) (2023-05-12)

### Bug Fixes

-   ChartCanvas no longer uses UNSAFE_componentWillReceiveProps ([a9643a2](https://github.com/markmcdowell/react-financial-charts/commit/a9643a2441d5d59a9587ef7f489613df6b0907fd))
-   Circular import causing use before initialization ([5921432](https://github.com/markmcdowell/react-financial-charts/commit/592143285d23b1b0f8f82157ea86e76f296ec73f))
-   **core:** fixing chart flickering ([9fe8cc7](https://github.com/markmcdowell/react-financial-charts/commit/9fe8cc7ec212949db46f14664e6ebe1272aa752d))
-   **core:** fixing spreading interaction props ([c6a98fb](https://github.com/markmcdowell/react-financial-charts/commit/c6a98fbed9f3c08a6f912440b056b95e72596ef0))
-   Data updates cause chart to immediately render with correct scale and data ([729d3c3](https://github.com/markmcdowell/react-financial-charts/commit/729d3c3ddbec63c18b8f6f56a780cc51a31c9b01))
-   Fixed warning from React about using getSnapshotBeforeUpdate without componentDidUpdate ([5da4fd0](https://github.com/markmcdowell/react-financial-charts/commit/5da4fd0430a916233d3e561f05f99c70266dcfac))
-   make `FibonacciRetracement` appearance prop type the same as `EachFibRetracementProps` ones ([28d324f](https://github.com/markmcdowell/react-financial-charts/commit/28d324f5f52baeb71481ccf59e1d6be0b8853c05))
-   Resolved another circular dependency ([8ac704c](https://github.com/markmcdowell/react-financial-charts/commit/8ac704c8a557413933513a2b69ff608990f168ff))
-   **utils:** bump auto sizer to resolve react 18 is