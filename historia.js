let telaCelularAtiva = 'tela-home';

let clicouEmFoto = false;




// EVENTOS

const eventos = [

    {
        id: 'abertura',

        requisitos: function () {
            return true;
        },

        falas: [

            {
                texto: '...',

                acao: function () {

                    // objeto teste
                    DesabilitarObjeto()

                }
            },

            {
                texto: 'Você acabou de acordar.',
                acao: function () {
                }
            },

            {
                texto: 'Hoje é um domingo tranquilo, sem nenhuma responsabilidade que te force a sair.'
            },

            {
                texto: function () {

                    const clima = climaDeHoje();

                    if (clima === 0) {
                        return 'Está ensolarado. Um clima realmente bom para te animar.';
                    }

                    if (clima === 1) {
                        return 'Está chovendo hoje. A previsão do tempo não havia prometido sol, mas também não tinha mencionado chuva.';
                    }

                    return 'Está trovejando lá fora. Um clima bom para ficar em casa, embora só te faça querer se enterrar ainda mais nas cobertas.';
                }
            },

            {
                texto: 'Você ainda tem alguns minutos antes de precisar levantar.'
            },

            {
                texto: 'O que pretende fazer?',

                escolhas: [

                    {
                        texto: 'Levantar logo e começar o dia.',

                        acao: function () {
                            estado.Escolhas.push('continuou_abertura');
                        },

                        falas: [
                            {
                                texto: 'Você se espreguiça e finalmente deixa a cama.'
                            }
                        ]
                    },

                    {
                        texto: 'Ficar mais alguns minutos na cama.',

                        acao: function () {
                            estado.Escolhas.push('permaneceu_deitada');
                        },

                        falas: [
                            {
                                texto: 'Você decide aproveitar mais um pouquinho o conforto das cobertas.'
                            },

                            {
                                texto: 'Afinal, não é como se alguém estivesse esperando você acordar...'
                            }
                        ]
                    },

                    {
                        texto: 'Pegar o celular e conferir as notificações.',

                        acao: function () {
                            estado.Escolhas.push('pegou_celular');
                        },

                        falas: [
                            {
                                texto: 'Você se espreguiça e finalmente deixa a cama.'
                            },

                            {
                                texto: 'Estendendo sua mão, você pega seu celular ao lado da cabeceira.'
                            },

                            {
                                nome: nomeJogadora,
                                texto: 'Bem, talvez tenhamos alguma novidade?',

                                acao: function () {
                                    habilitarBotaoCelular();
                                    document.getElementById('btn-celular').click();
                                    desabilitarBotaoCelular();
                                }
                            }
                        ]
                    }

                ]
            }

        ]
    },


    {
        id: 'evento_observacao',

        requisitos: function () {
            return estado.Escolhas.includes('observou_ambiente');
        },

        falas: [
            {
                texto: 'Você se lembra de ter observado o ambiente anteriormente.'
            }
        ]
    },


    {
        id: 'evento_chat',

        requisitos: function () {

            const celular = document.getElementById('celularAberto');
            const estaAberto = !celular.classList.contains('escondido');

            return estaAberto && telaCelularAtiva === 'tela-chat';
        },

        falas: [

            {
                texto: 'Você abriu o aplicativo de chat.'
            },

            {
                texto: 'A última foto que você mandou foi ontem à noite, há mais de 10 horas.'
            }

        ]
    },


    {
        id: 'primeira-foto',

        requisitos: function () {

            return estado.Escolhas.includes('pegou_celular')
                && clicouEmFoto;

        },

        falas: [

            {
                texto: 'Sem pestanejar muito, você abriu a câmera'
            },

            {
                texto: 'Estava usando um sutiã com algumas rebarbas onduladas nos lados.'
            },

            {
                texto: 'Olhou para as fotos por algum tempo.'
            },

            {
                texto: 'Na verdade, você conseguiu tirar uma foto realmente bonita. Talvez a melhor dessa semana.'
            },

            {
                nome: nomeJogadora,
                texto: 'Humpf, bem... Acho que essa está boa'
            },

            {
                texto: 'Assim que você clicou, sua mensagem recebeu algumas reações do chat.',

                acao: function () {
                    mudar('humor', estado.humor + 5);
                    mudar('energia', estado.energia - 10);
                }
            },

            {
                texto: 'Na vida que levava, a fidelidade dos seus admiradores não era realmente constante.'
            },

            {
                texto: 'Apesar disso, mesmo com poucos seguidores, ainda conseguia manter os mais fiéis.'
            },

            {
                nome: 'oh_my_deus',
                texto: 'Pensei que hoje a gente ia ficar sem atualização.'
            },

            {
                texto: 'Você sorriu de leve ao ver a mensagem.'
            },

            {
                texto: 'Decidiu enviar mais uma mensagem'
            },

            {
                nome: nomeJogadora,
                texto: 'Haha, claro que não! Quando eu deixei vocês na mão?',

                acao: function () {
                    const celular = document.getElementById('celularFrame');
                    enviarBalao('.........');
                }
            },

            {
                nome: nomeJogadora,
                texto: 'Prometo que voltarei a rotina normal logo logo <3',

                acao: function () {
                    const celular = document.getElementById('celularFrame');
                    enviarBalao('......');
                }
            },

            {
                texto: 'Ainda deitada na cama, largou seu celular em cima dos cobertores, rolando na cama',

                acao: function () {
                    document.getElementById('celularAberto')
                        .classList.add('escondido');
                }
            },

            {
                texto: 'Mesmo que pensassem que era um trabalho fácil, você ainda se cansava de ter que conciliá-lo com todo o resto.'
            },

            {
                texto: 'E além do mais, apesar de gostar do que fazia, isso ainda a fazia de vez em quando se sentir meio boba com o que postava.'
            },

            {
                texto: 'Apesar de que deveriam realmente sentir um pouco mais do que vergonha para assinarem com você, com certeza era apenas por você ter valores realmente acessíveis para todos.',

                acao: function () {
                    estado.Escolhas.push('primeira-foto');
                }
            }

        ]
    },


    {
        id: 'continuacao_abertura',

        requisitos: function () {

            const escolhas = estado.Escolhas;

            if (escolhas.includes('pegou_celular')) {
                return escolhas.includes('primeira-foto');
            }

            return escolhas.includes('continuou_abertura')
                || escolhas.includes('permaneceu_deitada');

        },

        falas: [

            {
                texto: 'Apesar de apresentar-se de forma reveladora na internet, ainda se sentia como a garota tímida de antes.',

                acao: function () {
                    document.getElementById('celularAberto')
                        .classList.add('escondido');
                }
            },

            {
                texto: 'Desde que terminou seu ensino médio, suas amizades foram sendo diminuídas ao ponto de que, mesmo que fizesse menos de 3 anos que concluiu, já haia perdido a maior parte das suas amizades'
            },

            {
                texto: 'O que, sem dúvida, te deixou com cada vez menos portas de trabalho.'
            },

            {
                texto: 'Todos seus amigos conseguiram empregos com uma facilidade incrível.'
            },

            {
                texto: 'Por exemplo, Althea e Sammy conseguiram emprego pelas conexões da família de Sammy.'
            },

            {
                texto: 'Vocês já tinham sido amigas próximas, tendo se conhecido logo no início do primeiro ano.'
            },

            {
                texto: 'Realmente, você não fazia ideia do porquê elas terem se tornado tão distantes tão rapidamente.'
            },

            {
                texto: 'Talvez fosse sua personalidade ou modo que passou a se portar, você nunca descobriria.'
            },

            {
                texto: 'Você ainda tinha um trabalho formal em uma pequena sorveteria.'
            },

            {
                texto: 'Infelizmente, isso era um tinha, e não tem.'
            },

            {
                texto: 'Depois de seu ex-namorado, que havia passado de um espectador para alguém que você compartilhava toda sua vida, começou a se tornar sufocante ao ponto de aparecer em seu trabalho mesmo após o término,'
            },

            {
                texto: 'a gerente da sorveteria reclamou o suficiente nos ouvidos da dona para que você fosse despedida.'
            },
            
            {
                texto: 'Hoje seria o seu último dia no seu trabalho',
                acao: function () {
                    SelecionarCenario('sorveteria')
                }
            },
            {
                texto: 'Não era muito melhor os olhares de pena que sua colega lhe direcionou'
            },

            {
                texto: 'Myimyioo!',
                nome: 'Amy',
                acao: function () {
                    CriarPersonagem('Amy', 'pos-centro');
                }

            },
            {
                texto: 'Sua amiga e colega de trabalho, Amy, chegou até você, largando oque quer que ela estivesse fazendo',
            },
            {
                texto: 'Não consigo acreditar que você vai embora',
                nome: 'Amy',
            },
            {
                texto: 'E você nem tem culpa!',
                nome: 'Amy',
            },
            {
                texto: 'Amy se aproximou, falando baixinho, mas ainda com uma voz raivosa',
            },
            {
                texto: 'Tudo isso por que aquela megera não quis te ouvir quando você falou sobre ele!',
                nome: 'Amy',
            },
            {
                texto: 'Ainda não consigo acreditar que você vai embora e eu vou ficar sozinha',
                nome: 'Amy',
            },
            {
                texto: 'Nunca confiei nela, mas agora que ela nos separou, gosto menos ainda dela',
                nome: 'Amy',
            },
            {
                texto: 'Você riu de leve'
            },
            {
                texto: 'Amy, não seja por isso',
                nome: nomeJogadora,
            },
            {
                texto: 'Ainda posso continuar te mandando mensagem todos os dias',
                nome: nomeJogadora,
            },
            {
                texto: 'Não é só isso, Myimyio!',
                nome: 'Amy',
            },
            {
                texto: 'Agora não vamos mais nos ver com tanta frequência',
                nome: 'Amy',
            },
            {
                texto: 'Nós somos amigas há tanto tempo...',
                nome: 'Amy',
            },
            {
                texto: 'E agora, por causa daquilo...',
                nome: 'Amy',
            },
            {
                texto: '...',
                nome: 'Amy',
            },
            {
                texto: 'Essa nossa rotina vai acabar, sabe?',
                nome: 'Amy',
            },
            {
                texto: 'Amy colocou a mão dramaticamente em seu peito, como se estivesse com o coração quebrado'
            },
            {
                texto: 'Acho que vou sentir mais sua falta do que você a minha',
                nome: 'Amy',
            },
            {
                texto: 'Hahah, Amy! Não aja assim',
                nome: nomeJogadora,
            },
            {
                texto: 'Fui eu quem te implorou para nos mudarmos para a mesma cidade',
                nome: nomeJogadora,
            },
            {
                texto: 'Como seria eu que sentiria menos saudade?',
                nome: nomeJogadora,
            },
            {
                texto: 'Você pegou o esfregão, já começando a limpar o chão',
            },

        ]
    }

];


