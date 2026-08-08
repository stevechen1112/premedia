
import { readFileSync } from 'fs';
import { createRequire } from 'module';
const dump = JSON.parse(readFileSync(new URL('./articles-dump.json', import.meta.url)));
const modPath = new URL('../phase2b-seo-content.js', import.meta.url);
// Can't import PATCHES. Duplicate linkFirst check by applying via subprocess writing JSON.

import { spawnSync } from 'child_process';
