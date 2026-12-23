# WhenLifeGivesYouLemons

# When Life Gives You Lemons 🍋

Projeto de um jogo de navegador desenvolvido com **HTML, CSS e JavaScript**.

O jogo utiliza sistemas de gerenciamento de estado, passagem de tempo, interação com cenários, diálogos, inventário, economia e eventos narrativos.

## 📁 Estrutura do projeto

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura principal do jogo |
| `styles.css` | Estilização geral |
| `dialogo.css` | Estilização dos diálogos |
| `estado.js` | Estado global, calendário, clima e funções gerais |
| `script.js` | Controles da página principal |
| `celular.js` | Aplicativos e interações do celular |
| `dialogo.js` | Sistema de diálogos e escolhas |
| `historia.js` | Eventos e progressão narrativa |
| `objetos.js` | Objetos interativos dos cenários |
| `preparar.js` | Inventário e equipamentos |
| `loja.js` | Loja, produtos e compras |
| `contas.js` | Despesas e gerenciamento de contas |
| `live.js` | Sistema de transmissões e simulação de audiência |

---

# 1. Estado geral — `estado.js`

Este arquivo contém a variável global `estado`, responsável por armazenar as informações da partida.

### Principais propriedades de `estado`

| Propriedade | Descrição |
|---|---|
| `Nmes` | Índice do mês atual (Janeiro = 0) |
| `Ndia` | Dia atual |
| `Nperiodo` | Período atual (0 a 3) |
| `cenario` | Cenário atual |
| `diaSemana` | Índice do dia da semana |
| `dinheiro` | Dinheiro disponível |
| `seguidores` | Quantidade de seguidores |
| `pontosReputacao` | Pontuação de reputação |
| `humor` | Nível de humor |
| `energia` | Nível de energia |
| `livesNaSemana` | Transmissões realizadas na semana |
| `livesTotal` | Total de transmissões |
| `fotosTotal` | Fotografias realizadas |
| `diasJogados` | Dias decorridos na partida |
| `Eventos` | IDs dos eventos já realizados |
| `Escolhas` | Histórico de escolhas narrativas |
| `inventario` | Itens adquiridos |
| `equipado` | Itens atualmente equipados |
| `fidelidade` | Dados persistentes dos usuários |
| `contas` | Valores das despesas |
| `climaMes` | Clima de cada dia do mês |

### Funções

#### `novoEstado()`

Cria uma nova partida com os valores iniciais.

**Parâmetros:** nenhum.

**Quando usar:** quando precisar iniciar uma partida do zero ou consultar a estrutura padrão do estado.

```js
estado = novoEstado();
```

#### `salvar()`

Salva o estado atual no `localStorage` do navegador.

**Parâmetros:** nenhum.

**Quando usar:** depois de realizar alterações que precisam persistir entre sessões.

```js
salvar();
```

#### `carregar()`

Recupera uma partida salva. Caso não exista um salvamento, cria um novo estado.

Também completa propriedades ausentes em salvamentos antigos.

**Parâmetros:** nenhum.

**Retorno:** objeto contendo o estado recuperado.

#### `mudar(campo, valor)`

Altera uma ou várias propriedades do estado.

**Parâmetros:**
- `campo`: nome da propriedade ou objeto contendo várias alterações.
- `valor`: novo valor, utilizado quando o primeiro parâmetro é uma propriedade individual.

**Exemplos:**

Alterar uma propriedade:

```js
mudar('dinheiro', 100);
```

Alterar várias propriedades:

```js
mudar({
    dinheiro: 100,
    energia: 80,
    humor: 60
});
```

**Quando usar:** sempre que precisar modificar o estado global. A função também salva e atualiza a interface automaticamente.

#### `TempoMes(tamanho)`

Gera uma lista aleatória de condições climáticas.

**Parâmetros:**
- `tamanho`: quantidade de dias que devem ser sorteados.

