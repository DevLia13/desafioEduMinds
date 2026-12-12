# EduMind$ · Tela de microlição "Necessidade ou desejo?"

Desafio técnico **TT-2**, Edital nº 01/2026 (FAPESP · Projeto EduMind$, Etapa 2).

A entrega tem três partes: a tela de microlição com quiz (Parte 1), as melhorias de acessibilidade (Parte 2) e o relatório de testes da `pagina_teste.html` (Parte 3).

| Celular: leitura | Celular: resposta errada | Celular: resultado |
|---|---|---|
| ![Tela inicial no celular](docs/img/celular-inicio.png) | ![Pergunta respondida com erro no celular](docs/img/celular-erro.png) | ![Tela de resultado no celular](docs/img/celular-resultado.png) |

![Tela no computador, com o texto e o quiz lado a lado](docs/img/computador-quiz.png)

---

## 1. Como abrir

O projeto não precisa de instalação nem de build.

1. Baixe ou clone o repositório.
2. Abra o `index.html` no navegador (com dois cliques ou arrastando o arquivo para a janela).

A fonte Nunito vem do Google Fonts. Sem internet, a tela continua funcionando com a fonte do sistema.

**Para ver no tamanho de celular:** no Chrome ou no Edge, aperte `F12` e depois `Ctrl+Shift+M`.

**Para publicar no GitHub Pages:** vá em *Settings → Pages → Deploy from a branch*, escolha a branch `main` e a pasta `/ (root)`. A página fica em `https://<usuario>.github.io/<repositorio>/`.

### Estrutura

```
index.html          tela (HTML semântico; ilustração e medalha em SVG no próprio arquivo)
css/styles.css      estilos, divididos em seções numeradas (tokens, base, cabeçalho, layout…)
js/quiz.js          dados das 3 perguntas + lógica do quiz e do resultado
docs/img/           capturas de tela usadas neste README
pagina_teste.html   página recebida para a Parte 3 (sem alterações)
```

---

## 2. Decisões tomadas

### Tecnologia
- **HTML, CSS e JavaScript puros.** São 3 arquivos que abrem direto no navegador, fáceis de ler e de alterar ao vivo na entrevista. O quiz tem pouco estado (pergunta atual e lista de acertos), então um framework não traria ganho real.
- **Dados separados da lógica.** As perguntas ficam no array `PERGUNTAS` em `js/quiz.js`. Cada uma guarda enunciado, alternativas, índice da correta e as mensagens de acerto e de erro. Para trocar ou acrescentar uma pergunta, basta mexer nesse array.
- **Uma página, duas telas.** A "Tela 1" (leitura e quiz) e a "Tela 2" (resultado) são duas seções. O JavaScript alterna entre elas com o atributo `hidden`.

### Design visual
- **Cores do mockup:** verde `#0F766E` (principal) e amarelo `#FBBF24` (destaque). Todas as cores estão em variáveis CSS no `:root`, então a paleta pode ser trocada em um só lugar.
- **Fonte Nunito.** É arredondada e amigável para o público adolescente e continua legível em textos longos.
- **Ilustração própria em SVG.** O lado "PRECISO" tem um caderno e uma maçã, e o lado "QUERO", um fone e um tênis, com um "ou" no meio. O desenho resume a lição antes da leitura e não depende de arquivo externo.
- **Destaques no texto.** "Necessidades" e "Desejos" viraram etiquetas nas mesmas cores da ilustração (verde e amarelo). A dica das 48 horas fica em uma caixa com ícone de lâmpada, para se destacar como algo prático. O texto da lição é o do enunciado, sem cortes.
- **Progresso do quiz.** Há uma barra de 3 etapas acima da pergunta, e cada etapa fica verde (acerto) ou vermelha (erro) logo após a resposta.
- **Pergunta respondida.** As alternativas são travadas. A escolhida e a correta são marcadas com cor, ícone (✓ ou ×) e texto escondido para leitores de tela. A correta aparece mesmo quando a pessoa erra, porque mostrar a resposta certa reforça o aprendizado.
- **Resultado.** A tela mostra uma medalha, 3 estrelas que acendem conforme os acertos e uma frase que muda com a nota: "Vamos tentar de novo?", "Bom começo!", "Quase lá!" ou "Mandou muito bem!". Quem acerta as 3 vê também um confete.
- **Resumo das respostas.** Cada pergunta aparece com um título curto ("Necessidade do Lucas", "Mesada da Bianca"), para a lista caber bem no celular.
- **Botões.** Têm efeito de "pressionar" (sombra inferior) e altura mínima de 52 px. As alternativas têm 56 px, um alvo confortável para o dedo.

### Responsividade
- **Celular primeiro.** O CSS base é de uma coluna, e o layout muda a partir de **860 px**.
- **No celular:**
  - Os cartões ocupam a largura toda.
  - O botão "Próxima pergunta" fica fixo no rodapé (`position: sticky`), como no mockup.
