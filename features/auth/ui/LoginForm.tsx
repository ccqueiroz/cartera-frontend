'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlert, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Switch } from '@/shared/ui/liquid-glass/kit/controls/Switch';
import { BrandGlassActionButton } from '@/shared/ui/brand/BrandGlassActionButton';
import { GlassInput } from '@/shared/ui/liquid-glass/kit/glass-input';
import { loginSchema, type LoginInput } from '../domain/login.schema';
import styles from './Access.module.css';
import { useAccessPhase } from './AccessPhase';

// From the back of the wave to its front.
const waveColors = ['#38090e', '#702124', '#ac393b', '#f48178'];

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={styles.error}>
      <CircleAlert aria-hidden="true" />
      {message}
    </p>
  );
}

export function LoginForm({
  simulatedDelay,
}: {
  /** Milliseconds the simulated request takes. */
  simulatedDelay: number;
}) {
  const [phase, setPhase] = useAccessPhase();
  // The phase lives in the layout, which outlasts this page: the next form starts unlocked.
  useEffect(() => () => setPhase('idle'), [setPhase]);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const {
    register,
    handleSubmit,
    clearErrors,
    getValues,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    reValidateMode: 'onSubmit',
    defaultValues: { email: '', password: '' },
  });

  // The kit's button starts its wave on every press: a press with an invalid field stops here and only shows the errors.
  function checkFields(event: MouseEvent<HTMLElement>) {
    if (loginSchema.safeParse(getValues()).success) {
      // Sent with Enter, the focus is in a field that is about to be locked.
      event.currentTarget.querySelector('button')?.focus();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    void handleSubmit(() => {})();
  }

  // ponytail: simulated, every send is accepted; replace with the Server Action when the backend is connected, showing its errors in a toast, never under a field.
  async function signIn() {
    setPhase('sending');
    await new Promise((resolve) => setTimeout(resolve, simulatedDelay));
  }

  // post: a submit before the page's script loads must not put the password in the URL.
  return (
    <form
      noValidate
      method="post"
      data-phase={phase}
      onSubmit={(event) => event.preventDefault()}
    >
      <div className={styles.controls} inert={phase !== 'idle'}>
        <div className={styles.field}>
          <label htmlFor="email">E-mail</label>
          <GlassInput
            id="email"
            size="lg"
            start={<Mail aria-hidden="true" />}
            clearLabel="Limpar e-mail"
            className={styles.control}
            type="email"
            autoComplete="username"
            placeholder="Digite o seu e-mail"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email', {
              onChange: () => clearErrors('email'),
            })}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
        <div className={styles.field}>
          <label htmlFor="password">Senha</label>
          <GlassInput
            id="password"
            size="lg"
            start={<LockKeyhole aria-hidden="true" />}
            clearable={false}
            end={
              <button
                type="button"
                className={styles.reveal}
                aria-controls="password"
                aria-label={passwordVisible ? 'Ocultar' : 'Mostrar'}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? <EyeOff /> : <Eye />}
              </button>
            }
            className={styles.control}
            type={passwordVisible ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Digite a sua senha"
            required
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? 'password-error' : undefined}
            {...register('password', {
              onChange: () => clearErrors('password'),
            })}
          />
          <FieldError id="password-error" message={errors.password?.message} />
        </div>
        <div className={styles.options}>
          <div className={styles.keep}>
            <Switch
              label="Continuar conectado"
              theme="dark"
              color="#702124"
              size="sm"
            />
          </div>
          {/* The two pages do not exist yet: without prefetch, showing the link requests nothing. */}
          <Link href={'/recover_password' as Route} prefetch={false}>
            Recuperar senha.
          </Link>
        </div>
      </div>
      <div onClickCapture={checkFields}>
        <BrandGlassActionButton
          type="submit"
          className={styles.submit}
          pendingLabel="Entrando"
          successLabel="Login confirmado"
          onAction={signIn}
          sweep={{
            from: 'center',
            colors: waveColors,
            change: () => setPhase('confirmed'),
          }}
        >
          Entrar
        </BrandGlassActionButton>
      </div>
    </form>
  );
}
