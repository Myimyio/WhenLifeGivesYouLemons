// =====================================================
// VARIÁVEIS
// =====================================================

let liveSeguidoresIniciais = 0;
let liveUltimaAudienciaConvertida = 0;

document.getElementById('btnStartStreaming').addEventListener('click', ()=> {
    abrirPreparar()
    pararSomAmbiente()
})

// =====================================================
// COMENTARISTAS
// =====================================================

const liveUsuarios = {

    'lurker_timido': {
        fidelidade: 10,
        preferencias: ['Seios'],
        comentarios: ['oi...', 'boa noite', 'gosto daqui'],
        comentariosFavoritos: ['Mamãe, quero seus peitos :<', 'Por favor eu quero meter meu pau aí', 'Estou gozando em tudo', 'Mamãe pegue todo meu salário', 'Seu bom menino quer seus dedos em mim'],
        frequencia: 0.10,
        chanceDoacao: 0.01,
        impulso: 0
    },

    'seu_fa_n1': {
        fidelidade: 10,
        preferencias: ['agradecer', 'conversar'],
        comentarios: ['sou seu maior fã', 'não perco uma live'],
        comentariosFavoritos: ['essa é minha parte favorita da live!'],
        frequencia: 0.20,
        chanceDoacao: 0.05,
        impulso: 0
    },

    'boleto_vencido': {
        fidelidade: 20,
        preferencias: ['musica'],
        comentarios: ['meu salário acabou', 'mais um dia sobrevivendo'],
        comentariosFavoritos: ['essa música é muito boa'],
        frequencia: 0.10,
        chanceDoacao: 0.01,
        impulso: 0
    },

    'carente_online': {
        fidelidade: 15,
        preferencias: ['conversar'],
        comentarios: ['alguém conversa comigo', 'que saudade daqui'],
        comentariosFavoritos: ['adoro quando você conversa com a gente'],
        frequencia: 0.15,
        chanceDoacao: 0.02,
        impulso: 0
    },

    'te_vi_primeiro': {
        fidelidade: 30,
        preferencias: ['agradecer'],
        comentarios: ['CHEGUEI PRIMEIRO', 'primeiro comentário!'],
        comentariosFavoritos: ['você sempre me nota primeiro!'],
        frequencia: 0.15,
        chanceDoacao: 0.02,
        impulso: 0
    },

    'velvet_kiss': {
        fidelidade: 15,
        preferencias: ['conversar'],
        comentarios: ['oi, meu amorzinho', 'Todos concordamos que ela está linda hoje', 'Oque mais vai fazer hoje para nós, docinho?'],
        comentariosFavoritos: ['Adoro te ouvir engasgar', 'Vou limpar tudo isso com a língua', 'Céus, meu pau é como uma pedra', 'Estou duro no trabalho, agora mesmo'],
        frequencia: 0.04, chanceDoacao: 0.20, impulso: 0
    },

    'honeyed.sighs': {
        fidelidade: 10,
        preferencias: ['musica'],
        comentarios: ['boa noite, doçura', 'que clima gostoso'],
        comentariosFavoritos: ['Mostra mais esse seu buraquinho', 'Vou te encher de esperma', 'Sua barriga vai ficar inchada rapidinho', 'Vou te fazer gritar'],
        frequencia: 0.03, chanceDoacao: 0.01, impulso: 0
    },

    'silk_n_sin': {
        fidelidade: 20,
        preferencias: ['Seios'],
        comentarios: ['essa roupa é de seda?', 'cheguei na hora do pecado'],
        comentariosFavoritos: ['que decote perigoso', 'perdi o ar agora'],
        frequencia: 0.04, chanceDoacao: 0.02, impulso: 0
    },

    'peach_afterdark': {
        fidelidade: 10,
        preferencias: ['agradecer'],
        comentarios: ['só apareço de madrugada', 'tá calor aí?'],
        comentariosFavoritos: ['meu nome na sua boca, que delícia'],
        frequencia: 0.04, chanceDoacao: 0.02, impulso: 0
    },

    'moonlit_lace': {
        fidelidade: 15,
        preferencias: ['Seios', 'musica'],
        comentarios: ['a lua tá linda, você mais', 'usa renda hoje?'],
        comentariosFavoritos: ['essa visão vai me tirar o sono'],
        frequencia: 0.03, chanceDoacao: 0.02, impulso: 0
    },

    // ===== FLIRTY =====

    'lipgloss_stain': {
        fidelidade: 10,
        preferencias: ['conversar'],
        comentarios: ['que batom é esse?', 'manda beijo'],
        comentariosFavoritos: ['queria uma marca desse batom em mim'],
        frequencia: 0.05, chanceDoacao: 0.02, impulso: 0
    },

    'bite_my_cherry': {
        fidelidade: 15,
        preferencias: ['Seios'],
        comentarios: ['tô só provocando', 'me nota, vai'],
        comentariosFavoritos: ['assim você me deixa louco', 'mordi o lábio aqui'],
        frequencia: 0.05, chanceDoacao: 0.02, impulso: 0
    },

    'tease_me_slowly': {
        fidelidade: 20,
        preferencias: ['musica'],
        comentarios: ['sem pressa hoje', 'gosto de suspense'],
        comentariosFavoritos: ['rebola bem devagar nessa'],
        frequencia: 0.04, chanceDoacao: 0.02, impulso: 0
    },

    'your_guilty_pleasure': {
        fidelidade: 25,
        preferencias: ['agradecer'],
        comentarios: ['não conta que eu vim', 'sentiu minha falta?'],
        comentariosFavoritos: ['você é meu vício preferido'],
        frequencia: 0.04, chanceDoacao: 0.03, impulso: 0
    },

    'pillowtalk_pls': {
        fidelidade: 15,
        preferencias: ['conversar'],
        comentarios: ['já tô na cama', 'conversa comigo?'],
        comentariosFavoritos: ['Enfie esses dedos no meu cuzinho', 'Quero que você coma meu cu, por favoor', 'Quero enfiar minha mão todinha nesse seu rabo'],
        frequencia: 0.05, chanceDoacao: 0.01, impulso: 0
    },

    // ===== DARK & SENSUAL =====

    'sinful.rose': {
        fidelidade: 20,
        preferencias: ['Seios'],
        comentarios: ['hoje quero pecar', 'rosas têm espinhos'],
        comentariosFavoritos: ['Seu irmão vai te foder tanto', 'Vou trazer todo mundo pra te foder no cu', 'Arregaçe na minha frente'],
        frequencia: 0.03, chanceDoacao: 0.02, impulso: 0
    },

    'midnight_craving': {
        fidelidade: 15,
        preferencias: ['Seios', 'conversar'],
        comentarios: ['bateu a vontade', 'meia-noite é a melhor hora'],
        comentariosFavoritos: ['agora a vontade piorou'],
        frequencia: 0.04, chanceDoacao: 0.02, impulso: 0
    },

    'red_room_ghost': {
        fidelidade: 10,
        preferencias: ['musica'],
        comentarios: ['...', 'sempre observando'],
        comentariosFavoritos: ['essa luz vermelha em você...'],
        frequencia: 0.02, chanceDoacao: 0.03, impulso: 0
    },

    'leather_n_roses': {
        fidelidade: 20,
        preferencias: ['agradecer'],
        comentarios: ['couro combina com você', 'boa noite, perigo'],
        comentariosFavoritos: ['adoro quando você manda em mim'],
        frequencia: 0.03, chanceDoacao: 0.02, impulso: 0
    },

    'obsessed_at_3am': {
        fidelidade: 35,
        preferencias: ['conversar', 'Seios'],
        comentarios: ['não consigo dormir', 'pensei em você o dia todo'],
        comentariosFavoritos: ['não consigo parar de olhar'],
        frequencia: 0.06, chanceDoacao: 0.02, impulso: 0
    },

    // ===== NEEDY & OBEDIENT =====

    'on_my_knees_4u': {
        fidelidade: 30,
        preferencias: ['Seios'],
        comentarios: ['seu pedido é uma ordem', 'tô de joelhos'],
        comentariosFavoritos: ['obrigado, eu não mereço tanto'],
        frequencia: 0.05, chanceDoacao: 0.03, impulso: 0
    },

    'yes_mistress': {
        fidelidade: 30,
        preferencias: ['agradecer'],
        comentarios: ['sim, senhora', 'posso ficar?'],
        comentariosFavoritos: ['fui um bom menino hoje?'],
        frequencia: 0.05, chanceDoacao: 0.03, impulso: 0
    },

    'ruin_me_softly': {
        fidelidade: 20,
        preferencias: ['musica', 'conversar'],
        comentarios: ['seja boazinha comigo', 'tô carente'],
        comentariosFavoritos: ['pode acabar comigo com jeitinho'],
        frequencia: 0.04, chanceDoacao: 0.02, impulso: 0
    },

    'leash_n_lace': {
        fidelidade: 25,
        preferencias: ['Seios'],
        comentarios: ['esperando você mandar', 'trouxe a coleira'],
        comentariosFavoritos: ['pode puxar a coleira'],
        frequencia: 0.04, chanceDoacao: 0.02, impulso: 0
    },

    // ===== SUGAR SPENDERS =====

    'sugar_n_spend': {
        fidelidade: 15,
        preferencias: ['agradecer'],
        comentarios: ['quanto custa um sorriso?', 'carteira aberta'],
        comentariosFavoritos: ['mereceu cada centavo'],
        frequencia: 0.03, chanceDoacao: 0.06, impulso: 0
    },

    'spoil_u_rotten': {
        fidelidade: 25,
        preferencias: ['Seios', 'agradecer'],
        comentarios: ['vim te mimar', 'o que você quer ganhar?'],
        comentariosFavoritos: ['pede o que quiser, princesa'],
        frequencia: 0.03, chanceDoacao: 0.07, impulso: 0
    },

    'golden_tipper': {
        fidelidade: 20,
        preferencias: ['musica'],
        comentarios: ['só o melhor pra você', 'boa noite, joia'],
        comentariosFavoritos: ['isso vale ouro'],
        frequencia: 0.02, chanceDoacao: 0.08, impulso: 0
    }

};


