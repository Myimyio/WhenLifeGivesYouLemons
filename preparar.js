// Nome da roupa -> imagem

const roupas = estado.roupas

const categorias = ['conjunto', 'acessorio', 'brinquedo'];


// Mostra os quadradinhos das roupas compradas

function desenharLista(categoria) {

    const caixa = document.getElementById('lista-' + categoria);

    caixa.innerHTML = '';

    const comprados = estado.inventario[categoria];

    for (let i = 0; i < comprados.length; i++) {

        const nome = comprados[i];

        const botao = document.createElement('button');

        botao.classList.add('item');

        botao.textContent = nome;

        botao.style.backgroundImage = `url('${roupas[categoria][nome]}')`;

        if (estado.equipado[categoria] === nome) {
            botao.classList.add('selecionado');
        }

        botao.addEventListener('click', function () {
            equipar(categoria, nome);
        });

        caixa.appendChild(botao);

    }

}


// Põe a roupa equipada em cima do boneco

function mostrarCamada(categoria) {

    const camada = document.getElementById('camada-' + categoria);

    const nome = estado.equipado[categoria];

    if (nome === null) {
        camada.style.backgroundImage = 'none';
    }

    else {
        camada.style.backgroundImage = `url('${roupas[categoria][nome]}')`;
    }

}


// Troca a roupa. Clicar na que já está usando tira ela.

function equipar(categoria, nome) {

    if (estado.equipado[categoria] === nome) {
        estado.equipado[categoria] = null;
    }

    else {
        estado.equipado[categoria] = nome;
    }

    salvar();

    desenharLista(categoria);

    mostrarCamada(categoria);

}


// Abre a tela

function abrirPreparar() {

    for (let i = 0; i < categorias.length; i++) {

        desenharLista(categorias[i]);

        mostrarCamada(categorias[i]);

    }

    document.getElementById('preparar').classList.remove('escondido');

}


// Botão START STREAMING

document.getElementById('btnComecarLive')
    .addEventListener('click', function () {

        document.getElementById('preparar').classList.add('escondido');

        comecarLive();

    });