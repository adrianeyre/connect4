// A semantic-release plugin that writes the next version into package.json.
//
// It replaces @semantic-release/npm, which this private package used only for
// that: the npm plugin runs `npm version`, and npm refuses to run in a project
// whose `devEngines.packageManager` is pnpm.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function prepare(_pluginConfig, { cwd, nextRelease, logger }) {
  const file = join(cwd, 'package.json');
  const pkg = JSON.parse(await readFile(file, 'utf8'));
  pkg.version = nextRelease.version;
  await writeFile(file, `${JSON.stringify(pkg, null, 2)}\n`);
  logger.log('Wrote version %s to package.json', nextRelease.version);
}
