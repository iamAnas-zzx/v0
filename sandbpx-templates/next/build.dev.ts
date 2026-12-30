import { Template, defaultBuildLogger } from 'e2b'
import { template } from './template.ts'

async function main() {
  await Template.build(template, 'v0-build-01-dev', {
    onBuildLogs: defaultBuildLogger(),
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
