/* ==========================================================
   EduMind$ · Quiz da microlição "Necessidade ou desejo?"
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Dados do quiz (texto do enunciado) ---------- */
  var PERGUNTAS = [
    {
      enunciado: 'Qual destes itens é uma necessidade para o Lucas?',
      resumo: 'Necessidade do Lucas',
      opcoes: ['Uma capa nova para o celular', 'O caderno para as aulas', 'Um lanche na cantina'],
      correta: 1,
      acerto: { titulo: 'Acertou!', texto: 'O caderno é essencial para os estudos.' },
      erro: { titulo: 'Ainda não.', texto: 'Esse item pode esperar; o caderno é essencial para os estudos.' }
    },
    {
      enunciado: 'Qual atitude ajuda a separar necessidade de desejo antes de comprar?',
      resumo: 'Atitude antes de comprar',
      opcoes: ['Comprar logo para não perder a promoção', 'Esperar 48 horas e perguntar se precisa mesmo', 'Comprar o que os amigos têm'],
      correta: 1,
      acerto: { titulo: 'Isso!', texto: 'Esperar ajuda a evitar compras por impulso.' },
      erro: { titulo: 'Ainda não.', texto: 'Dar um tempo antes de comprar ajuda a decidir melhor.' }
    },
    {
      enunciado: 'Bianca tem R$ 50,00 de mesada. Ela precisa pagar R$ 20,00 de condução nesta semana e quer um lanche de R$ 35,00. O que faz mais sentido?',
      resumo: 'Mesada da Bianca',
      opcoes: ['Comprar o lanche e ver depois como paga a condução', 'Pagar a condução e usar o que sobra com o lanche ou guardar', 'Pedir dinheiro emprestado para fazer os dois'],
      correta: 1,
      acerto: { titulo: 'Muito bem!', texto: 'Primeiro a necessidade, depois o desejo.' },
      erro: { titulo: 'Ainda não.', texto: 'A condução é uma necessidade e vem antes do lanche.' }
    }
  ];

  var LETRAS = ['a', 'b', 'c', 'd'];

  var MENSAGENS_RESULTADO = [
    'Vamos tentar de novo?',
    'Bom começo!',
    'Quase lá!',
    'Mandou muito bem!'
  ];

  /* Ícones SVG reutilizados (decorativos: o significado está no texto) */
  var ICONE_CERTO = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICONE_ERRADO = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

  /* ---------- Estado ---------- */
  var estado = { atual: 0, respostas: [] }; // respostas[i] = true (acertou) / false (errou)

  /* ---------- Elementos ---------- */
  var el = {
    telaLicao: document.getElementById('tela-licao'),
    telaResultado: document.getElementById('tela-resultado'),
    quiz: document.getElementById('quiz'),
    passos: document.querySelectorAll('.quiz__step'),
    contador: document.getElementById('quiz-contador'),
    pergunta: document.getElementById('quiz-pergunta'),
    opcoes: document.getElementById('quiz-opcoes'),
    feedback: document.getElementById('quiz-feedback'),
    proxima: document.getElementById('botao-proxima'),
    acertos: document.getElementById('resultado-acertos'),
    mensagem: document.getElementById('resultado-mensagem'),
    lista: document.getElementById('resultado-lista'),
    estrelas: document.querySelectorAll('.star'),
    continuar: document.getElementById('botao-continuar'),
    refazer: document.getElementById('botao-refazer'),
    aviso: document.getElementById('aviso-continuar')
  };

  /* ---------- Renderização da pergunta ---------- */
  function mostrarPergunta() {
    var p = PERGUNTAS[estado.atual];
    var total = PERGUNTAS.length;

    el.contador.textContent = 'Pergunta ' + (estado.atual + 1) + ' de ' + total;
    el.pergunta.textContent = p.enunciado;
    el.feedback.hidden = true;
    el.feedback.innerHTML = '';
    el.proxima.hidden = true;

    el.opcoes.innerHTML = '';
    p.opcoes.forEach(function (texto, i) {
      var item = document.createElement('li');
      var botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'option';
      botao.dataset.indice = String(i);
      botao.innerHTML =
        '<span class="option__letter" aria-hidden="true">' + LETRAS[i] + '</span>' +
        '<span class="option__text"><span class="visually-hidden">Alternativa ' + LETRAS[i] + ': </span>' + texto + '</span>' +
        '<span class="option__mark"></span>';
      botao.addEventListener('click', function () { responder(i); });
      item.appendChild(botao);
      el.opcoes.appendChild(item);
    });

    atualizarPassos();
  }

  function atualizarPassos() {
    el.passos.forEach(function (passo, i) {
      passo.className = 'quiz__step';
      if (i < estado.respostas.length) {
        passo.classList.add(estado.respostas[i] ? 'is-ok' : 'is-err');
      } else if (i === estado.atual) {
        passo.classList.add('is-current');
      }
    });
  }

  /* ---------- Resposta ---------- */
  function responder(indice) {
    var p = PERGUNTAS[estado.atual];
    var acertou = indice === p.correta;
    estado.respostas[estado.atual] = acertou;

    // Trava as alternativas e marca escolhida/correta (cor + ícone + texto, nunca só cor)
    var botoes = el.opcoes.querySelectorAll('.option');
    botoes.forEach(function (b, i) {
      b.disabled = true;
      var marca = b.querySelector('.option__mark');
      if (i === p.correta) {
        b.classList.add('is-correct');
        marca.innerHTML = ICONE_CERTO;
        b.querySelector('.option__text').insertAdjacentHTML('beforeend',
          '<span class="visually-hidden"> (resposta correta)</span>');
      } else if (i === indice) {
        b.classList.add('is-wrong');
        marca.innerHTML = ICONE_ERRADO;
        b.querySelector('.option__text').insertAdjacentHTML('beforeend',
          '<span class="visually-hidden"> (sua resposta, incorreta)</span>');
      }
    });

    var msg = acertou ? p.acerto : p.erro;
    el.feedback.className = 'feedback ' + (acertou ? 'feedback--ok' : 'feedback--err');
    el.feedback.innerHTML =
      '<span class="feedback__icon">' + (acertou ? ICONE_CERTO : ICONE_ERRADO) + '</span>' +
      '<p><strong>' + msg.titulo + '</strong> ' + msg.texto + '</p>';
    el.feedback.hidden = false;

    var ultima = estado.atual === PERGUNTAS.length - 1;
    el.proxima.firstChild.nodeValue = ultima ? 'Ver resultado ' : 'Próxima pergunta ';
    el.proxima.hidden = false;

    atualizarPassos();
    // Leva o foco ao botão seguinte; o aria-live anuncia o feedback.
    el.proxima.focus();
  }

  function avancar() {
    if (estado.atual < PERGUNTAS.length - 1) {
      estado.atual += 1;
      mostrarPergunta();
      el.quiz.focus({ preventScroll: true });
      el.quiz.scrollIntoView({ block: 'start', behavior: preferirMenosMovimento() ? 'auto' : 'smooth' });
    } else {
      mostrarResultado();
    }
  }

  /* ---------- Resultado ---------- */
  function mostrarResultado() {
    var acertos = estado.respostas.filter(Boolean).length;

    el.acertos.textContent = acertos;
    el.mensagem.textContent = MENSAGENS_RESULTADO[acertos];
    el.estrelas.forEach(function (s, i) { s.classList.toggle('is-on', i < acertos); });
    el.telaResultado.classList.toggle('is-perfect', acertos === PERGUNTAS.length);
    el.aviso.textContent = '';

    el.lista.innerHTML = '';
    PERGUNTAS.forEach(function (p, i) {
      var ok = estado.respostas[i];
      var li = document.createElement('li');
      li.className = 'result__item';
      li.innerHTML =
        '<span class="result__item-text">' +
          '<span class="result__item-title">Pergunta ' + (i + 1) + '</span>' +
          '<span class="result__item-question">' + p.resumo + '</span>' +
        '</span>' +
        '<span class="pill ' + (ok ? 'pill--ok' : 'pill--err') + '">' +
          (ok ? ICONE_CERTO + 'acertou' : ICONE_ERRADO + 'errou') +
        '</span>';
      el.lista.appendChild(li);
    });

    el.telaLicao.hidden = true;
    el.telaResultado.hidden = false;
    window.scrollTo(0, 0);
    el.telaResultado.focus({ preventScroll: true });
  }

  function refazer() {
    estado = { atual: 0, respostas: [] };
    el.telaResultado.hidden = true;
    el.telaLicao.hidden = false;
    mostrarPergunta();
    el.quiz.scrollIntoView({ block: 'start' });
    el.quiz.focus({ preventScroll: true });
  }

  function preferirMenosMovimento() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ---------- Eventos ---------- */
  el.proxima.addEventListener('click', avancar);
  el.refazer.addEventListener('click', refazer);
  el.continuar.addEventListener('click', function () {
    // Protótipo: a próxima lição não existe, então só avisamos.
    el.aviso.textContent = 'Lição 4 desbloqueada! (protótipo: a próxima lição ainda não existe)';
  });

  mostrarPergunta();
})();
