# Login screens

**Verifier**: independent sub-agent (author != verifier)
**Round**: 1

Fotos novas, tiradas em http://localhost:3107/login no Chrome, 1287×728 e 390×844, escala 1x, com menos movimento. Senha de oito caracteres, como nas capturas. O indicador do Next.js não aparece em nenhuma foto.

| Screen | Compared with | Verdict | Finding |
| --- | --- | --- | --- |
| `captures/login-inicial-desktop.running.png` | `captures/login-inicial-desktop.png` | diverges | 3 rows differ; user: "Diferenças que recomendo aceitar - aceito todas" |
| `captures/login-inicial-mobile.running.png` | `captures/login-inicial-mobile.png` | diverges | 3 rows differ; user: "Diferenças que recomendo aceitar - aceito todas" |
| `captures/login-campos-invalidos-desktop.running.png` | `captures/login-campos-invalidos-desktop.png` | diverges | 6 rows differ; user: "Diferenças que recomendo aceitar - aceito todas", "2px aprovado" |
| `captures/login-campos-invalidos-mobile.running.png` | `captures/login-campos-invalidos-mobile.png` | diverges | 6 rows differ; user: "Diferenças que recomendo aceitar - aceito todas", "2px aprovado" |
| `captures/login-enviando-desktop.running.png` | `captures/login-enviando-desktop.png` | diverges | 6 rows differ; user: "Diferenças que recomendo aceitar - aceito todas" |
| `captures/login-enviando-mobile.running.png` | `captures/login-enviando-mobile.png` | diverges | 6 rows differ; user: "Diferenças que recomendo aceitar - aceito todas" |
| `captures/login-confirmado-desktop.running.png` | `captures/login-confirmado-desktop.png` | diverges | 6 rows differ; user: "Diferenças que recomendo aceitar - aceito todas" |
| `captures/login-confirmado-mobile.running.png` | `captures/login-confirmado-mobile.png` | diverges | 6 rows differ; user: "Diferenças que recomendo aceitar - aceito todas" |

Depois desta rodada, as mensagens de erro subiram 2px. As duas fotos de campos inválidos foram refeitas pelo autor da correção, não por este julgamento; as linhas abaixo descrevem as fotos anteriores.

### `captures/login-inicial-desktop.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, alinhada à esquerda do cartão | same |  |
| carteira preta à direita, inclinada, com a marca vermelha | same |  |
| arranjo: logo e cartão à esquerda, carteira à direita, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same |  |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. |
| altura dos campos: 44px | differs | 46px |
| textos "Digite o seu e-mail" e "Digite a sua senha", em cinza, 16px | same | Deslocados para dar lugar ao ícone. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same |  |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão "ENTRAR": pílula vinho de 48px, borda metálica, largura do formulário | same | Vinho mais uniforme, com a seta em uma gota separada à direita, previsto em Differences. O texto fica no centro da parte maior. |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same |  |
| link "Voltar para Home.", centralizado, sublinhado | same |  |

### `captures/login-inicial-mobile.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, centralizada | same |  |
| arranjo: logo e cartão em uma coluna, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same |  |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. |
| altura dos campos: 44px | differs | 46px |
| textos "Digite o seu e-mail" e "Digite a sua senha", em cinza, 16px | same | Deslocados para dar lugar ao ícone. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same |  |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão "ENTRAR": pílula vinho de 48px, borda metálica, largura do formulário | same | Vinho mais uniforme, com a seta em uma gota separada à direita, previsto em Differences. O texto fica no centro da parte maior. |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same |  |
| link "Voltar para Home.", centralizado, sublinhado | same |  |

### `captures/login-campos-invalidos-desktop.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, alinhada à esquerda do cartão | same |  |
| carteira preta à direita, inclinada, com a marca vermelha | same |  |
| arranjo: logo e cartão à esquerda, carteira à direita, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same |  |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. |
| altura dos campos: 44px | differs | 46px |
| textos "Digite o seu e-mail" e "Digite a sua senha", em cinza, 16px | same | Deslocados para dar lugar ao ícone. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| borda dos campos com erro: linha rosada de 1px na própria borda | differs | Anel rosado de 2px por fora do campo, com um vão entre o anel e o campo |
| foco no campo de e-mail: halo vinho de 3px em volta, que só ele tem | differs | Sem halo; e-mail e senha têm o mesmo anel, e não dá para ver qual está com o foco |
| mensagens "Informe o e-mail." e "Informe a senha.", rosadas, 13px, com ícone de exclamação | same |  |
| espaço das mensagens: 8px abaixo do campo e 14px até o rótulo "Senha" | differs | 5px abaixo do anel e 10px até o rótulo "Senha"; as duas mensagens ficam 4px mais baixas em relação aos rótulos, mais perto da linha seguinte |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same |  |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão "ENTRAR": pílula vinho de 48px, borda metálica, largura do formulário | same | Vinho mais uniforme, com a seta em uma gota separada à direita, previsto em Differences. O texto fica no centro da parte maior. |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same |  |
| link "Voltar para Home.", centralizado, sublinhado | same |  |

