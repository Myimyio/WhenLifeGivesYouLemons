// =====================================================
// objetos.js — botões interativos de cada cenário
// =====================================================


// Posições em vw (largura da tela) e vh (altura da tela)
// esquerda e topo: onde começa o botão
// largura e altura: o tamanho dele

const objetosCenario = {

    quarto: [

        {
            nome: 'Computador',
            esquerda: 55,
            topo: 35,
            largura: 14,
            altura: 25,
            acao: function () {
                abrirPreparar();
            }
        },

        {
            nome: 'Cama',
            esquerda: 10,
            topo: 55,
            largura: 25,
            altura: 25,
            acao: function () {
                dormir();
            }
        }

    ],

    lavanderia: [],

    loja: []

};


// Apaga os botões antigos e cria os do cenário atual

function desenharObjetos() {

    const caixa = document.getElementById('objetos-cenario');

    caixa.innerHTML = '';

    const lista = objetosCenario[estado.cenario];

    // Se o cenário não está na lista, não mostra nada

    if (lista === undefined) {
        return;
    }

    for (let i = 0; i < lista.length; i++) {

        const objeto = lista[i];

        const botao = document.createElement('button');

        botao.classList.add('objeto-cenario');

        botao.title = objeto.nome;

        botao.style.left = objeto.esquerda + 'vw';
        botao.style.top = objeto.topo + 'vh';
        botao.style.width = objeto.largura + 'vw';
        botao.style.height = objeto.altura + 'vh';

        botao.addEventListener('click', function () {

            // Durante um diálogo, os objetos não funcionam

            if (DialogoAtivo) {
                return;
            }

            objeto.acao();

        });

        caixa.appendChild(botao);

    }

}