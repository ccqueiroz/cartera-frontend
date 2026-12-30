# Login Specification

**Approved**: 2026-12-30 - user: "aprovo a spec, pode começar o código"

## Problem Statement

O `cartera-frontend` não tem a tela de login. O modelo aprovado está em `brand-cartera/layout/acesso-fluxo/login.html`. Esta entrega leva esse modelo para `/login`; criar conta e recuperar senha ficam para depois.

## Goals

- [ ] `/login` igual ao modelo em 1287×728 e em 390×844, em todos os estados desenhados
- [ ] Validação e envio com o comportamento do modelo, usável por teclado e leitor de tela

## Out of Scope

| Feature | Reason |
| --- | --- |
| Tela `/register_account` | Caio: "iniciaremos pela tela de login apenas" |
| Tela `/recover_password` | Caio: "iniciaremos pela tela de login apenas" |
| Chamada ao backend, sessão, cookies e destino depois do login | Caio: "não, quero apenas tela. Não faça a conexão com o backend." |
| Efeito de "Continuar conectado" | Depende de sessão; o controle liga e desliga, como no modelo |
| Toast com os erros de requisição: credencial recusada, conta desativada, conta encerrada, excesso de tentativas e falha do servidor | Caio: "validações vinda de requisição, serão exibidas por toasts (ainda acontecerá)". Os erros estão em `## Backend errors, for later` |
| Regras de formato da senha, com a mensagem embaixo do campo | Caio: "ainda vai existir as regras" |

---

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | A senha aparece na URL, no console ou no armazenamento do navegador | LOGIN-10 |
| N2 | Um erro vindo de requisição aparece embaixo de um campo | LOGIN-06 |
| N3 | Dois cliques disparam dois envios | LOGIN-07 |

## External behavior

None - a tela não chama o backend nem outro serviço; o envio é simulado no navegador.

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Q1 envio real ou simulado | Simulado: 900 ms de envio, sempre aceito | Entrega só de tela; a recusa do modelo saiu, ver `## Differences from the source` | y |
| Q2 links para telas que ainda não existem | "Recuperar senha." aponta para `/recover_password` e "Registre-se." para `/register_account`; as duas dão 404 até existirem | São os endereços que o Caio definiu | y |

**Open questions:** none

## Answers

- Escopo: "iniciaremos pela tela de login apenas" - Out of Scope
- Q1: "não, quero apenas tela. Não faça a conexão com o backend. O que pode fazer é entender como tá "POST /api/auth/session" e ver quais são os erros disparados. MAs o intuito por hora, é só tela." - Assumptions Q1, Out of Scope, LOGIN-06, LOGIN-07, LOGIN-08
- Q2, os links já apontam para os endereços finais, mesmo dando 404: "aceito o recomendado" - Assumptions Q2, LOGIN-12
- Erros, depois de ver a tela: "as validações abaixo do input devem ser so de email mal formatado ou faltando senha ou fora da validação da senha (ainda vai existir as regras). validações vinda de requisição, serão exibidas por toasts (ainda acontecerá)" - LOGIN-06, Out of Scope
- Aviso de "Login confirmado" ao leitor de tela, que com animação ligada muda enquanto a onda esconde o botão e pode se perder; limite conhecido, sem teste em leitor real: "por hora deixe assim." - LOGIN-08
- Visual final do cartão, depois dos ajustes no Storybook: "perfeito" - LOGIN-01, Differences from the source

## User Stories

### P1: Entrar pela tela de login ⭐ MVP

**User Story**: As a pessoa com conta, I want a tela de login com todos os seus estados so that a entrada no Cartera fique pronta para receber o backend.

**Why P1**: É a entrega inteira.

**Acceptance Criteria**:

