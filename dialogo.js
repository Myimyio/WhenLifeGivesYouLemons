const nomeJogadora = 'Myimyio';


// ELEMENTOS

const caixaDialogo = document.getElementById('dialogo');
const elNomeDialogo = document.getElementById('dialogo-nome');
const elTextoDialogo = document.getElementById('dialogo-texto');

const elOpcoesDialogo = document.createElement('div');
elOpcoesDialogo.id = 'dialogo-opcoes';

caixaDialogo.appendChild(elOpcoesDialogo);


// VARIÁVEIS

let falas = [];
let posicaoFala = 0;

let DialogoAtivo = false;
let aguardandoEscolha = false;


// OBTER VALOR

function obterValor(valor) {
    return typeof valor === 'function' ? valor() : valor;
}


// INICIAR DIÁLOGO

function iniciarDialogo(lista) {

    if (!lista || lista.length === 0) return;

    desabilitarBotaoCelular();

    desabilitarBotaoDormir()

    falas = lista.slice();
    posicaoFala = 0;

    DialogoAtivo = true;

    caixaDialogo.classList.remove('escondido');

    mostrarFala();
}


// MOSTRAR FALA

function mostrarFala() {

    const fala = falas[posicaoFala];

    elOpcoesDialogo.innerHTML = '';
    aguardandoEscolha = false;


    if (fala.cenario) {
        SelecionarCenario(fala.cenario);
    }

    if (fala.mudancas) {
        mudar(fala.mudancas);
    }

    if (fala.acao) {
        fala.acao();
    }


    elTextoDialogo.textContent = obterValor(fala.texto) || '';


    if (fala.escolhas) {
        mostrarEscolhas(fala.escolhas);
    } else {
        mostrarNome(fala.nome);
    }

}


// MOSTRAR NOME

function mostrarNome(nomeDaFala) {

    const nome = obterValor(nomeDaFala);

    elNomeDialogo.classList.remove(
        'esquerda',
        'direita',
        'escondido'
    );

    if (!nome) {
        elNomeDialogo.classList.add('escondido');
        return;
    }

    elNomeDialogo.querySelector('p').textContent = nome;

    elNomeDialogo.classList.add(
        nome === nomeJogadora ? 'direita' : 'esquerda'
    );

}


// MOSTRAR ESCOLHAS

function mostrarEscolhas(escolhas) {

    elNomeDialogo.classList.add('escondido');

    const disponiveis = escolhas.filter(opcao =>
        !opcao.requisitos || opcao.requisitos()
    );

    aguardandoEscolha = true;

    disponiveis.forEach(criarBotaoEscolha);

}


// CRIAR BOTÕES

function criarBotaoEscolha(opcao) {

    const botao = document.createElement('button');

    botao.classList.add('botao-escolha');
    botao.textContent = obterValor(opcao.texto);

    botao.addEventListener('click', function (evento) {

        evento.stopPropagation();

        escolherOpcao(opcao);

    });

    elOpcoesDialogo.appendChild(botao);

}


// ESCOLHER OPÇÃO

function escolherOpcao(opcao) {

    if (!DialogoAtivo || !aguardandoEscolha) return;

    aguardandoEscolha = false;

    if (opcao.cenario) {
        SelecionarCenario(opcao.cenario);
    }

    if (opcao.mudancas) {
        mudar(opcao.mudancas);
    }

    if (opcao.acao) {
        opcao.acao();
    }


    falas.splice(posicaoFala, 1);

    falas.splice(
        posicaoFala,
        0,
        ...(opcao.falas || [])
    );

    mostrarFalaAtual();

}


// AVANÇAR DIÁLOGO

function mostrarFalaAtual() {

    if (posicaoFala >= falas.length) {
        fecharDialogo();
    } else {
        mostrarFala();
    }

}


function avancarDialogo() {

    if (!DialogoAtivo || aguardandoEscolha) return;

    posicaoFala++;

    mostrarFalaAtual();

}


// FECHAR DIÁLOGO

function fecharDialogo() {

    DialogoAtivo = false;
    aguardandoEscolha = false;

    habilitarBotaoCelular();

    document.getElementById('dormir-btn').disabled = false;

    caixaDialogo.classList.add('escondido');

    elOpcoesDialogo.innerHTML = '';

    falas = [];
    posicaoFala = 0;

    salvar();

    verificarEventos();

}


// OBJETOS




// CONTROLES

caixaDialogo.addEventListener('click', function () {
    avancarDialogo();
});


document.addEventListener('keydown', function (evento) {

    if (evento.code !== 'Space' || evento.repeat || !DialogoAtivo) {
        return;
    }

    evento.preventDefault();

    avancarDialogo();

});
