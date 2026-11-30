const formulario = document.querySelector('#teste-c');
const entradas = document.querySelector('#entradas');
const saida = document.querySelector('#saida');

function simularContador(texto) {
  let restante = texto.trim();
  let total = 0;
  if (!restante) return 'Digite pelo menos um número inteiro.';

  while (restante) {
    const leitura = restante.match(/^[+-]?\d+/);
    if (!leitura) return 'Erro! Digite apenas números inteiros.';
    const numero = Number(leitura[0]);
    if (numero < -2147483648 || numero > 2147483647) {
      return 'Use um inteiro entre −2147483648 e 2147483647.';
    }
    if (numero === 0) {
      return total === 1 ? 'Foi digitado 1 número.' : 'Foram digitados ' + total + ' números.';
    }
    total += 1;
    restante = restante.slice(leitura[0].length).trimStart();
  }
  const contagem = total === 1 ? '1 entrada lida.' : total + ' entradas lidas.';
  return contagem + ' Acrescente 0 para encerrar.';
}

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  saida.textContent = simularContador(entradas.value);
});
