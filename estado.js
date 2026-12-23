// =====================================================
// estado.js — estado geral do jogo
// =====================================================


// 1. LISTAS

const meses = [
    { nome: "Janeiro", dias: 31 },
    { nome: "Fevereiro", dias: 28 },
    { nome: "Março", dias: 31 },
    { nome: "Abril", dias: 30 },
    { nome: "Maio", dias: 31 },
    { nome: "Junho", dias: 30 },
    { nome: "Julho", dias: 31 },
    { nome: "Agosto", dias: 31 },
    { nome: "Setembro", dias: 30 },
    { nome: "Outubro", dias: 31 },
    { nome: "Novembro", dias: 30 },
    { nome: "Dezembro", dias: 31 }
];

const periodos = ['Manhã', 'Dia', 'Tarde', 'Noite'];

const diasSemana = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

const Climas = ['Ensolarado', 'Chuvoso', 'Trovejando'];

const IconesClima = ['☀️', '🌧️', '⛈️'];

const posts = [
    { foto: 'foto1.jpg', frase: 'Bom dia, gente!' },
    { foto: 'foto2.jpg', frase: 'Dia de preguiça...' },
    { foto: 'foto3.jpg', frase: 'Gostaram do look?' }
];


// 2. CENÁRIOS

const cenarios = {

    quarto: [
        'https://uploads.onecompiler.io/44jw4uzuq/45beuu4gp/quartoManha.jpg',
        'https://uploads.onecompiler.io/44jw4uzuq/45beuu4gp/quartoDia.jpg',
        'https://uploads.onecompiler.io/44jw4uzuq/45beuu4gp/quartoTarde.jpg',
        'https://uploads.onecompiler.io/44jw4uzuq/45beuu4gp/quartoNoite.jpg'
    ],

    sorveteria:[
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/890727632590495481.jpeg',
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/890727632590495481.jpeg',
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/890727632590495481.jpeg',
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/890727632590495481.jpeg'
    ],

    lavanderia: [
        'URL_MANHA',
        'URL_DIA',
        'URL_TARDE',
        'URL_NOITE'
    ],

    loja: [
        'URL_MANHA',
        'URL_DIA',
        'URL_TARDE',
        'URL_NOITE'
    ]

};

const ListaObjetos = {
    objeto1: 'url',
    objeto2: 'url'
};

const personagens = {
    Amadeus: ['urlNormal', 'urlFeliz', 'urlTriste'],
    Amy: [
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/istockphoto-2274403941-612x612.png',
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/istockphoto-2274403941-612x612.png',
        'https://uploads.onecompiler.io/44jw4uzuq/45bnhh6b2/istockphoto-2274403941-612x612.png'
    ]
};

let CelularAberto = 'false';

function HabilitarObjeto(Objeto) {
    document.getElementById('FundoPreto').classList.remove('escondido');
    document.getElementById('imagemObjeto').src = ListaObjetos[Objeto];
}

function DesabilitarObjeto() {
    document.getElementById('FundoPreto').classList.add('escondido');
}


// 3. FAMA E REPUTAÇÃO

function nomeDaFama(seguidores) {

    if (seguidores <= 50) return 'desconhecida';
    if (seguidores <= 150) return 'muito pouca';
    if (seguidores <= 400) return 'pouca';
    if (seguidores <= 1000) return 'conhecida';
    if (seguidores <= 5000) return 'popular';
    if (seguidores <= 20000) return 'famosa';

    return 'celebridade';
}

function nomeDaReputacao(pontos) {

    if (pontos <= 14) return 'péssima';
    if (pontos <= 29) return 'ruim';
    if (pontos <= 44) return 'baixa';
    if (pontos <= 59) return 'regular';
    if (pontos <= 74) return 'boa';
    if (pontos <= 89) return 'ótima';

    return 'excelente';
}


// 4. CLIMA

