import nextConfig from './next.config';

const fixedSecurityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
];

async function headerRules() {
  return (await nextConfig.headers?.()) ?? [];
}

describe('BDF-15 next.config', () => {
  it('turns typed routes on at the top level', () => {
    expect(nextConfig.typedRoutes).toBe(true);
  });

  it('sends exactly the five fixed security headers', async () => {
    const rules = await headerRules();

    expect(rules.flatMap((rule) => rule.headers)).toEqual(fixedSecurityHeaders);
  });

  it('applies the headers to every path', async () => {
    const rules = await headerRules();

    expect(rules.map((rule) => rule.source)).toEqual(['/:path*']);
  });
});
