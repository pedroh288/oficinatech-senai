# Tabela das 36 frases classificadas

Legenda: **RF** requisito funcional · **RNF** requisito não funcional (com categoria) · **RN** regra de negócio · **RD** requisito de domínio.

| Tipo | Quantidade |
|---|---|
| RF | 18 |
| RN | 8 |
| RNF | 7 |
| RD | 3 |
| **Total** | **36** |

| Código | Cena | Frase original | Justificativa (como está no slide) | Tipo | Categoria RNF |
|---|---|---|---|---|---|
| F01 | 2 | Eu cadastro o cliente com nome, CPF, telefone e e-mail, e cada veículo dele com placa, modelo, ano e quilometragem. | Cadastro de cliente e veículo | RF | — |
| F02 | 2 | Só que sempre tem erro de CPF ou de placa. O sistema deve validar o CPF e a placa sempre que eu cadastrar um cliente ou um veículo. | Validação de CPF e placa | RF | — |
| F03 | 2 | Poderia! O cliente pode agendar a visita pelo aplicativo, escolhendo um dia e um horário disponíveis. | Agendamento de visita pelo app | RF | — |
| F04 | 2 | Eu abro uma ordem de serviço, a OS, para o veículo do cliente e anoto a queixa relatada. | Abertura de OS com queixa | RF | — |
| F05 | 3 | Todo carro passa por um diagnóstico meu ou de outro mecânico. Toda OS começa assim, e a gente registra os defeitos que encontrou. | Diagnóstico inicial e registro de defeitos em toda OS | RN | — |
| F06 | 2 | Tem cliente que diz que o carro chegou sem arranhão. Então, ao abrir a OS, eu posso anexar fotos pra registrar o estado do carro na chegada. | Anexo de fotos na abertura da OS | RF | — |
| F07 | 3 | Hoje a Carla refaz tudo no papel pra calcular. Eu quero que o sistema gere o orçamento com peças e mão de obra a partir do diagnóstico. | Geração de orçamento a partir do diagnóstico | RF | — |
| F08 | 5 | Ligaram e eu disse "pode fazer". Depois cobraram mais do que eu tinha entendido. Hoje eu queria receber o orçamento por WhatsApp ou por e-mail, o que eu escolher. | Envio de orçamento por WhatsApp ou e-mail | RF | — |
| F09 | 5 | E queria aprovar ou reprovar o orçamento pelo aplicativo, sem precisar sair de casa. | Aprovação ou reprovação de orçamento pelo app | RF | — |
| F10 | 1 | Trava! Orçamento sem resposta em 5 dias úteis tem que ser cancelado sozinho. | Cancelamento automático após 5 dias úteis sem resposta | RN | — |
| F11 | 1 | A Carla dá até 10%. Acima de 10% só eu, o gerente, posso conceder. | Limite de desconto (até 10% Carla; acima, gerente) | RN | — |
| F12 | 1 | E cliente que já fez 5 serviços aqui ganha 10% de desconto na mão de obra. É a nossa fidelidade. | Desconto fidelidade de 10% na mão de obra após 5 serviços | RN | — |
| F13 | 4 | Numa prancheta e em duas caixas de papelão, meu filho. O almoxarife, que sou eu, cadastra as peças e os fornecedores, hoje no meu caderno. | Cadastro de peças e fornecedores | RF | — |
| F14 | 4 | Quando o orçamento é aprovado, o sistema deve sempre reservar as peças no estoque, pra ninguém pegar a peça de outro carro. | Reserva de peças no estoque ao aprovar orçamento | RN | — |
| F15 | 4 | Aí eu posso solicitar a compra ao fornecedor. | Solicitação de compra ao fornecedor | RF | — |
| F16 | 4 | Não descubro, só quando acaba! Queria que o sistema me alertasse quando uma peça ficasse abaixo do estoque mínimo. | Alerta de estoque mínimo | RF | — |
| F17 | 3 | A gente ganha comissão. Cada mecânico registra as horas trabalhadas em cada OS, e a comissão dele é calculada por OS. | Registro de horas e cálculo de comissão por OS | RF | — |
| F18 | 3 | Não! Serviço de injeção eletrônica só pode ser executado por mecânico com certificação técnica. | Injeção eletrônica exige mecânico certificado | RN | — |
| F19 | 3 | Enquanto eu mexo no motor, o pessoal da higienização lava e limpa o carro, ao mesmo tempo. A vistoria final só começa quando os dois terminam. | Mecânica e higienização em paralelo antes da vistoria final | RN | — |
| F20 | 1 | Já sumiu peça, sim. Toda alteração que um funcionário fizer no sistema tem que ficar registrada em log de auditoria, quem, o quê e quando, sem exceção. | Log de auditoria para alterações de funcionários | RNF | Segurança |
| F21 | 1 | Quero que o cliente acompanhe o andamento da ordem de serviço pelo aplicativo, sem ficar ligando pra gente o dia inteiro. | Acompanhamento da OS pelo app | RF | — |
| F22 | 6 | Pode falar. Sobre cancelar: a OS só pode ser cancelada antes do início da execução. Depois que o carro está na mão do mecânico, não tem volta. | Cancelamento de OS permitido só antes da execução | RN | — |
| F23 | 2 | Eu registro a entrega do veículo e a OS é encerrada. | Registro de entrega e encerramento da OS | RF | — |
| F24 | 2 | Na hora de pagar, o cliente pode usar Pix, cartão ou boleto, tudo por meio do gateway de pagamentos. | Pagamento via Pix, cartão ou boleto no gateway | RF | — |
| F25 | 1 | Meu contador também me enche com isso: a emissão da nota fiscal de serviço tem que seguir a legislação fiscal do município. | Emissão de NF-e conforme legislação municipal | RD | — |
| F26 | 1 | E a garantia dos serviços segue o Código de Defesa do Consumidor: 90 dias para serviços duráveis. | Garantia conforme CDC (90 dias para serviços duráveis) | RD | — |
| F27 | 2 | E no final, se o cliente quiser, ele pode avaliar o serviço com uma nota de 1 a 5. | Avaliação final do serviço de 1 a 5 | RF | — |
| F28 | 1 | E que o sistema avise o cliente a cada mudança de status da OS, por SMS, e-mail ou WhatsApp. | Notificação de mudança de status (SMS, e-mail ou WhatsApp) | RF | — |
| F29 | 1 | Quero abrir no celular um relatório de faturamento por período e por mecânico. Não gosto de planilha com mil colunas. | Relatório de faturamento por período e mecânico no celular | RF | — |
| F30 | 2 | E o cliente que olha o status no app reclama de lentidão. O aplicativo tem que atualizar o status da OS em até 3 segundos. | Atualização do status no app em até 3 segundos | RNF | Desempenho |
| F31 | 6 | O sistema tem que suportar 50 usuários simultâneos sem perda de desempenho. | Suporte a 50 usuários simultâneos sem perda de desempenho | RNF | Desempenho |
| F32 | 6 | As senhas têm que ser armazenadas criptografadas. Antes era post-it colado na tela, imagina. | Armazenamento de senhas criptografadas | RNF | Segurança |
| F33 | 6 | A oficina abre das 7h às 19h. O sistema tem que estar disponível 99% do tempo durante o horário de funcionamento. | Disponibilidade de 99% das 7h às 19h | RNF | Disponibilidade |
| F34 | 6 | O site tem que funcionar em Chrome, Firefox e Edge, e o aplicativo em Android 10 ou superior. | Compatibilidade com Chrome, Firefox, Edge e Android 10+ | RNF | Portabilidade |
| F35 | 2 | Tem, e o cliente não espera. Abrir uma OS tem que levar no máximo 4 telas. | Abertura de OS em no máximo 4 telas | RNF | Usabilidade |
| F36 | 1 | Os dados dos clientes, meu advogado diz que é LGPD. Tem que ser tratado direitinho. | Adequação dos dados de clientes à LGPD | RD | — |