// =====================================================
// CLIENTES E SEUS PEDIDOS
// =====================================================

const liveClientes = {

    'oh_my_deus': {
        pedidos: [
            { texto: 'Conte uma história engraçada', foto: 3, acao: 'conversar' },
            { texto: 'Escolha uma música para a próxima live', foto: 5, acao: 'musica' }
        ]
    },

    'ari_gato': {
        pedidos: [
            { texto: 'Por favor, mostra seus peitos', foto: 2, acao: 'Seios' },
            { texto: 'Tira a blusa e chupa seus mamilos', foto: 2, acao: 'Seios' }
        ]
    },

    'kirsi_cereja': {
        pedidos: [
            { texto: 'Toque sua música favorita', foto: 2, acao: 'musica' }
        ]
    }

};


// =====================================================
// FOTOS
// =====================================================

const urlFoto = [
    'urlAgradecer',
    'urlFalar',
    'urlSeios',
    'urlHistoria',
    'urlOi',
    'urlEscolha'
];

const urlFotoInicial = 'urlInicial';


// =====================================================
// VARIÁVEIS DA LIVE
// =====================================================

let liveTempo = 120;
let liveEngajamento = 80;
let liveAudiencia = 0;
let liveDinheiro = 0;
let liveValorPedido = 0;

