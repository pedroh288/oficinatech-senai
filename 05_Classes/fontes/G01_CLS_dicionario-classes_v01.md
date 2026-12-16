Total: **41 classes** , contando 2 interfaces e 1 enumeração. Cada linha traz a responsabilidade em uma frase e os requisitos funcionais (RF) e regras de negócio (RN) que a classe atende. Os RFs seguem a numeração de `G01_REQ_rfs-reescritos_v02.md`.

## Domínio e papéis

| Classe | Tipo | Responsabilidade | RFs | RNs |
|---|---|---|---|---|
| **Usuario** | Classe abstrata | Representa qualquer pessoa que entra no sistema (dados de identificação e autenticação com senha criptografada) e obriga cada papel a informar o seu perfil. | RF14, RF22, RF23 | RN10, RN13 |
| **Cliente** | Classe (herda de Usuario) | Dono do veículo: escolhe o canal de aviso, aprova ou reprova orçamento, acompanha a OS e avalia o serviço; sabe dizer se é cliente fiel (5 ou mais serviços). | RF02, RF15, RF17, RF18, RF22, RF24 | RN04 |
| **Atendente** | Classe (herda de Usuario) | Pessoa do balcão: abre a OS, registra a entrega e concede descontos dentro do seu limite de 10%. | RF03, RF05, RF16 | RN03, RN09 |
| **Mecanico** | Classe (herda de Usuario) | Executa diagnóstico e serviço, registra defeitos e horas, e só pode pegar injeção eletrônica se tiver certificação técnica. | RF04, RF13 | RN01, RN06, RN07 |
| **Almoxarife** | Classe (herda de Usuario) | Cuida do estoque: cadastra peças e fornecedores e solicita compra quando falta peça. | RF09, RF11 | RN05 |
| **Gerente** | Classe (herda de Usuario) | Autoriza descontos acima de 10% (até o teto de 20%), aprova compras de peças e consulta o faturamento por período e por mecânico. | RF11, RF21 | RN03 |
| **LogAuditoria** | Classe | Guarda quem fez o quê e quando em toda alteração feita por funcionário, sem exceção. | RF14 | RN13 |
| **Veiculo** | Classe | Guarda placa, modelo, ano e quilometragem do carro e valida o formato da placa. | RF22, RF23 | RN10 |
| **Agendamento** | Classe | Reserva dia e horário livres para a visita do cliente e controla a ocupação da agenda (2 vagas por hora, dentro das 7h às 19h). | RF24 | RN11 |
| **OrdemServico** | Classe | Eixo do sistema: reúne queixa, status, valores e datas de um atendimento e controla as mudanças de status, o cancelamento (só antes da execução) e o encerramento; ao mudar de status, avisa o cliente. | RF03, RF15, RF16, RF20 | RN01, RN02, RN08, RN09, RN12 |
| **StatusOS** | Enumeração | Lista os 10 estados possíveis da OS (Aberta, Em diagnóstico, Aguardando aprovação, Aprovada, Aguardando peças, Em execução, Em vistoria, Concluída, Entregue, Cancelada). | RF15, RF20 | RN09 |
| **FotoOS** | Classe | Arquivo de foto que registra o estado do carro na chegada, anexado na abertura da OS (opcional, até 10 por OS). | RF05 | — |
| **Defeito** | Classe | Problema encontrado no diagnóstico; indica se o conserto exige injeção eletrônica. | RF04 | RN01, RN07 |
| **Orcamento** | Classe | Calcula e guarda o orçamento da OS (peças e mão de obra), aplica desconto, é enviado ao cliente, aprovado, reprovado ou expira em 5 dias úteis. | RF01, RF02, RF06 | RN02, RN03, RN04 |
| **ItemOrcamento** | Classe | Linha do orçamento: uma peça ou um serviço de mão de obra, com quantidade e valor unitário. | RF06 | RN04 |
| **Peca** | Classe | Item de estoque com saldo e estoque mínimo; diz se há saldo, baixa a quantidade e sinaliza quando fica abaixo do mínimo. | RF09, RF12 | RN05 |
| **Fornecedor** | Classe | Empresa que vende peças para a oficina (nome, CNPJ, telefone). | RF09, RF11 | — |
| **ReservaPeca** | Classe | Separa no estoque a quantidade de uma peça para uma OS aprovada e a libera se a OS for cancelada. | RF10 | RN05 |
| **PedidoCompra** | Classe | Pedido de compra de uma peça a um fornecedor, solicitado pelo almoxarife e aprovado pelo gerente antes do envio. | RF11, RF12 | RN05 |
| **Execucao** | Classe de associação | Registra as horas que um mecânico trabalhou em uma OS e calcula a comissão dele naquela OS. | RF13 | RN06 |
| **Avaliacao** | Classe | Nota de 1 a 5 (e comentário opcional) que o cliente dá ao serviço depois do atendimento. | RF18 | — |
| **IPagamento** | Interface | Contrato comum de qualquer forma de pagamento: processar, confirmar e informar o meio. | RF17 | RN12 |
| **PagamentoPix** | Classe (realiza IPagamento) | Pagamento por Pix, com chave e identificador da transação, via gateway. | RF17 | RN12 |
| **PagamentoCartao** | Classe (realiza IPagamento) | Pagamento por cartão (número mascarado e parcelas), via gateway. | RF17 | RN12 |
| **PagamentoBoleto** | Classe (realiza IPagamento) | Pagamento por boleto (código de barras e vencimento), via gateway. | RF17 | RN12 |
| **INotificador** | Interface | Contrato comum de qualquer canal de aviso ao cliente: enviar mensagem e informar o canal. | RF01, RF20 | — |
| **NotificacaoSMS** | Classe (realiza INotificador) | Envia o aviso por SMS. | RF20 | — |
| **NotificacaoEmail** | Classe (realiza INotificador) | Envia o aviso (ou o orçamento) por e-mail. | RF01, RF20 | — |
| **NotificacaoWhatsApp** | Classe (realiza INotificador) | Envia o aviso (ou o orçamento) por WhatsApp. | RF01, RF20 | — |