function TempoMes(tamanho) {

    const lista = [];

    for (let i = 0; i < tamanho; i++) {

        const sorteio = Math.random();

        if (sorteio < 0.05) {
            lista.push(2);
        } else if (sorteio < 0.20) {
            lista.push(1);
        } else {
            lista.push(0);
        }

    }

    return lista;
}


// 5. NOVO ESTADO

function novoEstado() {

    const jogo = {

        Nmes: 1,
        Ndia: 1,
        Nperiodo: 0,
        cenario: 'quarto',
        diaSemana: 6,

        dinheiro: 50,
        seguidores: 75,
        pontosReputacao: 20,
        MultiplicadorLives: 0,

        humor: 50,
        energia: 50,

        livesNaSemana: 0,
        livesTotal: 0,
        fotosTotal: 0,
        diasJogados: 1,

        Eventos: [],
        Escolhas: [],
        ultimaVez: {},
        climaMes: [],
        fidelidade: {},
        contas: [0, 0, 0, 0],

        inventario: {
            conjunto: [],
            acessorio: [],
            brinquedo: []
        },

        equipado: {
            conjunto: null,
            acessorio: null,
            brinquedo: null
        },

        produtos: [

            { categoria: 'conjunto', nome: 'pijama', preco: 40 },
            { categoria: 'conjunto', nome: 'renda', preco: 80 },

            { categoria: 'acessorio', nome: 'laco', preco: 20 },
            { categoria: 'acessorio', nome: 'colar', preco: 30 },

            { categoria: 'brinquedo', nome: 'brinquedo1', preco: 60 },
            { categoria: 'brinquedo', nome: 'brinquedo2', preco: 90 }

        ],

        roupas: {

            conjunto: {
                pijama: 'imagens/conjunto_pijama.png',
                renda: 'imagens/conjunto_renda.png'
            },

            acessorio: {
                laco: 'imagens/acessorio_laco.png',
                colar: 'imagens/acessorio_colar.png'
            },

            brinquedo: {
                brinquedo1: 'imagens/brinquedo1.png',
                brinquedo2: 'imagens/brinquedo2.png'
            }

        },

    };

    jogo.climaMes = TempoMes(meses[jogo.Nmes].dias);

    jogo.MultiplicadorLives = 1 + jogo.pontosReputacao / 100;

    return jogo;

}


// 6. SALVAR E CARREGAR

const modoTeste = false;

function salvar() {
    localStorage.setItem('jogo', JSON.stringify(estado));
}

function carregar() {

    const salvo = JSON.parse(localStorage.getItem('jogo'));

    // Primeira vez jogando: não existe save

    if (salvo === null) {
        return novoEstado();
    }

    // Save antigo: completa o que estiver faltando

    const modelo = novoEstado();

    for (const campo in modelo) {

        if (salvo[campo] === undefined) {
            salvo[campo] = modelo[campo];
        }

    }

    return salvo;

}

var estado;

if (modoTeste) {
    estado = novoEstado();
} else {
    estado = carregar();
}


let somAmbiente = null;

// Inicia um som ambiente
function iniciarSomAmbiente(nome) {

    if (somAmbiente) {
        pararSomAmbiente();
    }

    if (window.plinkPlay) {
        somAmbiente = window.plinkPlay(nome, {
            volume: 0.3
        });
    }

}


// Para o som ambiente
function pararSomAmbiente() {

    if (somAmbiente) {
        somAmbiente.stop(1);
        somAmbiente = null;
    }

}

// Verifica o clima atual
function iniciarClima() {

    if (climaDeHoje() === 2 || climaDeHoje() === 1) {
        iniciarSomAmbiente('rain-loop');
    } else {
        iniciarSomAmbiente('wind-loop');
    }

}


// 7. CLIMA E PERSONAGENS

function climaDeHoje() {
    return estado.climaMes[estado.Ndia - 1];
    // return 2;
}

function CriarPersonagem(nome, classe, expressao) {

    const personagem = document.createElement('div');

    personagem.id = nome;

    personagem.classList.add('personagem', classe);

    document.body.appendChild(personagem);

    if (arguments.length === 2) {
        personagem.style.backgroundImage = `url('${personagens[nome][0]}')`;
    } else {
        personagem.style.backgroundImage = `url('${personagens[nome][expressao]}')`;
    }
}