let liveRelogio;
let liveFotoRelogio;

let pedidoAtual;


// =====================================================
// FUNÇÕES GERAIS
// =====================================================

function sortear(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}

function MudarLiveEstado(personagem, campo, valor) {
    personagem[campo] = valor;
}

// NOVO: coloca a fidelidade salva em cada usuário
function carregarFidelidade() {

    for (const usuario in liveUsuarios) {

        if (estado.fidelidade[usuario] !== undefined) {
            liveUsuarios[usuario].fidelidade = estado.fidelidade[usuario];
        }

    }

}


// =====================================================
// INTERFACE E ENGAJAMENTO
// =====================================================

function AtualizarHUDLive() {

    document.getElementById('liveAudiencia').textContent =
        'Audiência: ' + Math.round(liveAudiencia);

    document.getElementById('liveDinheiro').textContent =
        'Dinheiro: ' + Math.round(liveDinheiro);

    document.getElementById('liveSeguidores').textContent =
        'Seguidores: ' + estado.seguidores;

    document.getElementById('liveTempo').textContent =
        'Tempo: ' + liveTempo + 's';

    document.getElementById('liveBarra').style.width =
        liveEngajamento + '%';

}

function mudarEngajamento(valor) {

    liveEngajamento += valor;

    if (liveEngajamento > 100) {
        liveEngajamento = 100;
    } else if (liveEngajamento < 0) {
        liveEngajamento = 0;
    }

    AtualizarHUDLive();

}