**Retorno:** array numérico:
- `0`: ensolarado.
- `1`: chuvoso.
- `2`: trovejando.

```js
const clima = TempoMes(30);
```

#### `nomeDaFama(seguidores)`

Converte a quantidade de seguidores em uma classificação textual.

**Parâmetros:**
- `seguidores`: quantidade atual de seguidores.

**Retorno:** classificação de fama.

#### `nomeDaReputacao(pontos)`

Converte a pontuação de reputação em uma classificação textual.

**Parâmetros:**
- `pontos`: pontuação atual.

**Retorno:** classificação de reputação.

#### `climaDeHoje()`

Retorna o clima do dia atual.

**Parâmetros:** nenhum.

**Retorno:** índice climático (0, 1 ou 2).

#### `iniciarSomAmbiente(nome)`

Inicia um som ambiente utilizando a biblioteca de áudio.

**Parâmetros:**
- `nome`: identificador do som.

Caso já exista um som ambiente em execução, ele será interrompido antes da reprodução do novo.

#### `pararSomAmbiente()`

Interrompe o som ambiente atual.

**Parâmetros:** nenhum.

#### `iniciarClima()`

Seleciona automaticamente o som ambiente de acordo com o clima atual.

**Parâmetros:** nenhum.

#### `CriarPersonagem(nome, classe, expressao)`

Cria um elemento visual de personagem no documento.

**Parâmetros:**
- `nome`: identificador do personagem, utilizado também como ID do elemento.
- `classe`: classe CSS responsável pelo posicionamento.
- `expressao`: índice da expressão que será exibida (opcional).

Quando o terceiro argumento não é informado, utiliza a primeira imagem cadastrada para o personagem.

#### `MudarPosicao(nome, classeNova)`

Altera a classe de posicionamento de um personagem existente.

**Parâmetros:**
- `nome`: ID do personagem.
- `classeNova`: nova classe CSS.

#### `TirarPersonagem(nome)`

Remove um personagem da interface.

**Parâmetros:**
- `nome`: ID do personagem.

#### `MudarExpressao(nome, expressao)`

Altera a imagem de expressão de um personagem.

**Parâmetros:**
- `nome`: ID do personagem.
- `expressao`: índice da imagem cadastrada.

#### `HabilitarObjeto(Objeto)`

Exibe a imagem de um objeto na interface.

**Parâmetros:**
- `Objeto`: chave correspondente ao objeto em `ListaObjetos`.

#### `DesabilitarObjeto()`

Esconde a exibição do objeto.

**Parâmetros:** nenhum.

#### `obterFundoCenario(nomeCenario)`

Retorna a imagem de fundo correspondente ao cenário e período atuais.

**Parâmetros:**
- `nomeCenario`: chave do cenário em `cenarios`.

#### `SelecionarCenario(CenarioAtt)`

Altera o cenário atual e redesenha seus objetos interativos.

**Parâmetros:**
- `CenarioAtt`: nome do cenário que será selecionado.

#### `atualizarInterface()`

Atualiza os elementos visuais que dependem do estado do jogo.

**Parâmetros:** nenhum.

É chamada automaticamente por `mudar()`.

#### `definirTelaCelular(tela)`

Atualiza a informação sobre qual tela do celular está aberta.

**Parâmetros:**
- `tela`: ID da tela selecionada.

#### `registrarCliqueFoto()`

Registra uma nova fotografia no contador da partida.

**Parâmetros:** nenhum.

---

# 2. Controles principais — `script.js`

#### `tocarSom(nome)`

Reproduz um efeito sonoro.

**Parâmetros:**
- `nome`: identificador do efeito sonoro disponibilizado pela biblioteca.

Exemplo:

```js
tocarSom('pop');
```

#### `dormir()`

Avança o calendário para o dia seguinte.

