import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { userEvent, within } from 'storybook/test';
import { loginSchema } from '../domain/login.schema';
import { AccessLayout } from './AccessLayout';
import { LoginView } from './LoginView';

const accepted = loginSchema.parse({
  email: 'caio@exemplo.com',
  password: 'segredo1',
});

const meta = {
  title: 'Páginas/Login',
  component: LoginView,
  parameters: { layout: 'fullscreen' },
  decorators: (Story) => (
    <AccessLayout>
      <Story />
    </AccessLayout>
  ),
} satisfies Meta<typeof LoginView>;

export default meta;

type Story = StoryObj<typeof meta>;

function submitting(input?: typeof accepted): Story['play'] {
  return async ({ canvasElement }) => {
    const screen = within(canvasElement);
    if (input) {
      await userEvent.type(screen.getByLabelText('E-mail'), input.email);
      await userEvent.type(screen.getByLabelText('Senha'), input.password);
    }
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
  };
}

export const Initial: Story = { name: 'Inicial' };
export const InvalidFields: Story = {
  name: 'Campos inválidos',
  play: submitting(),
};
export const Sending: Story = {
  name: 'Enviando',
  args: { simulatedDelay: 3_600_000 },
  play: submitting(accepted),
};
export const Confirmed: Story = {
  name: 'Confirmado',
  play: submitting(accepted),
};