// =====================================================
// AUDIÊNCIA E SEGUIDORES
// =====================================================

function atualizarAudiencia() {

    if (Math.random() > 0.50) return;

    liveAudiencia += Math.round((liveEngajamento - 35) / 10);

    if (liveAudiencia < estado.seguidores * 0.10) {
        liveAudiencia = estado.seguidores * 0.10;
    } else if (liveAudiencia > estado.seguidores * 3) {
        liveAudiencia = estado.seguidores * 3;
    }

    converterEspectadoresEmSeguidores();

    AtualizarHUDLive();

}

function converterEspectadoresEmSeguidores() {

    const limite = liveSeguidoresIniciais * 1.1;

    let audienciaAnterior = liveUltimaAudienciaConvertida;

    if (audienciaAnterior < limite) {
        audienciaAnterior = limite;
    }

    const espectadoresNovos =
        Math.floor(liveAudiencia) - Math.floor(audienciaAnterior);

    if (espectadoresNovos <= 0) {
        return;
    }

    let novosSeguidores = 0;

    for (let i = 0; i < espectadoresNovos; i++) {

        if (Math.random() < 0.50) {
            novosSeguidores++;
        }

    }

    if (novosSeguidores > 0) {
        mudar('seguidores', estado.seguidores + novosSeguidores);
    }

    liveUltimaAudienciaConvertida = liveAudiencia;

}


// =====================================================
// PREFERÊNCIAS DOS USUÁRIOS
// =====================================================

function ConferirAcao(acao) {

    for (const usuario in liveUsuarios) {

        const personagem = liveUsuarios[usuario];

        if (personagem.preferencias.includes(acao)) {

            let fidelidade = personagem.fidelidade + 2;

            if (fidelidade > 100) {
                fidelidade = 100;
            }

            MudarLiveEstado(personagem, 'fidelidade', fidelidade);

            MudarLiveEstado(personagem, 'impulso', 5);

            estado.fidelidade[usuario] = fidelidade; // NOVO

        }

    }

    salvar(); // NOVO

}


// =====================================================
// CHAT E DOAÇÕES
// =====================================================

function adicionarMensagem(usuario, mensagem) {

    const linha = document.createElement('p');

    linha.textContent = usuario + ': ' + mensagem;

    const chat = document.getElementById('liveChat');

    chat.appendChild(linha);

    chat.scrollTop = chat.scrollHeight;

}

function atualizarEspectadores() {

    for (const usuario in liveUsuarios) {

        const personagem = liveUsuarios[usuario];

        // Frequência de comentários

        let frequenciaBase =
            personagem.frequencia + (personagem.fidelidade / 200);

        let fatorAudiencia = Math.min(liveAudiencia / 200, 1);

        let frequencia = frequenciaBase * fatorAudiencia;

        if (personagem.impulso > 0) {
            frequencia += 0.35;
        }

        if (frequencia > 1) {
            frequencia = 1;
        } else if (frequencia < 0) {
            frequencia = 0;
        }

        // Chance de comentar

        if (Math.random() < frequencia) {

            if (personagem.impulso > 0) {

                adicionarMensagem(usuario, sortear(personagem.comentariosFavoritos));

            } else if (personagem.fidelidade >= 40 && Math.random() < 0.30) {

                adicionarMensagem(usuario, sortear(personagem.comentariosFavoritos));

            } else {

                adicionarMensagem(usuario, sortear(personagem.comentarios));

            }

        }

        // Chance de doação

        const chanceDoacao1 =
            personagem.chanceDoacao + personagem.fidelidade / 1000;

        const chanceDoacao = chanceDoacao1 * fatorAudiencia;

        if (Math.random() < chanceDoacao) {

            const doacao = Math.round(5 * estado.MultiplicadorLives);

            liveDinheiro += doacao;

            adicionarMensagem(usuario, 'doou R$ ' + doacao);

        }

        // Diminui o impulso

        if (personagem.impulso > 0) {
            MudarLiveEstado(personagem, 'impulso', personagem.impulso - 1);
        }

    }

}


// =====================================================
// PEDIDOS
// =====================================================

