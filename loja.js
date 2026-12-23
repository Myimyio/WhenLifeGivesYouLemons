// =====================================================
// LOJA
// =====================================================

// ATUALIZAR LOJA
function atualizarLoja() {
    
    document.getElementById('dinheiroLoja').textContent =
        'R$ ' + Number(estado.dinheiro).toFixed(2).replace('.', ',');
        

    const categorias = ['conjunto', 'acessorio', 'brinquedo'];

    for (let i = 0; i < categorias.length; i++) {

        const atual = categorias[i];
        const categoriasAtual = estado.roupas[atual];
        const caixa = document.getElementById(`shop-${atual}`);

        // Limpa os produtos exibidos anteriormente
        caixa.innerHTML = '';

        const itens = Object.keys(categoriasAtual);

        for (let j = 0; j < itens.length; j++) {

            const item = itens[j];

            // Verifica se a jogadora ainda não possui o produto
            if (!estado.inventario[atual].includes(item)) {

                const botao = document.createElement('button');
                const imagem = document.createElement('img');

                imagem.src = categoriasAtual[item];
                botao.appendChild(imagem);

                // Ao clicar, abre a janelinha com os detalhes do item
                botao.addEventListener('click', function() {
                    abrirDetalhes(atual, item);
                });

                caixa.appendChild(botao);

            }

        }

    }

}

document.getElementById('voltarInicial').addEventListener('click', ()=>{
    document.getElementById('shop').classList.add('escondido')
})

// =====================================================
// JANELINHA DE DETALHES (MODAL)
// =====================================================

function abrirDetalhes(categoria, nome) {
    
    document.getElementById('dinheiroLoja').textContent =
        'R$ ' + Number(estado.dinheiro).toFixed(2).replace('.', ',');
        
    // Procura o produto na lista para pegar preço e nome
    const produto = estado.produtos.find(function(item) {
        return item.categoria === categoria && item.nome === nome;
    });

    if (!produto) return;

    // Preenche a div com imagem, nome e preço
    document.getElementById('modal-img').src = estado.roupas[categoria][nome];
    document.getElementById('modal-nome').textContent = produto.nome;
    document.getElementById('modal-preco').textContent = produto.preco;

    // Configura o botão "Comprar" da janelinha
    const btnComprar = document.getElementById('btn-confirmar-compra');
    
    // Substitui o clique anterior para comprar apenas o item atual
    btnComprar.onclick = function() {
        comprar(categoria, nome);
        fecharModal();
    };

    // Mostra a janelinha
    document.getElementById('modal-produto').style.display = 'block';

}

function fecharModal() {
    document.getElementById('modal-produto').style.display = 'none';
}

// Configura o botão de cancelar/fechar
document.getElementById('btn-fechar-modal').addEventListener('click', fecharModal);


// =====================================================
// COMPRAR PRODUTO
// =====================================================

function comprar(categoria, nome) {

    // Procura o produto na lista
    const produto = estado.produtos.find(function(item) {
        return item.categoria === categoria && item.nome === nome;
    });

    // Verifica se encontrou o produto
    if (!produto) return;

    // Verifica se já possui o produto
    if (estado.inventario[categoria].includes(nome)) return;

    // Verifica se tem dinheiro suficiente
    if (estado.dinheiro < produto.preco) return;

    // Retira o dinheiro
    estado.dinheiro -= produto.preco;

    // Adiciona o produto ao inventário
    estado.inventario[categoria].push(nome);

    // Salva e atualiza a interface
    salvar();
    atualizarInterface();

    // Refaz a loja
    atualizarLoja();

}
