const anterior = document.getElementById('anterior');
const atual = document.getElementById('atual');
const botoes = document.querySelectorAll('button');

let operacao = undefined;
let valorAnterior = '';
let valorAtual = '0';

function atualizarDisplay() {
  atual.textContent = valorAtual;
  anterior.textContent = valorAnterior ? `${valorAnterior} ${operacao || ''}` : '';
}

function limpar() {
  valorAnterior = '';
  valorAtual = '0';
  operacao = undefined;
  atualizarDisplay();
}

function apagar() {
  if (valorAtual.length <= 1) valorAtual = '0';
  else valorAtual = valorAtual.slice(0, -1);
  atualizarDisplay();
}

function adicionarNumero(num) {
  if (num === '.' && valorAtual.includes('.')) return;
  if (valorAtual === '0' && num !== '.') valorAtual = '';
  valorAtual += num;
  atualizarDisplay();
}

function escolherOperacao(op) {
  if (valorAtual === '') return;
  if (valorAnterior !== '') calcular();
  operacao = op;
  valorAnterior = valorAtual;
  valorAtual = '0';
  atualizarDisplay();
}

function calcular() {
  const anteriorNum = parseFloat(valorAnterior);
  const atualNum = parseFloat(valorAtual);
  if (isNaN(anteriorNum) || isNaN(atualNum)) return;

  let resultado;
  switch (operacao) {
    case '+': resultado = anteriorNum + atualNum; break;
    case '-': resultado = anteriorNum - atualNum; break;
    case '×': resultado = anteriorNum * atualNum; break;
    case '÷': resultado = anteriorNum / atualNum; break;
    default: return;
  }

  valorAtual = resultado.toString();
  operacao = undefined;
  valorAnterior = '';
  atualizarDisplay();
}

botoes.forEach(btn => {
  const num = btn.dataset.num;
  const op = btn.dataset.op;
  const action = btn.dataset.action;

  if (num) btn.addEventListener('click', () => adicionarNumero(num));
  if (op) btn.addEventListener('click', () => escolherOperacao(op));
  if (action === 'clear') btn.addEventListener('click', limpar);
  if (action === 'del') btn.addEventListener('click', apagar);
  if (action === 'equals') btn.addEventListener('click', calcular);
});

atualizarDisplay();