### `captures/login-campos-invalidos-mobile.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, centralizada | same |  |
| arranjo: logo e cartão em uma coluna, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same |  |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. |
| altura dos campos: 44px | differs | 46px |
| textos "Digite o seu e-mail" e "Digite a sua senha", em cinza, 16px | same | Deslocados para dar lugar ao ícone. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| borda dos campos com erro: linha rosada de 1px na própria borda | differs | Anel rosado de 2px por fora do campo, com um vão entre o anel e o campo |
| foco no campo de e-mail: halo vinho de 3px em volta, que só ele tem | differs | Sem halo; e-mail e senha têm o mesmo anel, e não dá para ver qual está com o foco |
| mensagens "Informe o e-mail." e "Informe a senha.", rosadas, 13px, com ícone de exclamação | same |  |
| espaço das mensagens: 8px abaixo do campo e 14px até o rótulo "Senha" | differs | 5px abaixo do anel e 10px até o rótulo "Senha"; as duas mensagens ficam 4px mais baixas em relação aos rótulos, mais perto da linha seguinte |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same |  |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão "ENTRAR": pílula vinho de 48px, borda metálica, largura do formulário | same | Vinho mais uniforme, com a seta em uma gota separada à direita, previsto em Differences. O texto fica no centro da parte maior. |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same |  |
| link "Voltar para Home.", centralizado, sublinhado | same |  |

### `captures/login-enviando-desktop.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, alinhada à esquerda do cartão | same |  |
| carteira preta à direita, inclinada, com a marca vermelha | same |  |
| arranjo: logo e cartão à esquerda, carteira à direita, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same | Apagado no envio, previsto em Differences. |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. Botão de limpar o e-mail à direita, também previsto. Apagado no envio, previsto em Differences. |
| altura dos campos: 44px | differs | 46px |
| texto digitado no e-mail: "caio@exemplo.com" em creme, peso normal | differs | Mesmo texto e mesmo tamanho, em branco apagado e com peso maior (500) |
| senha: oito pontos | same | Oito pontos, um pouco mais juntos, no desenho do input novo. Apagado no envio, previsto em Differences. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. Apagado no envio, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same | Apagado no envio, previsto em Differences. |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão: pílula vinho de 48px, borda metálica, largura do formulário, com "ENTRANDO" | same | Action Button em vinho mais uniforme, já inteiro, previsto em Differences. |
| botão só com texto, sem ícone | differs | Círculo de carregamento branco à direita; Differences fala da seta, não deste ícone |
| "ENTRANDO" no centro do botão | differs | Texto cerca de 9px à esquerda do centro |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same | Apagado no envio, previsto em Differences. |
| link "Voltar para Home.", centralizado, sublinhado | same | Apagado no envio, previsto em Differences. |

### `captures/login-enviando-mobile.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, centralizada | same |  |
| arranjo: logo e cartão em uma coluna, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same | Apagado no envio, previsto em Differences. |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. Botão de limpar o e-mail à direita, também previsto. Apagado no envio, previsto em Differences. |
| altura dos campos: 44px | differs | 46px |
| texto digitado no e-mail: "caio@exemplo.com" em creme, peso normal | differs | Mesmo texto e mesmo tamanho, em branco apagado e com peso maior (500) |
| senha: oito pontos | same | Oito pontos, um pouco mais juntos, no desenho do input novo. Apagado no envio, previsto em Differences. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. Apagado no envio, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same | Apagado no envio, previsto em Differences. |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão: pílula vinho de 48px, borda metálica, largura do formulário, com "ENTRANDO" | same | Action Button em vinho mais uniforme, já inteiro, previsto em Differences. |
| botão só com texto, sem ícone | differs | Círculo de carregamento branco à direita; Differences fala da seta, não deste ícone |
| "ENTRANDO" no centro do botão | differs | Texto cerca de 9px à esquerda do centro |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same | Apagado no envio, previsto em Differences. |
| link "Voltar para Home.", centralizado, sublinhado | same | Apagado no envio, previsto em Differences. |

