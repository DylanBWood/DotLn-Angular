import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import ts from 'typescript';
import { isMain, readSource, sourceFiles, workspaceRoot } from './source-files.mjs';
import { templates, translocoTemplate } from './templates.mjs';
import { checkStudyMessages } from './catalog/check-study-messages.mjs';

export function houseSignalSource(path) {
  const source = readSource(path);
  const imports = source.statements.filter(
    (node) =>
      ts.isImportDeclaration(node) &&
      node.moduleSpecifier.text === '@dotln-angular/i18n' &&
      node.importClause?.namedBindings &&
      ts.isNamedImports(node.importClause.namedBindings) &&
      node.importClause.namedBindings.elements.some(
        (element) => (element.propertyName ?? element.name).text === 'translateSignal',
      ),
  );
  if (!imports.length) return undefined;
  let text = source.text;
  for (const node of imports.reverse()) {
    text = `${text.slice(0, node.moduleSpecifier.getStart())}'@jsverse/transloco'${text.slice(node.moduleSpecifier.end)}`;
  }
  return text;
}

// Course ids are data, including punctuation that cannot be pasted into a
// template literal. Check their exact dictionary and scan all other keys as usual.
export function courseMessageFindings(ladder, names) {
  const expected = new Set([...ladder.courses.map((c) => c.id), 'roll']);
  const fields = ['title', 'watch', 'hint'];
  const problems = [];
  for (const id of expected) {
    const row = names?.[id];
    for (const field of fields) {
      if (typeof row?.[field] !== 'string' || !row[field].trim())
        problems.push('missing ' + id + '.' + field);
    }
    for (const field of Object.keys(row ?? {}))
      if (!fields.includes(field)) problems.push('unused ' + id + '.' + field);
  }
  for (const id of Object.keys(names ?? {})) if (!expected.has(id)) problems.push('unused ' + id);
  return problems;
}

export function checkI18n({ paths, translationsPath = 'apps/dotln/public/i18n' } = {}) {
  const catalogPath = resolve(workspaceRoot, translationsPath, 'en.json');
  if (!existsSync(catalogPath) || !statSync(catalogPath).isFile()) {
    throw new Error('The English translation catalog must exist before checking keys.');
  }
  if (!paths) {
    const problems = checkStudyMessages(workspaceRoot);
    if (problems.length) {
      for (const problem of problems) console.error(`FAIL study messages: ${problem}`);
      return 1;
    }
  }
  mkdirSync(join(workspaceRoot, '.nx'), { recursive: true });
  const scratch = mkdtempSync(join(workspaceRoot, '.nx/i18n-check-'));
  try {
    const languageDirectory = join(scratch, 'languages');
    mkdirSync(languageDirectory);
    const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
    if (!paths) {
      const ladder = JSON.parse(
        readFileSync(
          join(workspaceRoot, 'libs/features/scene/src/testing/fixtures/scene-courses.json'),
          'utf8',
        ),
      );
      const problems = courseMessageFindings(ladder, catalog.scene.courses.names);
      if (problems.length) {
        for (const problem of problems) console.error('FAIL course messages: ' + problem);
        return 1;
      }
      delete catalog.scene.courses.names;
    }
    writeFileSync(join(languageDirectory, 'en.json'), JSON.stringify(catalog));
    let index = 0;
    for (const template of templates(paths).filter(
      (entry) => !/\.spec\.ts#|\/testing\//.test(entry.id),
    )) {
      writeFileSync(join(scratch, `template-${index++}.html`), translocoTemplate(template));
    }
    for (const path of sourceFiles(paths).filter(
      (path) => path.endsWith('.ts') && !/\.spec\.ts$|\/testing\//.test(path),
    )) {
      const text = houseSignalSource(path);
      if (text) writeFileSync(join(scratch, `signal-${index++}.ts`), text);
    }
    const packageDirectory = join(workspaceRoot, 'node_modules/@jsverse/transloco-keys-manager');
    const pkg = JSON.parse(readFileSync(join(packageDirectory, 'package.json'), 'utf8'));
    const result = spawnSync(
      process.execPath,
      [
        join(packageDirectory, pkg.bin['transloco-keys-manager']),
        'find',
        '--project',
        'dotln',
        '--input',
        scratch,
        '--translations-path',
        languageDirectory,
        '--emit-error-on-extra-keys',
      ],
      { cwd: workspaceRoot, stdio: 'inherit', timeout: 60_000 },
    );
    if (result.error) throw result.error;
    return result.status ?? 1;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

if (isMain(import.meta.url)) {
  try {
    process.exitCode = checkI18n();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
