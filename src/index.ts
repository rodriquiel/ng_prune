import { Command } from 'commander';

const program = new Command();

program
  .name('ng-prune')
  .description('Analizador estático para proyectos Angular')
  .version('1.0.0')
  .requiredOption('-e, --entry <path>', 'Ruta al archivo de entrada (ej. src/main.ts)')
  .requiredOption('-b, --base <path>', 'Ruta al directorio base del proyecto')
  .option('-p, --project <path>', 'Ruta al tsconfig.json', 'tsconfig.json');

program.parse(process.argv);

const options = program.opts();