- **No computador:**
  - O texto e o quiz ficam lado a lado.
  - O quiz acompanha a rolagem do texto (`sticky`).
  - A largura máxima é de 1120 px.
- **Título:** usa `clamp()` para crescer de forma suave entre os tamanhos de tela.

### Casos não previstos no enunciado
- **"Continuar a trilha":** a próxima lição não existe neste protótipo, então o botão mostra o aviso "Lição 4 desbloqueada! (protótipo…)".
- **"Refazer o quiz":** zera as respostas e volta para a pergunta 1, mantendo o texto da lição na tela.
- **Último botão do quiz:** na última pergunta, ele passa a se chamar "Ver resultado".

---

## 3. Acessibilidade (Parte 2)

| Prática | O que foi feito |
|---|---|
| **Contraste** | Texto principal `#1F2933` sobre branco (14,7:1). Texto secundário `#475569` (7,6:1). Verde `#0F766E` com texto branco (5,5:1). Mensagens de acerto e de erro em verde e vermelho escuros sobre fundo claro (acima de 7:1). Borda das alternativas `#7C8DA5` (3,3:1, atendendo à regra de contraste de componentes, WCAG 1.4.11). |
| **Texto alternativo** | A ilustração e a medalha são SVG com `role="img"`, `<title>` e `<desc>`, que descrevem o conteúdo da imagem. Ícones só decorativos (lâmpada, ✓, ×, setas, estrelas, confete) têm `aria-hidden="true"`. |
| **Navegação por teclado** | Todas as alternativas e ações são `<button>`, acessíveis com `Tab`, `Enter` e `Espaço`. O foco tem um anel amarelo bem visível (`:focus-visible`). Há um link "Pular para o quiz" no topo. Depois de responder, o foco vai para "Próxima pergunta". Ao trocar de pergunta, o foco vai para o quiz, e ao terminar, para a tela de resultado. |
| **Rótulos do quiz** | Cada pergunta é um `<fieldset>`, com o enunciado como `<legend>`. As alternativas são lidas como "Alternativa a: …". Depois da resposta, leitores de tela ouvem "(resposta correta)" ou "(sua resposta, incorreta)". O contador "Pergunta X de 3" dá nome à seção. |
| **Anúncio do feedback** | A mensagem de acerto ou erro fica em `role="status"` com `aria-live="polite"`, então é lida automaticamente. |
| **Não depender só da cor** | Acerto e erro sempre têm cor, ícone e texto juntos ("Acertou!", "Ainda não.", "acertou" e "errou" no resumo). |
| **Estrutura semântica** | Usa `header`, `main`, `article`, `section`, `aside` e `figure`, com um único `h1`, além de `lang="pt-BR"` e `<q>` nas perguntas da dica. |
| **Progresso** | A barra da trilha tem `role="progressbar"` com `aria-valuenow` e `aria-valuetext="Lição 3 de 8"`. |
| **Movimento e alto contraste** | Com `prefers-reduced-motion`, animações e confete são desligados. Com `forced-colors` (alto contraste do Windows), as bordas de acerto e erro ficam mais grossas. |
| **Zoom e toque** | Tamanhos em `rem`, nenhum bloqueio de zoom no `viewport` e alvos de toque de pelo menos 52 px. |

---

## 4. Relatório de testes (Parte 3)

**Página testada:** `pagina_teste.html` (Simulador de meta de poupança), sem nenhuma correção.

**Ambiente:** Microsoft Edge 159.0.4402.55 no Windows 11, em dois tamanhos:
- computador: janela de 1366 × 768;
- celular: emulação de 390 × 844 (`F12` → `Ctrl+Shift+M`).

### Defeito 1: layout quebra no celular e o campo "Quanto você guarda por semana" fica fora da tela
- **Passos para reproduzir:**
  1. Abra `pagina_teste.html`.
  2. Aperte `F12` e depois `Ctrl+Shift+M`.
  3. Escolha uma largura de celular (390 px).
- **Resultado esperado:** o formulário se ajusta à largura da tela, com os campos empilhados e sem rolagem lateral.
- **Resultado obtido:**
  - O cartão branco tem largura fixa de 760 px (`.container { width: 760px }`) e passa da borda da tela.
  - O campo "Quanto você guarda por semana (R$)" fica escondido à direita, e é preciso rolar para o lado para vê-lo.
  - Os dois campos de valor continuam lado a lado (`.linha` com `display: flex`, sem quebra de linha).
  - ![Página de teste no celular, cortada](docs/img/defeito-celular.png)
- **Gravidade:** alta. Em celular, o usuário pode nem perceber que existe um campo obrigatório.
- **Dispositivo/navegador:** Edge 159, emulação de celular 390 × 844.

### Defeito 2: o número de semanas é arredondado para baixo e fica errado
- **Passos para reproduzir:**
  1. Em "Valor da meta", digite `200`.
  2. Em "Quanto você guarda por semana", digite `30`.
  3. Clique em **Calcular**.
