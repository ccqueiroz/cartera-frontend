import type { Route } from 'next';
import Link from 'next/link';
import styles from './Access.module.css';
import { LockedWhileSending } from './AccessPhase';
import { LoginForm } from './LoginForm';

export function LoginView({
  simulatedDelay = 900,
}: {
  simulatedDelay?: number;
}) {
  return (
    <>
      <h1>Login</h1>
      <LoginForm simulatedDelay={simulatedDelay} />
      <LockedWhileSending>
        <nav className={styles.links} aria-label="Outros acessos">
          <Link href={'/register_account' as Route} prefetch={false}>
            Não possui conta? <b>Registre-se.</b>
          </Link>
          <Link href="/home">Voltar para Home.</Link>
        </nav>
      </LockedWhileSending>
    </>
  );
}
