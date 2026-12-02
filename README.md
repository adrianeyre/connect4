# Connect 4 Game

[![CI](https://github.com/adrianeyre/connect4/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/adrianeyre/connect4/actions/workflows/ci.yml?query=branch%3Amaster)
[![Coverage](https://codecov.io/gh/adrianeyre/connect4/graph/badge.svg?branch=master)](https://codecov.io/gh/adrianeyre/connect4)
[![Release](https://github.com/adrianeyre/connect4/actions/workflows/release.yml/badge.svg?branch=master)](https://github.com/adrianeyre/connect4/actions/workflows/release.yml)
[![Pages](https://img.shields.io/github/deployments/adrianeyre/connect4/github-pages?label=pages&logo=github)](https://github.com/adrianeyre/connect4/deployments/github-pages)
[![Latest release](https://img.shields.io/github/v/release/adrianeyre/connect4?sort=semver)](https://github.com/adrianeyre/connect4/releases/latest)
[![Node](https://img.shields.io/badge/node-%3E%3D26-339933?logo=node.js&logoColor=white)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D12-F69220?logo=pnpm&logoColor=white)](package.json)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-FE5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org)
[![semantic-release](https://img.shields.io/badge/semantic--release-conventionalcommits-e10079?logo=semantic-release)](https://github.com/semantic-release/semantic-release)

#### Technologies: TypeScript, React 19, Vite, SCSS

To win Connect Four you must be the first player to get four of your colored checkers in a row
either horizontally, vertically or diagonally.

## Index

- [Installation and Run](#Install)
- [Scripts](#Scripts)
- [Screen Shots](#Shots)
- [Play Connect 4](#Play)

## <a name="Install">Installation and Run</a>

Node 26 or newer and pnpm 12 or newer are required (see `.nvmrc` and `devEngines` in
`package.json`).

```shell
$ git clone https://github.com/adrianeyre/connect4
$ cd connect4
$ nvm use
$ pnpm install
$ pnpm start
```

## <a name="Scripts">Scripts</a>

| Script                    | What it does                                        |
| ------------------------- | --------------------------------------------------- |
| `pnpm start` / `pnpm dev` | Vite dev server with hot reload                     |
| `pnpm build`              | Typecheck, then build the production site to `dist` |
| `pnpm preview`            | Serve the built site locally                        |
| `pnpm test`               | Run the Vitest suite once                           |
| `pnpm test:watch`         | Run the Vitest suite in watch mode                  |
| `pnpm test:coverage`      | Run the suite with a V8 coverage report             |
| `pnpm typecheck`          | `tsc --noEmit`                                      |
| `pnpm lint`               | ESLint over the repository                          |
| `pnpm format`             | Rewrite files with Prettier                         |
| `pnpm format:check`       | Fail if anything is unformatted (what CI runs)      |

## <a name="Shots">Screen Shots</a>

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/connect4/master/src/images/screenshot1.png)](https://raw.githubusercontent.com/adrianeyre/connect4/master/src/images/screenshot1.png 'Game View')

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/connect4/master/src/images/screenshot2.png)](https://raw.githubusercontent.com/adrianeyre/connect4/master/src/images/screenshot2.png 'Game View')

## <a name="Play">Play Connect 4</a>

- [Connect 4](https://connect4.adrianeyre.co.uk/)

## Releases

Merges to `master` run [semantic-release](https://semantic-release.gitbook.io/), which reads the
[conventional commit](https://www.conventionalcommits.org/) messages since the last tag, bumps the
version, writes `CHANGELOG.md`, tags the release, and then builds and deploys the site to GitHub
Pages.

## Continuous integration

Every pull request, and every push to `master`, runs the **CI** workflow: formatting, lint,
typecheck, tests with coverage (sent to [Codecov](https://codecov.io/gh/adrianeyre/connect4)) and
the production build, each in its own job so they run side by side. `CI passed` needs them all and
is the one check to require. The **Release** workflow runs the same checks before it releases.
