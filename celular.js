// =====================================================
// celular.js — controles do celular
// =====================================================


// ----- TROCA DE TELAS -----

function mostrarTela(id) {

    const telaEscolhida = document.getElementById(id);

    // Se a tela ainda não existe, não faz nada
    if (telaEscolhida === null) {
        return;
    }

    // Esconde todas as telas
    const todasAsTelas = document.querySelectorAll('.tela');

    for (let i = 0; i < todasAsTelas.length; i++) {
        todasAsTelas[i].classList.add('escondido');
    }

    // Mostra só a escolhida
    telaEscolhida.classList.remove('escondido');

    // Avisa a história qual tela está aberta (historia.js)
    definirTelaCelular(id);

}


// ----- BOTÃO INICIAL (o "o" lá embaixo) -----

const btnInicio = document.getElementById('btn-inicio');

btnInicio.addEventListener('click', function () {
    mostrarTela('tela-home');
    tocarSom('pop')
});


// ----- BOTÕES DOS APLICATIVOS -----

const botoesApp = document.querySelectorAll('.app');

botoesApp[0].addEventListener('click', ()=>{
    mostrarTela('tela-chat');
    tocarSom('pop')
})

botoesApp[1].addEventListener('click', ()=>{
    mostrarTela('tela-MYdia');
    tocarSom('pop')
})

botoesApp[2].addEventListener('click', function () {
    mostrarTela('tela-live');
    tocarSom('pop')
});

botoesApp[3].addEventListener('click', ()=>{
    mostrarTela('shop');
    atualizarLoja()
    tocarSom("heal")
})

document.getElementById('btnShopLive').addEventListener('click', ()=>{
    mostrarTela('shop');
    atualizarLoja()
    tocarSom("heal")
})

botoesApp[4].addEventListener('click', ()=>{
    mostrarTela('tela-banco');
    tocarSom('pop')
})



// ----- CHAT: MENSAGENS -----

const chatMensagens = document.getElementById('chat-mensagens');
const chatInput = document.getElementById('chat-input');

// Cria um balão com texto no chat
function enviarBalao(texto) {

    const mensagem = document.createElement('div');

    mensagem.classList.add('mensagem-chat');
    mensagem.textContent = texto;

    chatMensagens.appendChild(mensagem);

    // Rola o chat até o final
    chatMensagens.scrollTop = chatMensagens.scrollHeight;

}




// ----- CHAT: FOTOS -----

const btnFoto = document.getElementById('btn-foto');

function enviarFoto() {

    const mensagem = document.createElement('div');

    mensagem.classList.add('mensagem-chat', 'mensagem-foto');

    const foto = document.createElement('div');

    foto.classList.add('chat-foto-placeholder');
    foto.textContent = '📷';

    mensagem.appendChild(foto);
    chatMensagens.appendChild(mensagem);

    chatMensagens.scrollTop = chatMensagens.scrollHeight;

}

btnFoto.addEventListener('click', function () {

    // A primeira foto da história tem o efeito próprio no historia.js.
    // Nos outros casos, a foto custa humor e energia aqui.
    if (estado.Eventos.includes('primeira-foto') || !estado.Escolhas.includes('pegou_celular')) {
        mudar('humor', estado.humor - 5);
        mudar('energia', estado.energia - 10);
    }

    enviarFoto();
    registrarCliqueFoto();

});


// ----- ESPAÇO NÃO CLICA NOS BOTÕES -----
// Quem avança o diálogo é o dialogo.js

document.addEventListener('keydown', function (evento) {

    if (evento.code === 'Space' && evento.target.tagName !== 'INPUT') {
        evento.preventDefault();
    }

});

document.addEventListener('keyup', function (evento) {

    if (evento.code === 'Space' && evento.target.tagName !== 'INPUT') {
        evento.preventDefault();
    }

});



















document.getElementById('btn-postar').addEventListener('click', function () {

    const sorteio = Math.floor(Math.random() * posts.length);
    const post = posts[sorteio];

    const curtidas = Math.round(estado.seguidores * (estado.pontosReputacao / 200));

    const postNovo =
        '<img class="post-foto" src="' + post.foto + '">' +
        '<p>❤️ ' + curtidas + '</p>' +
        '<p>' + post.frase + '</p>';

    const feed = document.getElementById('feed');

    // o novo vem primeiro, os antigos vão para baixo
    feed.innerHTML = postNovo + feed.innerHTML;

    mudar('humor', estado.humor - 3);
    mudar('energia', estado.energia - 7);
    mudar('fotosTotal', estado.fotosTotal + 1)
});