Também:
- Recupera humor e energia.
- Atualiza o dia da semana.
- Reseta o contador diário de fotografias.
- Atualiza os seguidores semanais quando necessário.
- Gera um novo clima quando ocorre a mudança de mês.

**Parâmetros:** nenhum.

**Quando usar:** quando a personagem for dormir ou quando algum evento exigir a passagem de um dia.

---

# 3. Celular — `celular.js`

#### `mostrarTela(id)`

Esconde as telas do celular e mostra somente a tela selecionada.

**Parâmetros:**
- `id`: ID HTML da tela que será exibida.

Exemplo:

```js
mostrarTela('tela-chat');
mostrarTela('tela-home');
mostrarTela('tela-banco');
```

**Quando usar:** ao abrir um aplicativo ou retornar à tela inicial.

#### `enviarBalao(texto)`

Adiciona uma mensagem de texto ao chat.

**Parâmetros:**
- `texto`: conteúdo da mensagem.

Exemplo:

```js
enviarBalao('Oi! Tudo bem?');
```

#### `enviarFoto()`

Adiciona um elemento visual de fotografia ao chat.

**Parâmetros:** nenhum.

**Quando usar:** quando uma interação precisar enviar uma fotografia na conversa.

---

# 4. Sistema de diálogos — `dialogo.js`

O sistema de diálogos utiliza arrays de objetos. Cada objeto representa uma fala ou uma etapa da conversa.

### Estrutura de uma fala

```js
{
    nome: 'Amy',

    texto: 'Olá! Como você está?',

    cenario: 'quarto',

    mudancas: {
        humor: 80
    },

    acao: function () {
        // Código executado ao exibir a fala.
    }
}
```

Propriedades disponíveis:

| Propriedade | Função |
|---|---|
| `nome` | Nome de quem está falando |
| `texto` | Conteúdo da fala |
| `cenario` | Cenário que será exibido |
| `mudancas` | Alterações no estado |
| `acao` | Função executada durante a fala |
| `escolhas` | Opções disponíveis para a jogadora |

O campo `texto` também pode receber uma função, permitindo gerar falas dinamicamente.

### Funções

#### `iniciarDialogo(lista)`

Inicia um diálogo.

**Parâmetros:**
- `lista`: array de objetos contendo as falas.

Exemplo:

```js
iniciarDialogo([
    {
        texto: 'Você acabou de acordar.'
    },
    {
        texto: 'O que pretende fazer?'
    }
]);
```

#### `obterValor(valor)`

Verifica se o valor recebido é uma função ou um valor comum.

**Parâmetros:**
- `valor`: texto, número ou função.

**Retorno:** resultado da função ou o próprio valor.

#### `mostrarFala()`

Exibe a fala atual, executando suas ações, alterações de estado e configurações de cenário.

**Parâmetros:** nenhum.

#### `mostrarNome(nomeDaFala)`

Exibe o nome de quem está falando e posiciona sua identificação na interface.

**Parâmetros:**
- `nomeDaFala`: nome do personagem.

#### `mostrarEscolhas(escolhas)`

Filtra e exibe as opções disponíveis.

**Parâmetros:**
- `escolhas`: array de objetos de escolha.

#### `criarBotaoEscolha(opcao)`

Cria um botão correspondente a uma escolha.

**Parâmetros:**
- `opcao`: objeto contendo as informações da escolha.

#### `escolherOpcao(opcao)`

Executa a escolha realizada pela jogadora.

**Parâmetros:**
- `opcao`: objeto da opção selecionada.

Estrutura de uma escolha:

```js
{
    texto: 'Sair de casa',

    requisitos: function () {
        return estado.energia > 20;
    },

    cenario: 'sorveteria',

    mudancas: {
        energia: estado.energia - 10
    },

    acao: function () {
        // Ação adicional.
    },

    falas: [
        {
            texto: 'Você saiu de casa.'
        }
    ]
}
```

#### `mostrarFalaAtual()`