- **Resultado esperado:** "… em **7** semanas". Em 6 semanas a pessoa junta R$ 180,00, que ainda não chega a R$ 200,00.
- **Resultado obtido:**
  - A página diz "… você atinge a sua meta em **6** semanas.". O código usa `Math.floor` em vez de `Math.ceil`.
  - Com meta `20` e `30` por semana, aparece "em **0** semanas".
- **Gravidade:** alta. É o cálculo principal da página, e ele dá uma informação financeira errada.
- **Dispositivo/navegador:** Edge 159, computador (1366 × 768) e celular emulado.

### Defeito 3: aceita valor por semana zero ou negativo e mostra "Infinity" ou semanas negativas
- **Passos para reproduzir:**
  1. Em "Valor da meta", digite `200`.
  2. Em "Quanto você guarda por semana", digite `0` e clique em **Calcular**.
  3. Repita com `-30`.
- **Resultado esperado:** uma mensagem pedindo um valor maior que zero, sem cálculo.
- **Resultado obtido:**
  - Com `0`: "Guardando R$ 0,00 por semana, você atinge a sua meta em **Infinity** semanas."
  - Com `-30`: "Guardando R$ -30,00 por semana, você atinge a sua meta em **-7** semanas."
  - A meta também aceita zero ou valores negativos.
- **Gravidade:** média. A mensagem não faz sentido, mas só aparece com entradas inválidas.
- **Dispositivo/navegador:** Edge 159, computador (1366 × 768).

### Defeito 4: o botão "Limpar" apaga os campos, mas o resultado antigo continua na tela
- **Passos para reproduzir:**
  1. Preencha meta `200` e `30` por semana.
  2. Clique em **Calcular**.
  3. Clique em **Limpar**.
- **Resultado esperado:** os campos e a caixa de resultado são apagados.
- **Resultado obtido:**
  - Os campos ficam vazios, mas a caixa verde continua mostrando "… em 6 semanas.".
  - O resultado parece pertencer a dados que não existem mais, porque a função de limpar não esconde nem esvazia `#resultado`.
- **Gravidade:** média. O resultado exibido não corresponde ao formulário e pode confundir o usuário.
- **Dispositivo/navegador:** Edge 159, computador (1366 × 768) e celular emulado.

### Defeito 5: o link "Ver dicas de economia" está quebrado
- **Passos para reproduzir:**
  1. Abra a página.
  2. Clique em **Ver dicas de economia**, abaixo dos botões.
- **Resultado esperado:** abrir a página de dicas de economia.
- **Resultado obtido:** o navegador mostra erro de arquivo não encontrado. O link aponta para `dicas-de-economia.html`, que não existe junto com a página.
- **Gravidade:** média. Um recurso oferecido ao usuário não funciona, mas o simulador continua utilizável.
- **Dispositivo/navegador:** Edge 159, computador (1366 × 768) e celular emulado.

### Observações menores (fora dos 5 defeitos)
- **Plural fixo:** o texto sempre usa "semanas", mesmo quando o resultado é 1.
- **Enter não calcula:** os campos não estão em um `<form>`, então apertar Enter não faz o cálculo.
- **Borda dos campos fraca:** a cor `#9AA5B1` tem contraste de cerca de 2,6:1 com o branco, abaixo do mínimo de 3:1 para componentes (WCAG 1.4.11).

---

## Declaração de uso de inteligência artificial

Usei IA neste desafio? (X) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Para que usei | O que mudei ou conferi depois |
|---|---|---|---|
| Estrutura da tela | Claude Opus 5.5 (Anthropic), via Claude Code no VS Code | Gerar código (HTML semântico da tela, ilustração e medalha em SVG) | Corrigi bugs de tela que estavam presentes e conferi o código |
| Estilo e responsividade | Claude Opus 5.5 (Anthropic), via Claude Code no VS Code | Gerar código (CSS, layout para celular e computador, animações) | Corrigi bugs de tela que estavam presentes e conferi o código |
| Quiz | Claude Opus 5.5 (Anthropic), via Claude Code no VS Code | Gerar código (lógica do quiz e do resultado em `js/quiz.js`); corrigir erro de rolagem ao mostrar o resultado | Corrigi bugs de tela que estavam presentes e conferi o código |
| Acessibilidade | Claude Opus 5.5 (Anthropic), via Claude Code no VS Code | Gerar código e escrever documentação (atributos ARIA, foco, contraste) | Corrigi bugs de tela que estavam presentes e conferi o código |
| Relatório de testes | Claude Opus 5.5 (Anthropic), via Claude Code no VS Code | Encontrar e reproduzir os defeitos com o Edge em modo automatizado; escrever o relatório | Reproduzi os defeitos no navegador e conferi os passos, resultados e gravidades |
| Outra (capturas de tela) | Claude Opus 5.5 (Anthropic), via Claude Code no VS Code | Gerar as imagens de `docs/img/` com o Edge em modo automatizado | Conferi se as imagens mostram a versão atual da tela.