// VERIFICAR EVENTOS

function VerificaPodeAcontecerEvento(evento) {

    return !estado.Eventos.includes(evento.id)
        && (!evento.requisitos || evento.requisitos());

}


// DIÁLOGO DE ENERGIA ZERADA

const dialogoEnergiaZerada = [

    {
        texto: 'Você já trabalhou demais hoje.'
    },

    {
        texto: function () {

            const periodo = estado.Nperiodo;

            if (periodo === 0 || periodo === 1) {
                return 'Ainda era manhã, mas você mal conseguia se sustentar de pé.';
            }

            if (periodo === 2) {
                return 'Já era tarde, você teve tempo para completar ao menos metade das suas tarefas';
            }

            return 'Já era de noite, e sua hora de dormir já estava chegando de qualquer jeito.';

        }
    },

    {
        texto: 'Você se deita em sua cama, dormindo imediatamente e só acordando no dia seguinte.',

        acao: function () {
            dormir();
        }
    }

];


// PROCURAR EVENTOS DISPONÍVEIS

function verificarEventos() {

    if (DialogoAtivo) return;

    if (estado.energia <= 0) {
        iniciarDialogo(dialogoEnergiaZerada);
        return;
    }

    for (const evento of eventos) {

        if (VerificaPodeAcontecerEvento(evento)) {

            estado.Eventos.push(evento.id);

            salvar();
            iniciarDialogo(evento.falas);

            return;

        }

    }

}


// BOTÃO DO CELULAR

function desabilitarBotaoCelular() {
    document.getElementById('btn-celular').disabled = true;
}

function desabilitarBotaoDormir() {
    document.getElementById('dormir-btn').disabled = true;    
}

function habilitarBotaoCelular() {
    document.getElementById('btn-celular').disabled = false;
}



