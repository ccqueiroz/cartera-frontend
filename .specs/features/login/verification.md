# Login verification

verified_sha: 6faa253553b55c8bde7ca8f85f111729972e7cdc
fix_pass_sha: 5defd65df5b5c5d71df1d1b1649ab21b81f7fdd2
**Verdict**: PASS
**Proofs**: `proofs.md` at 6faa253
**Verifier**: independent sub-agent (author != verifier)

## Findings

None - sondas no Chrome, em `/login`: limpar o e-mail e enviar; clique duplo, Enter segurado e Enter seguido de clique; clique, teclas, rolagem e mudança de tamanho durante o envio; campos preenchidos antes de o script carregar; voltar para a Home durante o envio; senha fora da URL, do console, do armazenamento e das imagens geradas pelo vidro. As oito capturas de origem também foram lidas contra a spec: textos e controles não contradizem nenhum critério.

## Notes

- LOGIN-08, anúncio para leitor de tela: com animação ligada, o aviso muda enquanto está escondido do leitor. O kit deixa o botão `inert` durante a onda (`shared/ui/liquid-glass/kit/glass-sweep.ts:715`), e o `role="status"` fica dentro do botão (`shared/ui/liquid-glass/kit/glass-action-button.tsx:377`). A sonda leu a árvore de acessibilidade: aos 956 ms o texto virou "Login confirmado" com zero `status` na árvore; o `status` só apareceu aos 2402 ms, já com o texto pronto. O mesmo vale para "Entrando". Com menos movimento, o `status` está na árvore nas duas mudanças. Não foi testado com um leitor real, então não está provado que o anúncio se perde. É nota porque não envolve dinheiro, dado, recusa nem código. Correção menor, se o Caio quiser: um `role="status"` em `features/auth/ui/LoginForm.tsx`, fora do botão e de `.controls`, com "Login confirmado" quando `phase === 'confirmed'`; com menos movimento, o aviso pode sair duas vezes.
- LOGIN-07: o teste conta mudanças de `data-phase`, que não separam dois envios sobrepostos (`e2e/login.e2e.ts:16`). A sonda contou as chamadas do envio simulado: uma só em todos os casos.
- O preenchimento automático real de senha salva e um celular real não foram testados (`features/auth/ui/Access.module.css:237` e `:408` tratam esses casos). A sonda só mostrou que valores digitados antes de o script carregar são mantidos e enviados.
- `.specs/features/login/proofs.md:10` a `:18` tem 9 linhas sem aprovação: C1 a C8, que dependem do julgamento das telas, e LOGIN-01, que depende de C1. Não foram julgadas aqui.
- `.specs/features/login/proofs.md:4`: o arquivo foi gerado com a árvore suja: `e2e/`, `playwright.config.ts` e a linha `e2e` do `package.json` ainda não têm commit.