function criarPedido() {

    const usuario = sortear(Object.keys(liveClientes));

    const cliente = liveClientes[usuario];

    pedidoAtual = sortear(cliente.pedidos);

    liveValorPedido =
        (Math.floor(Math.random() * 40) + 10) *
        estado.MultiplicadorLives;

    document.getElementById('pedidoValor').textContent =
        'REQUEST: R$ ' + Math.round(liveValorPedido);

    document.getElementById('pedidoUsuario').textContent = usuario;

    document.getElementById('pedidoTexto').textContent = pedidoAtual.texto;

    document.getElementById('pedido').classList.remove('escondido');

    document.getElementById('btnAgradecer').disabled = true;
    document.getElementById('btnConversar').disabled = true;

}

function esconderPedido() {

    document.getElementById('pedido').classList.add('escondido');

    document.getElementById('btnAgradecer').disabled = false;
    document.getElementById('btnConversar').disabled = false;

    pedidoAtual = null;

}


// =====================================================
// FOTOS
// =====================================================

function mudarFotoLive(indice) {

    const foto = urlFoto[indice];

    if (foto === undefined) {
        return;
    }

    document.getElementById('liveVideo').style.backgroundImage =
        `url('${foto}')`;

    clearTimeout(liveFotoRelogio);

    liveFotoRelogio = setTimeout(voltarFotoLive, 2000);

}

function voltarFotoLive() {

    document.getElementById('liveVideo').style.backgroundImage =
        `url('${urlFotoInicial}')`;

}


// =====================================================
// TEMPO
// =====================================================

function passarSegundo() {

    liveTempo--;

    mudarEngajamento(-1);

    atualizarAudiencia();

    atualizarEspectadores();

    if (
        document.getElementById('pedido').classList.contains('escondido') &&
        Math.random() < 0.05
    ) {
        criarPedido();
    }

    if (liveTempo <= 0) {
        terminarLive();
    }

}


// =====================================================
// COMEÇAR E TERMINAR
// =====================================================

function comecarLive() {

    liveTempo = 120;
    liveEngajamento = 50;
    liveAudiencia = 0;
    liveDinheiro = 0;
    liveValorPedido = 0;

    liveSeguidoresIniciais = estado.seguidores;

    liveUltimaAudienciaConvertida = 0;

    carregarFidelidade(); // NOVO

    for (const usuario in liveUsuarios) {
        MudarLiveEstado(liveUsuarios[usuario], 'impulso', 0);
    }

    document.getElementById('liveChat').innerHTML = '';

    esconderPedido();

    AtualizarHUDLive();

    document.getElementById('LiveAberta').classList.remove('escondido');

    clearInterval(liveRelogio);

    liveRelogio = setInterval(passarSegundo, 1000);

}

function terminarLive() {
    document.getElementById('preparar').classList.add('escondido')

    clearInterval(liveRelogio);

    clearTimeout(liveFotoRelogio);

    mudar('dinheiro', estado.dinheiro + liveDinheiro);

    liveSeguidoresIniciais = 0;
    liveUltimaAudienciaConvertida = 0;

    document.getElementById('LiveAberta').classList.add('escondido');

    mudar({
        livesNaSemana: estado.livesNaSemana + 1,
        livesTotal: estado.livesTotal + 1
    });

    if (estado.Nperiodo < 3) {
        mudar('Nperiodo', estado.Nperiodo + 1);
    } else {
        dormir();
    }
    atualizarInterface()

}


// =====================================================
// BOTÕES
// =====================================================

document.getElementById('btnAgradecer')
    .addEventListener('click', function () {

        mudarEngajamento(5);
        mudarFotoLive(0);
        ConferirAcao('agradecer');

    });

document.getElementById('btnConversar')
    .addEventListener('click', function () {

        mudarEngajamento(5);
        mudarFotoLive(1);
        ConferirAcao('conversar');

    });

document.getElementById('btnAceitar')
    .addEventListener('click', function () {

        if (pedidoAtual == null) {
            return;
        }

        liveDinheiro += Math.round(liveValorPedido);

        mudarEngajamento(15);
        mudarFotoLive(pedidoAtual.foto);
        ConferirAcao(pedidoAtual.acao);
        esconderPedido();

    });

document.getElementById('btnRecusar')
    .addEventListener('click', function () {

        if (pedidoAtual == null) {
            return;
        }

        let reputacao = estado.pontosReputacao - 3;

        if (reputacao < 0) {
            reputacao = 0;
        }

        mudar('pontosReputacao', reputacao);

        esconderPedido();

    });