1. **LOGIN-01** WHEN a pessoa abre `/login` THEN the system SHALL show the screen in `captures/login-inicial-desktop.png` at 1287×728 and `captures/login-inicial-mobile.png` at 390×844
2. **LOGIN-02** IF a pessoa usa "ENTRAR" com e-mail e senha vazios THEN the system SHALL show "Informe o e-mail." and "Informe a senha." as in `captures/login-campos-invalidos-desktop.png` and `captures/login-campos-invalidos-mobile.png`, and send nothing
3. **LOGIN-03** IF o e-mail está malformado no envio THEN the system SHALL show "E-mail inválido." under the e-mail field and send nothing
4. **LOGIN-04** WHEN um envio é barrado pela validação THEN the system SHALL move the focus to the first invalid field
5. **LOGIN-05** WHEN a pessoa edita um campo com erro THEN the system SHALL remove that field's error
6. **LOGIN-06** The system SHALL show under a field only the messages of LOGIN-02 and LOGIN-03, and never the result of a request
7. **LOGIN-07** WHILE um envio está em curso the system SHALL show "ENTRANDO" as in `captures/login-enviando-desktop.png` and `captures/login-enviando-mobile.png`, ignore new submissions, and disable every other button, link and field of the screen
8. **LOGIN-08** WHEN o envio simulado é aceito THEN the system SHALL show "LOGIN CONFIRMADO" as in `captures/login-confirmado-desktop.png` and `captures/login-confirmado-mobile.png`, and announce "Login confirmado" to screen readers
9. **LOGIN-09** WHEN a pessoa usa o botão do olho THEN the system SHALL toggle the password between hidden and visible, with the accessible name switching between "Mostrar" and "Ocultar"
10. **LOGIN-10** The system SHALL keep the password out of the URL, the console and the browser storage
11. **LOGIN-11** WHERE o sistema pede menos movimento the system SHALL show the background, the card and the wallet without animation
12. **LOGIN-12** The system SHALL link "Recuperar senha." to `/recover_password`, "Registre-se." to `/register_account` and "Voltar para Home." to `/home`

**Independent Test**: abrir `/login`, enviar vazio, corrigir os campos, enviar e comparar cada estado com a captura.

---

## Backend errors, for later

`POST /api/auth/session`, lido na `dev` do `cartera-backend` em `6639307`. Nada disto é construído nesta entrega. Toda resposta de erro é `{ message, code }`.

| HTTP | `code` | Quando |
| --- | --- | --- |
| 400 | `INVALID_EMAIL` | E-mail preenchido e malformado |
| 400 | `VALIDATION_FAILED` | Campo ausente ou com outra falha de forma |
| 401 | `INVALID_CREDENTIALS` | E-mail sem conta ou senha errada, sem distinção |
| 401 | `TOO_MANY_REQUESTS` | O Firebase bloqueou por excesso de tentativas; não vem como 429 |
| 401 | `INTERNAL_SERVER_ERROR` | O Firebase devolveu um erro que o backend não mapeia |
| 403 | `USER_DISABLED` | Conta desativada |
| 403 | `ACCOUNT_DELETED` | Conta encerrada |
| 500 | `INTERNAL_SERVER_ERROR` | Falha inesperada, inclusive Firebase inacessível |

O 401 cobre três casos diferentes: a futura integração escolhe a mensagem do toast pelo `code`, não pelo status.

## Differences from the source

- O modelo mostra "E-mail ou senha incorretos." embaixo da senha. A tela não mostra: erro de requisição irá em toast. user: "as validações abaixo do input devem ser so de email mal formatado ou faltando senha ou fora da validação da senha (ainda vai existir as regras). validações vinda de requisição, serão exibidas por toasts (ainda acontecerá)"

- O modelo desenha um cartão opaco, com cantos de 16px. A tela usa o card `hybrid` do Liquid Glass, com a borda da marca e cantos de 20px; em fundo escuro o kit o desenha como `liquid`. user: "para o card do formulario de autenticação, tá liquid, coloque no hybrid pra ver", "perfeito"
- O cabeçalho do cartão é quase preto, com o vinho só insinuado à direita, e a linha divisória é vinho metálico. user: "tem como fazer um gradiente? cores preto, vinho e metalico.", "vinho com tom metalico", "quero a "ilusão" de um gradiente, mas que fique tom mais escuro", "agoras sim! fechamos esta parte."
- O modelo desenha campos pretos com cantos de 12px. A tela usa o input do Liquid Glass, em pílula, com ícone de e-mail e de senha, e um botão que limpa o e-mail. user: "no formulario, use o input com icones do email e senha."
- "Continuar conectado" usa o switch do Liquid Glass, pequeno e em vinho quando ligado. user: "utilize http://localhost:6107/?path=/story/design-system-liquid-glass-switch--on-the-card no switch no formulario"
- "ENTRAR" usa o Action Button do Liquid Glass em vinho, com a borda metálica da marca, na largura e na altura do botão do modelo. A seta fica em uma gota separada, que se funde ao botão no envio. Ao confirmar, uma onda vermelha atravessa a página; durante o envio, o resto da tela fica apagado e desabilitado. user: "use o botao vinho, use o tamanho que ja possuimos no botao atual, com bordas metalicas e com onda na pagina ao logar. Enquanto estiver logando, todos os outros botões deverão ficar desabilitados."
- O botão "ENTRAR" já abre com a seta separada, com a mesma borda dos outros botões e sem crescer com o mouse em cima. user: "revise as bordas vermelhas/metalicas com bordas padrões dos botões", "ainda esta iniciando junto e depois separa.", "botao foi aprovado."
- Há 15px a mais entre a linha "Continuar conectado" e o botão "ENTRAR". user: "aplique mais 20px vertical", "reduza pra 15px o espaçamento"
- O fundo, a logo, o cartão e a carteira ficam em um layout, que criar conta e recuperar senha também usarão; cada página traz o título, o formulário e os links. user: "O mesmo layout da pagina será usada para login, criar conta e recuperar senha, o que vai diferir é apenas o formulario e os links."
- Na Home, "Entrar" e "COMEÇAR" levam para `/login`. user: "coloque pra navegar pra "/login"", "botão começar tambem deve ser redirecionado pra "/login""
- Detalhes que vêm dos componentes do Liquid Glass: campo com erro com anel de 2px por fora, em vez de linha de 1px; depois do envio vazio, o e-mail recebe o foco sem nenhum destaque; botão com círculo de carregamento em "ENTRANDO" e ✓ em "LOGIN CONFIRMADO", com o texto cerca de 9px à esquerda do centro; campo de 46px, em vez de 44px; olho menor e mais escuro; 12px entre o switch e "Continuar conectado", em vez de 8px; e-mail digitado branco e mais grosso. user: "Diferenças que recomendo aceitar - aceito todas"
- As mensagens de erro ficam 2px mais baixas que no modelo: com a posição exata, o texto quase encosta no anel do campo com erro. user: "2px aprovado"
- As capturas continuam valendo para todo o resto.

