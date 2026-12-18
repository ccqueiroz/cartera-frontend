import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

jest.setTimeout(60_000);

type LintMessage = { ruleId: string | null; severity: number };
type LintResult = { filePath: string; messages: LintMessage[] };

let sampleRoot: string;

beforeEach(() => {
  sampleRoot = mkdtempSync(join(__dirname, 'tmp-boundaries-'));
});

afterEach(() => {
  rmSync(sampleRoot, { recursive: true, force: true });
});

function writeSamples(files: Record<string, string>): void {
  for (const [path, content] of Object.entries(files)) {
    const fullPath = join(sampleRoot, path);
    mkdirSync(dirname(fullPath), { recursive: true });
    writeFileSync(fullPath, content);
  }
}

function lint(paths: string[]): Map<string, LintMessage[]> {
  const eslint = spawnSync(
    join(__dirname, 'node_modules/.bin/eslint'),
    ['--format', 'json', ...paths.map((path) => join(sampleRoot, path))],
    { cwd: __dirname, encoding: 'utf8' },
  );
  const results = JSON.parse(eslint.stdout) as LintResult[];
  return new Map(
    results.map((result) => [
      relative(sampleRoot, result.filePath),
      result.messages,
    ]),
  );
}

function boundaryErrors(messages: LintMessage[] | undefined): LintMessage[] {
  if (!messages) throw new Error('ESLint did not lint the file');
  return messages.filter(
    (message) =>
      message.severity === 2 && message.ruleId?.startsWith('boundaries/'),
  );
}

describe('BDF-14 slice boundaries in the lint', () => {
  it('rejects a feature importing another feature past its index.ts, and allows the index.ts', () => {
    writeSamples({
      'features/a/index.ts': 'export const publicValue = 1;\n',
      'features/b/index.ts': 'export const publicValue = 2;\n',
      'features/b/indexes.ts': 'export const nearIndex = 3;\n',
      'features/b/domain/thing.ts': 'export const thing = 4;\n',
      'features/a/ui/deep.ts':
        "import { thing } from '../../b/domain/thing';\nexport const value = thing;\n",
      'features/a/ui/near.ts':
        "import { nearIndex } from '../../b/indexes';\nexport const value = nearIndex;\n",
      'features/b/ui/public.ts':
        "import { publicValue } from '../../a';\nexport const value = publicValue;\n",
      'features/a/ui/alias.ts': `import { thing } from '@/${relative(__dirname, sampleRoot)}/features/b/domain/thing';\nexport const value = thing;\n`,
    });

    const messages = lint([
      'features/a/ui/deep.ts',
      'features/a/ui/near.ts',
      'features/a/ui/alias.ts',
      'features/b/ui/public.ts',
    ]);

    expect(boundaryErrors(messages.get('features/a/ui/deep.ts'))).toHaveLength(
      1,
    );
    expect(boundaryErrors(messages.get('features/a/ui/near.ts'))).toHaveLength(
      1,
    );
    expect(boundaryErrors(messages.get('features/a/ui/alias.ts'))).toHaveLength(
      1,
    );
    expect(messages.get('features/b/ui/public.ts')).toEqual([]);
  });

  it('rejects shared importing a feature, and allows a feature importing shared', () => {
    writeSamples({
      'features/a/index.ts': 'export const publicValue = 1;\n',
      'shared/ui/button.ts': "export const button = 'button';\n",
      'shared/ui/bad.ts':
        "import { publicValue } from '../../features/a';\nexport const value = publicValue;\n",
      'features/b/ui/uses-shared.ts':
        "import { button } from '../../../shared/ui/button';\nexport const value = button;\n",
    });

    const messages = lint(['shared/ui/bad.ts', 'features/b/ui/uses-shared.ts']);

    expect(boundaryErrors(messages.get('shared/ui/bad.ts'))).toHaveLength(1);
    expect(messages.get('features/b/ui/uses-shared.ts')).toEqual([]);
  });

  it('rejects next, react and mobx in domain and application, and allows them in ui', () => {
    writeSamples({
      'features/a/domain/uses-next.ts':
        "import { cookies } from 'next/headers';\nexport const read = cookies;\n",
      'features/a/application/uses-react.ts':
        "import { useState } from 'react';\nexport const hook = useState;\n",
      'features/a/domain/uses-mobx.ts':
        "import { makeAutoObservable } from 'mobx';\nexport const observe = makeAutoObservable;\n",
      'features/a/domain/uses-zod.ts':
        "import { z } from 'zod';\nexport const schema = z.string();\n",
      'features/a/ui/uses-react.ts':
        "import { useState } from 'react';\nexport const hook = useState;\n",
    });

    const messages = lint([
      'features/a/domain/uses-next.ts',
      'features/a/application/uses-react.ts',
      'features/a/domain/uses-mobx.ts',
      'features/a/domain/uses-zod.ts',
      'features/a/ui/uses-react.ts',
    ]);

    expect(
      boundaryErrors(messages.get('features/a/domain/uses-next.ts')),
    ).toHaveLength(1);
    expect(
      boundaryErrors(messages.get('features/a/application/uses-react.ts')),
    ).toHaveLength(1);
    expect(
      boundaryErrors(messages.get('features/a/domain/uses-mobx.ts')),
    ).toHaveLength(1);
    expect(messages.get('features/a/domain/uses-zod.ts')).toEqual([]);
    expect(messages.get('features/a/ui/uses-react.ts')).toEqual([]);
  });
});