### `captures/login-confirmado-desktop.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, alinhada à esquerda do cartão | same |  |
| carteira preta à direita, inclinada, com a marca vermelha | same |  |
| arranjo: logo e cartão à esquerda, carteira à direita, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same |  |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. Botão de limpar o e-mail à direita, também previsto. |
| altura dos campos: 44px | differs | 46px |
| texto digitado no e-mail: "caio@exemplo.com" em creme, peso normal | differs | Mesmo texto e mesmo tamanho, em branco puro e com peso maior (500) |
| senha: oito pontos | same | Oito pontos, um pouco mais juntos, no desenho do input novo. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same |  |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão: pílula vinho de 48px, borda metálica, largura do formulário, com "LOGIN CONFIRMADO" | same | Action Button em vinho mais uniforme, já inteiro, previsto em Differences. |
| botão só com texto, sem ícone | differs | Sinal de confirmação (✓) branco à direita; Differences fala da seta, não deste ícone |
| "LOGIN CONFIRMADO" no centro do botão | differs | Texto cerca de 9px à esquerda do centro |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same |  |
| link "Voltar para Home.", centralizado, sublinhado | same |  |

### `captures/login-confirmado-mobile.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| fundo preto com ondas vermelhas e pontos, nas mesmas posições | same |  |
| logo CARTERA no topo, centralizada | same |  |
| arranjo: logo e cartão em uma coluna, tudo dentro da janela, sem rolagem | same |  |
| cartão: mesma largura e posição horizontal, fundo escuro, borda fina rosada, cantos de 16px | same | Vidro com o fundo aparecendo e cantos de 20px, previsto em Differences. Fica 15px mais alto e, por estar centralizado, começa 8px acima. A sombra em volta é mais leve, parte do mesmo card novo. |
| cabeçalho: altura de 109px, fundo quase preto e linha divisória | same | Degradê de preto para vinho e linha em vinho metálico, previsto em Differences. |
| título "Sua carteira digital" em creme e "inteligente" em rosado, 28px, centralizado em duas linhas | same |  |
| subtítulo "Login", à esquerda | same |  |
| rótulos "E-mail" e "Senha", texto, tamanho e distância de 96px entre os campos | same |  |
| campos: caixa preta, borda fina rosada, cantos de 12px | same | Pílula do Liquid Glass com ícone de e-mail e de senha, previsto em Differences. Botão de limpar o e-mail à direita, também previsto. |
| altura dos campos: 44px | differs | 46px |
| texto digitado no e-mail: "caio@exemplo.com" em creme, peso normal | differs | Mesmo texto e mesmo tamanho, em branco puro e com peso maior (500) |
| senha: oito pontos | same | Oito pontos, um pouco mais juntos, no desenho do input novo. |
| ícone do olho: 18px de largura visível, cor clara dos rótulos | differs | 16px de largura visível, cinza mais escuro e cerca de 4px mais à esquerda |
| controle "Continuar conectado", desligado | same | Switch do Liquid Glass, maior e com botão branco, previsto em Differences. |
| texto "Continuar conectado", 8px depois do controle | differs | Mesmo texto, 12px depois do controle |
| link "Recuperar senha.", à direita, sublinhado | same |  |
| espaço entre a linha "Continuar conectado" e o botão | same | 15px a mais, previsto em Differences. |
| botão: pílula vinho de 48px, borda metálica, largura do formulário, com "LOGIN CONFIRMADO" | same | Action Button em vinho mais uniforme, já inteiro, previsto em Differences. |
| botão só com texto, sem ícone | differs | Sinal de confirmação (✓) branco à direita; Differences fala da seta, não deste ícone |
| "LOGIN CONFIRMADO" no centro do botão | differs | Texto cerca de 9px à esquerda do centro |
| linha "Não possui conta? Registre-se.", centralizada, 18px abaixo do botão, link em negrito sublinhado | same |  |
| link "Voltar para Home.", centralizado, sublinhado | same |  |