Verifica se ainda existem falas e decide entre mostrar a próxima ou fechar o diálogo.

**Parâmetros:** nenhum.

#### `avancarDialogo()`

Avança para a próxima fala.

**Parâmetros:** nenhum.

#### `fecharDialogo()`

Encerra o diálogo, limpa a interface e verifica se existem novos eventos disponíveis.

**Parâmetros:** nenhum.

---

# 5. História e eventos — `historia.js`

Os eventos são armazenados no array `eventos`.

### Estrutura de um evento

```js
{
    id: 'evento_exemplo',

    requisitos: function () {
        return estado.diasJogados >= 3;
    },

    falas: [
        {
            texto: 'Um novo acontecimento!'
        }
    ]
}
```

Propriedades:

- `id`: identificador único do evento.
- `requisitos`: função que determina se o evento pode acontecer.
- `falas`: array de falas que será enviado ao sistema de diálogos.

### Funções

#### `VerificaPodeAcontecerEvento(evento)`

Verifica se um evento pode ser iniciado.

**Parâmetros:**
- `evento`: objeto do evento que será verificado.

**Retorno:** `true` ou `false`.

O evento não pode acontecer novamente se seu ID já estiver presente em `estado.Eventos`.

#### `verificarEventos()`

Percorre a lista de eventos e inicia o primeiro evento cujos requisitos forem atendidos.

**Parâmetros:** nenhum.

Também verifica se a energia chegou a zero e inicia o diálogo correspondente.

#### `desabilitarBotaoCelular()`

Desabilita o botão do celular.

#### `desabilitarBotaoDormir()`

Desabilita o botão de dormir.

#### `habilitarBotaoCelular()`

Reabilita o botão do celular.

Todas as três funções não recebem parâmetros.

---

# 6. Objetos dos cenários — `objetos.js`

Os objetos interativos são cadastrados no objeto `objetosCenario`.

### Estrutura de um objeto

```js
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
```

| Propriedade | Descrição |
|---|---|
| `nome` | Nome exibido ao passar o mouse |
| `esquerda` | Posição horizontal em vw |
| `topo` | Posição vertical em vh |
| `largura` | Largura do botão em vw |
| `altura` | Altura do botão em vh |
| `acao` | Função executada ao clicar |

#### `desenharObjetos()`

Remove os objetos anteriores e desenha os objetos cadastrados para o cenário atual.

**Parâmetros:** nenhum.

**Quando usar:** depois de trocar de cenário ou modificar a lista de objetos.

---

# 7. Inventário e equipamentos — `preparar.js`

As categorias de itens são:

- `conjunto`
- `acessorio`
- `brinquedo`

#### `desenharLista(categoria)`

Desenha os itens adquiridos de uma categoria.

**Parâmetros:**
- `categoria`: categoria do inventário.

Exemplo:

```js
desenharLista('conjunto');
```

#### `mostrarCamada(categoria)`

Atualiza a imagem da camada visual correspondente ao item equipado.

**Parâmetros:**
- `categoria`: categoria do equipamento.

#### `equipar(categoria, nome)`

Equipa ou remove um item.

**Parâmetros:**
- `categoria`: categoria do item.
- `nome`: identificador do item.

Exemplo:

```js
equipar('conjunto', 'pijama');
```

Se o item já estiver equipado, a função o remove.

A alteração é salva automaticamente.

#### `abrirPreparar()`

Abre a tela de preparação, atualizando todas as categorias do inventário.

**Parâmetros:** nenhum.

---

# 8. Loja — `loja.js`

Os produtos são cadastrados em `estado.produtos`.

### Estrutura de um produto

```js
{
    categoria: 'conjunto',
    nome: 'pijama',
    preco: 40
}
```

#### `atualizarLoja()`

Atualiza os produtos disponíveis na loja.

Itens que já pertencem ao inventário não são exibidos novamente.

**Parâmetros:** nenhum.

