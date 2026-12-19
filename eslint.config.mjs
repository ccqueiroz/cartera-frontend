import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import boundaries from 'eslint-plugin-boundaries';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { boundaries },
    settings: {
      'boundaries/elements': [
        { type: 'feature', pattern: 'features/*' },
        { type: 'shared', pattern: 'shared' },
      ],
      'boundaries/files': [
        { pattern: '**/features/*/index.ts', category: 'public-api' },
        {
          pattern: '**/features/*/{domain,application}/**',
          category: 'framework-free',
        },
      ],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'allow',
          checkAllOrigins: true,
          policies: [
            {
              from: { element: { type: 'feature' } },
              disallow: { to: { element: { type: 'feature' } } },
            },
            {
              from: { element: { type: 'feature' } },
              allow: { to: { file: { categories: 'public-api' } } },
            },
            {
              from: { element: { type: 'shared' } },
              disallow: { to: { element: { type: 'feature' } } },
            },
            {
              from: { file: { categories: 'framework-free' } },
              disallow: {
                to: {
                  module: {
                    origin: 'external',
                    source: ['next', 'next/**', 'react', 'mobx'],
                  },
                },
              },
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'storybook-static/**',
    'next-env.d.ts',
    '.claude/skills/**',
    // Copied verbatim from liquidglass.onemorethink.dev, updated by copying again.
    'shared/ui/liquid-glass/**/*',
    '!shared/ui/liquid-glass/*.stories.tsx',
  ]),
]);

export default eslintConfig;
