import {
  cpSync, lstatSync, mkdirSync, mkdtempSync, realpathSync,
  renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

const folders = ['game', 'screenshots'];

function checkDestination(destination: string) {
  const wouldCopyIntoItself = folders.some((name) => {
    const source = join(repository, name);
    return destination === source || destination.startsWith(source + sep);
  });
  if (destination === repository || wouldCopyIntoItself) {
    throw new Error('Choose an output directory separate from the playable files and screenshots.');
  }
}

function packageGame() {
  checkDestination(output);
  mkdirSync(output, { recursive: true });
  checkDestination(realpathSync(output));
  const staging = mkdtempSync(join(output, '.moth-post-'));
  const previous = join(staging, 'previous');
  const installed: string[] = [];
  const saved: string[] = [];
  try {
    for (const folder of folders) {
      cpSync(join(repository, folder), join(staging, folder), { recursive: true });
    }
    writeFileSync(join(staging, 'dossier.json'), buildDossier(staging, limits));

    // Replace complete trees so files retired from the game also leave repeat builds.
    mkdirSync(previous);
    for (const name of [...folders, 'dossier.json']) {
      const target = join(output, name);
      if (lstatSync(target, { throwIfNoEntry: false })) {
        renameSync(target, join(previous, name));
        saved.push(name);
      }
      renameSync(join(staging, name), target);
      installed.push(name);
    }
  } catch (error) {
    for (const name of installed.reverse()) renameSync(join(output, name), join(staging, name));
    for (const name of saved) renameSync(join(previous, name), join(output, name));
    throw error;
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

packageGame();