## Sources

- `brand-cartera/layout/acesso-fluxo/login.html`, `acesso.css`, `fluxo.js` e `../acesso/acesso.js` - textos, estados e movimento
- `cartera-backend` `dev` em `6639307`, `src/features/auth/infra/http/login.route.ts`, `auth-input.validator.ts`, `auth-provider.gateway.firebase.ts`, `firebase-error.translator.ts` e `error.middleware.ts` - erros do login
- ![inicial](captures/login-inicial-desktop.png) - binding - estado inicial
- ![inicial, celular](captures/login-inicial-mobile.png) - binding - estado inicial no celular
- ![campos inválidos](captures/login-campos-invalidos-desktop.png) - binding - envio vazio
- ![campos inválidos, celular](captures/login-campos-invalidos-mobile.png) - binding - envio vazio no celular
- ![enviando](captures/login-enviando-desktop.png) - binding - envio em curso
- ![enviando, celular](captures/login-enviando-mobile.png) - binding - envio em curso no celular
- ![confirmado](captures/login-confirmado-desktop.png) - binding - login aceito
- ![confirmado, celular](captures/login-confirmado-mobile.png) - binding - login aceito no celular

## Gate

**Run unit**: `npm test -- --verbose features/auth`
**Run e2e**: `npm run e2e`
**Build**: `npm run build; npm run typecheck; npm run lint; npm test -- --ci`

## Checks

**C1** - estado inicial em 1287×728 igual à captura (LOGIN-01)
Proof: browser captures/login-inicial-desktop.running.png

**C2** - estado inicial em 390×844 igual à captura (LOGIN-01)
Proof: browser captures/login-inicial-mobile.running.png

**C3** - envio vazio em 1287×728 igual à captura (LOGIN-02)
Proof: browser captures/login-campos-invalidos-desktop.running.png

**C4** - envio vazio em 390×844 igual à captura (LOGIN-02)
Proof: browser captures/login-campos-invalidos-mobile.running.png

**C5** - envio em curso em 1287×728 igual à captura (LOGIN-07)
Proof: browser captures/login-enviando-desktop.running.png

**C6** - envio em curso em 390×844 igual à captura (LOGIN-07)
Proof: browser captures/login-enviando-mobile.running.png

**C7** - login aceito em 1287×728 igual à captura (LOGIN-08)
Proof: browser captures/login-confirmado-desktop.running.png

**C8** - login aceito em 390×844 igual à captura (LOGIN-08)
Proof: browser captures/login-confirmado-mobile.running.png

## Handoff

**Settled mid-build:** o Caio liberou esta rodada do e2e pelo agente: "pode criar o e2e, rodar e lançar a verificação". O `AGENTS.md` continua valendo para as próximas.
**Dispatched:** Verifier e telas, rodada 1, no `6faa253`, com o e2e ainda sem commit
**Walked:** abrir `/login`, sem conta nem dados. Fotos com `prefers-reduced-motion: reduce`, em janelas de 1287×728 e 390×844, escala 1x. Inicial: esperar a página assentar, cerca de 1 s. Campos inválidos: usar "ENTRAR" com os dois campos vazios. Enviando: preencher `caio@exemplo.com` e uma senha qualquer, usar "ENTRAR" e fotografar cerca de 200 ms depois, porque o envio simulado dura 900 ms. Confirmado: esperar mais 1,2 s.
