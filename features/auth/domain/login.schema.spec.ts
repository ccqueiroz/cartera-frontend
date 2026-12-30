import { loginSchema } from './login.schema';

function messagesFor(input: unknown) {
  const result = loginSchema.safeParse(input);
  return result.success
    ? {}
    : Object.fromEntries(
        result.error.issues.map((issue) => [issue.path[0], issue.message]),
      );
}

describe('loginSchema', () => {
  it.each(['', '   '])(
    'LOGIN-02 asks for both fields when empty (%j)',
    (email) => {
      expect(messagesFor({ email, password: '' })).toEqual({
        email: 'Informe o e-mail.',
        password: 'Informe a senha.',
      });
    },
  );

  it.each(['caio', 'caio@', '@exemplo.com', 'caio exemplo@a.com'])(
    'LOGIN-03 rejects the malformed e-mail %j',
    (email) => {
      expect(messagesFor({ email, password: 'segredo1' })).toEqual({
        email: 'E-mail inválido.',
      });
    },
  );

  it('LOGIN-03 accepts a well-formed e-mail and keeps the password as typed', () => {
    expect(
      loginSchema.parse({ email: ' caio@exemplo.com ', password: ' a b ' }),
    ).toEqual({ email: 'caio@exemplo.com', password: ' a b ' });
  });
});