function MudarPosicao(nome, classeNova) {
    document.getElementById(nome).className = 'personagem';
    document.getElementById(nome).classList.add(classeNova);
}

function TirarPersonagem(nome) {

    const personagem = document.getElementById(nome);

    if (personagem) {
        personagem.remove();
    }
}

function MudarExpressao(nome, expressao) {
    document.getElementById(nome).style.backgroundImage = `url('${personagens[nome][expressao]}')`;
}


// 8. MUDAR ESTADO

function mudar(campo, valor) {

    if (typeof campo === 'object') {
        Object.assign(estado, campo);
    } else {
        estado[campo] = valor;
    }

    if (estado.energia > 100) estado.energia = 100;
    if (estado.humor > 100) estado.humor = 100;
    if (estado.energia < 0) estado.energia = 0;
    if (estado.humor < 0) estado.humor = 0;
    if (estado.pontosReputacao > 500) estado.pontosReputacao = 500; // MUDOU

    estado.MultiplicadorLives = 1 + estado.pontosReputacao / 100;

    salvar();
    atualizarInterface();

}


// 9. CENÁRIOS

function obterFundoCenario(nomeCenario) {
    return cenarios[nomeCenario][estado.Nperiodo];
}

function SelecionarCenario(CenarioAtt) {
    mudar('cenario', CenarioAtt);
    desenharObjetos();
}


// 10. ATUALIZAR INTERFACE

function atualizarInterface() {

    // DATA
    document.getElementById('data').textContent =
        estado.Ndia + ' ' + meses[estado.Nmes].nome;

    document.getElementById('cel-dia').textContent = diasSemana[estado.diaSemana];

    // PERÍODO
    document.getElementById('periodo-dia').textContent =
        periodos[estado.Nperiodo];

    document.getElementById('cel-clima').textContent = IconesClima[climaDeHoje()];

    // CENÁRIO
    document.body.style.backgroundImage =
        `url('${obterFundoCenario(estado.cenario)}')`;

    // DINHEIRO
    document.getElementById('qnt-dinheiro').textContent =
        'R$ ' + Number(estado.dinheiro).toFixed(2).replace('.', ',');

    document.getElementById('banco-saldo').textContent =
        'Saldo: R$ ' + estado.dinheiro.toFixed(2);

    document.getElementById('banco-multiplicador').textContent =
        'Multiplicador lives: ' + estado.MultiplicadorLives;

    // SEGUIDORES
    document.getElementById('qnt-seguidores').textContent = estado.seguidores;

    document.getElementById('live-seguidores').textContent =
        'Followers: ' + estado.seguidores;

    document.getElementById('live-fama').textContent =
        'Fame: ' + nomeDaFama(estado.seguidores);

    // REPUTAÇÃO
    document.getElementById('reputacao').textContent =
        nomeDaReputacao(estado.pontosReputacao) + ' e';

    // FAMA
    document.getElementById('fama').textContent = nomeDaFama(estado.seguidores);

    // HUMOR
    document.getElementById('barra-progresso').style.width = estado.humor + '%';
    document.getElementById('qnt-humor').textContent = estado.humor;
    document.getElementById('bateria-nivel').style.width = estado.humor + '%';

    // ENERGIA
    document.getElementById('energia-progresso').style.width = estado.energia + '%';
    document.getElementById('qnt-energia').textContent = estado.energia;

    // DORMIR
    document.getElementById('dormir-btn').disabled =
        typeof DialogoAtivo !== 'undefined' && DialogoAtivo;

    // EVENTOS
    verificarEventos();

}

function definirTelaCelular(tela) {
    telaCelularAtiva = tela;
    verificarEventos();
}

function registrarCliqueFoto() {
    clicouEmFoto = true;
    mudar('fotosTotal', estado.fotosTotal + 1);
}
