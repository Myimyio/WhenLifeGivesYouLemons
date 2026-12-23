
// =====================================================
// script.js — controles da página principal
// =====================================================



function tocarSom(nome) {

    // Se a biblioteca ainda não carregou (ou estiver sem internet), não dá erro
    if (window.plinkPlay) {
        window.plinkPlay(nome);
    }

}


// ELEMENTOS

const btnCelular = document.getElementById('btn-celular');




const celularAberto = document.getElementById('celularAberto');
const btnDormir = document.getElementById('dormir-btn');

// 1. CELULAR

btnCelular.addEventListener('click', function () {
    celularAberto.classList.toggle('escondido');
    tocarSom('pop');
});





// 2. DORMIR

function dormir() {

    if (DialogoAtivo && estado.energia > 0) return;

    pararSomAmbiente();


    let novoDia = estado.Ndia + 1;
    let novoMes = estado.Nmes;

    let virouMes = false;

    document.getElementById('feed').innerHTML = '';


    if (novoDia > meses[novoMes].dias) {

        novoDia = 1;
        novoMes++;

        if (novoMes >= meses.length) {
            novoMes = 0;
        }

        virouMes = true;

    }


    let novosSeguidores = estado.seguidores;
    let novasLivesNaSemana = estado.livesNaSemana;


    if (estado.diaSemana === 6) {

        novosSeguidores += estado.livesNaSemana * 10;
        novasLivesNaSemana = 0;

    }


    const mudancas = {

        Nmes: novoMes,
        Ndia: novoDia,
        Nperiodo: 0,

        diaSemana: (estado.diaSemana + 1) % 7,
        diasJogados: estado.diasJogados + 1,

        fotosTotal: 0,

        seguidores: novosSeguidores,
        livesNaSemana: novasLivesNaSemana,

        humor: estado.humor + 30,
        energia: estado.energia + 50

    };


    if (virouMes) {
        mudancas.climaMes = TempoMes(meses[novoMes].dias);
    }


    mudar(mudancas);
    iniciarClima();
}


btnDormir.addEventListener('click', function () {

    if (DialogoAtivo) return;

    dormir();

});


// 3. MENSAGENS DO CELULAR


// 4. INICIAR JOGO

atualizarInterface();
verificarEventos();



















SelecionarCenario('quarto')





