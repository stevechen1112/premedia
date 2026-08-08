
process.argv.push('--peek');
const dump = JSON.parse(await import('fs').then(m=>m.readFileSync(new URL('./articles-dump.json', import.meta.url),'utf8')));
const { pathToFileURL } = await import('url');