#### `abrirDetalhes(categoria, nome)`

Abre a janela de detalhes de um produto.

**Parâmetros:**
- `categoria`: categoria do produto.
- `nome`: identificador do produto.

#### `fecharModal()`

Fecha a janela de detalhes.

**Parâmetros:** nenhum.

#### `comprar(categoria, nome)`

Realiza a compra de um produto.

**Parâmetros:**
- `categoria`: categoria do produto.
- `nome`: identificador do produto.

A função verifica se:
1. O produto existe.
2. A jogadora ainda não possui o produto.
3. Existe dinheiro suficiente.

Se a compra for válida, o dinheiro é descontado e o item é adicionado ao inventário.

Exemplo:

```js
comprar('acessorio', 'colar');
```

---

# 9. Contas e despesas — `contas.js`

As despesas são armazenadas no array `estado.contas`.

A ordem atual é:

| Constante | Índice | Despesa |
|---|---:|---|
| `ALUGUEL` | 0 | Aluguel |
| `ALIMENTACAO` | 1 | Alimentação |
| `INTERNET` | 2 | Internet |
| `AGUA` | 3 | Água |

### Funções

#### `SomarConta(indice, valor)`

Adiciona um valor a uma despesa.

**Parâmetros:**
- `indice`: índice da despesa.
- `valor`: quantidade a adicionar.

Exemplo:

```js
SomarConta(ALIMENTACAO, 25);
```

#### `totalDasContas()`

Soma todas as despesas.

**Parâmetros:** nenhum.

**Retorno:** valor total das contas.

#### `formatarValor(valor)`

Formata um número com duas casas decimais e vírgula como separador decimal.

**Parâmetros:**
- `valor`: número a formatar.

Exemplo:

```js
formatarValor(50);
// "50,00"
```

#### `avisoContas(texto)`

Exibe uma mensagem na interface das contas.

**Parâmetros:**
- `texto`: mensagem a exibir.

#### `desenharContas()`

Atualiza a lista de despesas e o valor total.

**Parâmetros:** nenhum.

#### `pagarContas()`

Tenta pagar todas as despesas de uma vez.

Verifica se existem contas pendentes e se o saldo é suficiente.

**Parâmetros:** nenhum.

#### `abrirContas()`

Abre a janela de gerenciamento das contas.

#### `fecharContas()`

Fecha a janela de gerenciamento das contas.

Ambas não recebem parâmetros.

---

# 10. Sistema de transmissões — `live.js`

Este arquivo concentra o sistema de transmissões, incluindo seu temporizador, interface e dados de audiência.

As funções e estruturas específicas desse módulo devem ser consultadas diretamente no arquivo, respeitando a separação entre os sistemas do jogo.

---

# 11. Observações importantes

### Alteração do estado

Sempre que uma alteração precisar ser salva e refletida na interface, prefira utilizar:

```js
mudar('propriedade', valor);
```

ou:

```js
mudar({
    propriedade1: valor1,
    propriedade2: valor2
});
```

Evite alterar diretamente `estado` quando a mudança também exigir atualização visual.

### Adicionando novos itens

Ao cadastrar um produto, verifique se ele também foi adicionado às estruturas correspondentes:

- `estado.produtos`
- `estado.roupas`
- `estado.inventario`
- `estado.equipado`

### Adicionando novos cenários

Um cenário precisa ser cadastrado em `cenarios`, contendo uma imagem para cada período do dia.

Caso possua objetos interativos, eles também precisam ser cadastrados em `objetosCenario`.

### Salvamento

O jogo utiliza `localStorage`, portanto os dados ficam armazenados no navegador utilizado pela jogadora.

Limpar os dados locais do navegador pode apagar o progresso.

---

**Projeto:** When Life Gives You Lemons  
**Linguagens:** HTML, CSS e JavaScript  
**Armazenamento:** localStorage  
**Execução:** navegador web