## Camada de aplicação (Tela, Controller, DAO)

Estas quatro classes existem para que o diagrama de sequência **Abrir OS** use só objetos que estão no diagrama de classes (regra de consistência da etapa 6). Os nomes são os mesmos do diagrama `G01_SEQ_diagramas-sequencia_V01.drawio`.

| Classe | Tipo | Responsabilidade | RFs | RNs |
|---|---|---|---|---|
| **TelaAberturaOS** | Camada Tela (fronteira) | Tela em que o atendente preenche CPF, placa, queixa e fotos e vê a confirmação da OS aberta. | RF03, RF05, RF23 | RN10 |
| **OSController** | Camada Controller | Coordena a abertura da OS: valida os dados, pede a gravação e devolve o resultado à tela. | RF03 | RN10 |
| **ClienteVeiculoDAO** | Camada DAO | Acesso aos dados de cliente e veículo; valida CPF e placa no cadastro. | RF22, RF23 | RN10 |
| **OSDAO** | Camada DAO | Acesso aos dados da OS: insere, busca por número, atualiza o status e registra o pagamento. | RF03, RF15, RF17 | RN12, RN13 |
| **TelaOrcamento** | Camada Tela (fronteira) | Mostra o orçamento ao cliente e recebe a escolha de aprovar ou reprovar. | RF01, RF02 | RN02 |
| **OrcamentoController** | Camada Controller | Confere o prazo, aprova ou reprova, reserva peças e muda o status da OS. | RF02, RF10 | RN02, RN05 |
| **OrcamentoDAO** | Camada DAO | Busca o orçamento da OS e grava a decisão. | RF01, RF02 | RN13 |
| **TelaPagamento** | Camada Tela (fronteira) | Cliente escolhe Pix, cartão ou boleto e vê o comprovante ou o erro. | RF17 | RN12 |
| **PagamentoController** | Camada Controller | Escolhe a realização de `IPagamento`, cobra, confirma, registra o pagamento no log e avisa o cliente. | RF17, RF20 | RN12, RN13 |
| **TelaCancelamentoOS** | Camada Tela (fronteira) | O atendente informa o motivo e confirma o cancelamento; a tela mostra o resultado ou o bloqueio. | RF25 | RN09 |
| **CancelamentoController** | Camada Controller | Confere `podeCancelar()`, cancela a OS, libera as peças, registra no log e avisa o cliente. | RF25, RF20 | RN09, RN13 |
| **NotificadorFactory** | Camada Controller (fábrica) | Cria o `INotificador` do canal preferido (SMS, e-mail ou WhatsApp). | RF20 | — |

## Métodos que as sequências usam

| Mensagem na sequência Abrir OS | Classe dona do método | Assinatura no diagrama de classes |
|---|---|---|
| `PreencherDadosOS()` | TelaAberturaOS | `+ PreencherDadosOS(): void` |
| `abrirOS()` | OSController | `+ abrirOS(os: OrdemServico, fotos: List<FotoOS>): int` |
| `ValidarCPFPlaca()` | ClienteVeiculoDAO | `+ ValidarCPFPlaca(cpf: String, placa: String): boolean` |
| `inserirOS(os, fotos)` | OSDAO | `+ inserirOS(os: OrdemServico, fotos: List<FotoOS>): int` |
| `exibirConfirmacao()` | TelaAberturaOS | `+ exibirConfirmacao(): void` |

