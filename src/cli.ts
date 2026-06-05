import { Command } from 'commander';
import fs from 'fs-extra';
import path from 'path';

const program = new Command();

program
  .name('node24-ci-guard')
  .description('Install a self-healing Node 24 CI workflow into any repo')
  .version('0.1.0');

program
  .command('install')
  .description('Copy .github/workflows/ci.yml into the target repo')
  .option('-d, --dir <path>', 'Target repo directory', process.cwd())
  .action((opts) => {
    const target = path.resolve(opts.dir);
    const workflowDir = path.join(target, '.github', 'workflows');
    const src = path.join(__dirname, '..', 'templates', 'ci.yml');

    fs.ensureDirSync(workflowDir);
    fs.copyFileSync(src, path.join(workflowDir, 'ci.yml'));

    console.log(`Installed node24-ci-guard into ${target}`);
  });

program.parse();
