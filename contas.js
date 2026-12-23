// =====================================================
// contas.js — contas do mês
// =====================================================


// O nome de cada posição de estado.contas

const nomesContas = ['Aluguel', 'Alimentação', 'Internet', 'Água'];

// Nomes para não errar o número

const ALUGUEL = 0;
const ALIMENTACAO = 1;
const INTERNET = 2;
const AGUA = 3;


// Soma um valor em uma conta.
// Exemplo: CriarConta(ALIMENTACAO, 25)

function SomarConta(indice, valor) {

    estado.contas[indice] = estado.contas[indice] + valor;

    salvar();

    desenharContas();

}


// Soma todas as contas

function totalDasContas() {

    let total = 0;

    for (let i = 0; i < estado.contas.length; i++) {
        total = total + estado.contas[i];
    }

    return total;

}


// 50 vira "50,00"

function formatarValor(valor) {

    return valor.toFixed(2).replace('.', ',');

}


function avisoContas(texto) {

    document.getElementById('contas-aviso').textContent = texto;

}


// Mostra as 4 contas e o total na tela

function desenharContas() {

    const lista = document.getElementById('contas-lista');

    lista.innerHTML = '';

    for (let i = 0; i < nomesContas.length; i++) {

        const linha = document.createElement('p');

        linha.textContent =
            nomesContas[i] + ': ' + formatarValor(estado.contas[i]) + ' R$';

        lista.appendChild(linha);

    }

    document.getElementById('contas-total').textContent =
        formatarValor(totalDasContas()) + ' R$';

}

desenharContas()
// Paga tudo de uma vez

function pagarContas() {

    const total = totalDasContas();

    if (total === 0) {
        avisoContas('Você não tem contas para pagar.');
        return;
    }

    if (estado.dinheiro < total) {
        avisoContas('Dinheiro insuficiente.');
        return;
    }

    mudar({
        dinheiro: estado.dinheiro - total,
        contas: [0, 0, 0, 0]
    });

    desenharContas();

    avisoContas('Contas pagas!');

}


function abrirContas() {

    avisoContas('');

    desenharContas();

    document.getElementById('contas').classList.remove('escondido');

}


function fecharContas() {

    document.getElementById('contas').classList.add('escondido');

}


document.getElementById('btnPagarContas')
    .addEventListener('click', pagarContas);

document.getElementById('contas-fechar')
    .addEventListener('click', fecharContas);


// As contas fixas de todo mês (valores só de exemplo).
// Chame no dormir(), dentro do if (virouMes).

function criarContasDoMes() {

    SomarConta(ALUGUEL, 300);
    SomarConta(INTERNET, 80);
    SomarConta(AGUA, 40);

}