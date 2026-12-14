# Regras que viram tela

Passo 2 · Entregável 2.4 · Regras de negócio. Para cada regra do catálogo (RN01 a RN13): em qual tela ela aparece, quando, com que componente, qual texto o usuário lê e o que acontece ao clicar.

## Regra de negócio × regra que vira tela

| | Regra de negócio (catálogo) | Regra que vira tela (2.4) |
|---|---|---|
| Responde | O que a oficina determina, com ou sem sistema. | O que a pessoa vê e faz quando a regra a alcança. |
| Escrita para | Analista e desenvolvedor. | Quem usa o sistema, em linguagem simples. |
| Contém | Enunciado, origem, exceção, violação, onde aparece. | Tela, gatilho, tipo, componente, texto exato, botões, ação. |
| Exemplo (RN03) | "Carla dá até 10% de desconto; acima, só gerente." | Janela "Desconto acima de 10%": "Só o gerente pode conceder descontos acima de 10%…" [Pedir autorização] [Voltar] |

13 regras do catálogo · 13 aparecem em alguma tela · 9 bloqueios · 3 avisos · 1 informação.

## Tipos de mensagem

| Tipo | Significado |
|---|---|
| BLOQUEIO | O sistema impede a ação e explica o motivo. |
| AVISO | O sistema deixa seguir ou segura uma etapa, e avisa o que falta. |
| INFORMAÇÃO | Mostra algo que já foi aplicado, sem exigir ação. |

Toda mensagem leva ícone + texto + cor. Cor nunca vai sozinha.

## As 13 regras

### RN01 — Falta o diagnóstico  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Diagnóstico · Atendente e mecânico |
| Quando aparece | Clicar em Gerar orçamento com a OS sem defeito registrado. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Falta o diagnóstico — "Registre os defeitos encontrados antes de gerar o orçamento." |
| Botões | [Registrar defeito] |
| Ao clicar | Abre o formulário de defeito. Gerar orçamento fica desativado até haver um defeito. |
| Exceção na tela | Nenhuma. |

### RN02 — Responda até 24/11  `AVISO`

| Campo | Descrição |
|---|---|
| Tela | Orçamentos · Cliente (app) e recepção |
| Quando aparece | Orçamento aguardando resposta. No fim do prazo, o cancelamento automático. |
| Tipo | Aviso |
| Componente | Faixa de mensagem na tela |
| Texto exato | Responda até 24/11 — "Este orçamento vale até 24/11. Sem resposta até lá, ele será cancelado."<br><br>  Mensagem de informação após o prazo: "O orçamento da OS 1042 foi cancelado por falta de resposta." |
| Botões | [Gerar novo orçamento] (na mensagem de cancelamento) |
| Ao clicar | Aprovar ou Não aprovar remove o aviso. Vencido o prazo, a OS vai para Cancelada e o cliente e a recepção recebem a mensagem ao lado. |
| Exceção na tela | Orçamento já respondido: o aviso não aparece. |

### RN03 — Desconto acima de 10%  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Resumo · Atendente |
| Quando aparece | Digitar desconto acima de 10% no resumo do orçamento. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Desconto acima de 10% — "Só o gerente pode conceder descontos acima de 10%. Peça a autorização dele para continuar." |
| Botões | [Voltar] [Pedir autorização] |
| Ao clicar | Envia o pedido ao gerente. O valor fica em espera até a resposta. |
| Exceção na tela | Desconto do gerente: o campo aceita o valor e mostra "Desconto autorizado por [nome do gerente]". |

### RN04 — Desconto de fidelidade  `INFORMAÇÃO`

| Campo | Descrição |
|---|---|
| Tela | Valores · Atendente e cliente |
| Quando aparece | Cliente com 5 serviços concluídos ou mais abre o orçamento. |
| Tipo | Informação |
| Componente | Faixa de mensagem na tela |
| Texto exato | Desconto de fidelidade — "10% de desconto na mão de obra, por você ter 5 serviços ou mais."<br><br>  Exemplo na tela: Mão de obra R$ 800,00 · Fidelidade (10%) − R$ 80,00 · Peças (sem desconto) R$ 220,00 |
| Botões | — |
| Ao clicar | Informativa. O desconto entra sozinho no total e aparece em linha separada. |
| Exceção na tela | Peças ficam sem o desconto padrão. |

### RN05 — Peça sem saldo  `AVISO`

| Campo | Descrição |
|---|---|
| Tela | Estoque · Almoxarife |
| Quando aparece | Aprovar o orçamento com uma peça sem saldo no estoque. |
| Tipo | Aviso |
| Componente | Janela de confirmação |
| Texto exato | Peça sem saldo — "Não há saldo de fluido de freio para reservar. A OS ficará Aguardando peças."<br><br>  Confirmação quando há saldo: "Peças reservadas para a OS 1042." |
| Botões | [Ver estoque] [Solicitar compra] |
| Ao clicar | Solicitar compra abre o pedido ao fornecedor. Com saldo, a reserva é imediata e aparece a confirmação ao lado. |
| Exceção na tela | Sem saldo: a reserva dessa peça não é feita e a falta é sinalizada. |

### RN06 — Faltam horas registradas  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Horas e comissões · Mecânico e gerente |
| Quando aparece | Tentar encerrar a OS sem horas registradas. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Faltam horas registradas — "Registre as horas trabalhadas de cada mecânico para encerrar a OS e calcular a comissão." |
| Botões | [Voltar] [Registrar horas] |
| Ao clicar | Abre o registro de horas da OS. |
| Exceção na tela | Catálogo: "sem horas registradas". A confirmar: OS sem mão de obra de mecânico gera comissão zero. |

### RN07 — Mecânico sem certificação  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Equipe · Mecânico-chefe |
| Quando aparece | Atribuir injeção eletrônica a mecânico sem certificação. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Mecânico sem certificação — "Injeção eletrônica só pode ser feita por mecânico com certificação técnica. Escolha outro mecânico." |
| Botões | [Escolher outro] |
| Ao clicar | Volta à lista. Quem não tem certificação aparece desativado, com o texto "Sem certificação". |
| Exceção na tela | Nenhuma. |

### RN08 — Vistoria bloqueada  `AVISO`

| Campo | Descrição |
|---|---|
| Tela | Checklist · Mecânico-chefe |
| Quando aparece | Tentar iniciar a vistoria final com alguma etapa pendente. |
| Tipo | Aviso |
| Componente | Faixa de mensagem na tela |
| Texto exato | Vistoria bloqueada — "A vistoria final começa quando o serviço mecânico e a higienização terminarem."<br><br>  Checklist na tela: ✓ Serviço mecânico · … Higienização (em andamento) |
| Botões | [Iniciar vistoria] (desativado enquanto houver etapa pendente) |
| Ao clicar | O botão Iniciar vistoria libera sozinho quando todas as etapas estiverem concluídas. |
| Exceção na tela | OS sem higienização: a etapa não aparece no checklist e não bloqueia. |

### RN09 — Não dá para cancelar  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Detalhes da OS · Atendente e gerente |
| Quando aparece | Clicar em Cancelar OS com a OS já em execução. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Não dá para cancelar — "Esta OS já está em execução. O cancelamento só é possível antes de a execução começar." |
| Botões | [Entendi] |
| Ao clicar | Fecha a mensagem. Depois que a execução começa, Cancelar OS fica desativado. |
| Exceção na tela | Catálogo prevê "exceção com auditoria". A confirmar: isso conflita com a regra de que OS em execução não volta atrás. |

### RN10 — Corrija os campos destacados  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Abertura da OS · Atendente |
| Quando aparece | Gravar cliente ou veículo com CPF ou placa inválidos. |
| Tipo | Bloqueio |
| Componente | Erro junto ao campo |
| Texto exato | Corrija os campos destacados — "Revise o CPF e a placa para gravar."<br><br>  Erro no campo CPF: "CPF inválido. Confira os números."<br><br>  Erro no campo Placa: "Placa inválida. Confira letras e números." |
| Botões | — |
| Ao clicar | O foco vai ao primeiro campo com erro. Gravar fica desativado até corrigir. |
| Exceção na tela | Cadastro rápido: no fluxo da OS, pede só nome, CPF, telefone e placa (a validação continua). |

### RN11 — Horário indisponível  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Agenda (app) · Cliente |
| Quando aparece | Tocar em horário ocupado ou fora do expediente (7h às 19h). |
| Tipo | Bloqueio |
| Componente | Faixa de mensagem na tela |
| Texto exato | Horário indisponível — "Esse horário não está livre. Escolha um horário entre 7h e 19h." |
| Botões | Horários livres (por exemplo 08:00, 10:00, 11:00); horário ocupado aparece desativado (09:00 Ocupado) |
| Ao clicar | Horários ocupados aparecem desativados e só os livres podem ser tocados. |
| Exceção na tela | Dia sem vaga: "Não há horários livres neste dia. Tente outro dia." |

### RN12 — Pagamento pendente  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Pagamento e entrega · Atendente |
| Quando aparece | Encerrar a OS sem pagamento confirmado nem acordo autorizado. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Pagamento pendente — "Para encerrar a OS, confirme o pagamento ou peça a autorização da gerência." |
| Botões | [Pedir autorização] [Registrar pagamento] |
| Ao clicar | Registrar abre Pix, cartão ou boleto. Com autorização, o encerramento segue com o aviso "Encerramento autorizado por [nome do gerente]". |
| Exceção na tela | Autorização da gerência. |

### RN13 — Entre para continuar  `BLOQUEIO`

| Campo | Descrição |
|---|---|
| Tela | Operação e auditoria · Todos os usuários |
| Quando aparece | Alterar ou mover uma OS sem estar autenticado. |
| Tipo | Bloqueio |
| Componente | Janela de confirmação |
| Texto exato | Entre para continuar — "Para alterar a OS, entre com seu usuário e senha. Toda alteração fica registrada."<br><br>  Exemplo de log: 12/12 14:32 · Carla · desconto de 5% para 10% · OS 1042 — 13/12 00:01 · Sistema · cancelou orçamento · OS 1040 |
| Botões | [Entrar] |
| Ao clicar | Depois do login a ação segue e o log guarda quem, o quê e quando. |
| Exceção na tela | Rotina automática: aparece no log como "Sistema". |

## Mapa: tela × regra

| Regra | Tela | Tipo | Quem vê | Título da mensagem |
|---|---|---|---|---|
| RN01 | Diagnóstico | BLOQUEIO | Atendente e mecânico | "Falta o diagnóstico" |
| RN02 | Orçamentos | AVISO | Cliente (app) e recepção | "Responda até 24/11" |
| RN03 | Resumo | BLOQUEIO | Atendente | "Desconto acima de 10%" |
| RN04 | Valores | INFORMAÇÃO | Atendente e cliente | "Desconto de fidelidade" |
| RN05 | Estoque | AVISO | Almoxarife | "Peça sem saldo" |
| RN06 | Horas e comissões | BLOQUEIO | Mecânico e gerente | "Faltam horas registradas" |
| RN07 | Equipe | BLOQUEIO | Mecânico-chefe | "Mecânico sem certificação" |
| RN08 | Checklist | AVISO | Mecânico-chefe | "Vistoria bloqueada" |
| RN09 | Detalhes da OS | BLOQUEIO | Atendente e gerente | "Não dá para cancelar" |
| RN10 | Abertura da OS | BLOQUEIO | Atendente | "Corrija os campos destacados" |
| RN11 | Agenda (app) | BLOQUEIO | Cliente | "Horário indisponível" |
| RN12 | Pagamento e entrega | BLOQUEIO | Atendente | "Pagamento pendente" |
| RN13 | Operação e auditoria | BLOQUEIO | Todos os usuários | "Entre para continuar" |

## Como as mensagens foram escritas

- Dizem o que aconteceu, por quê e o que fazer em seguida, em frases curtas.
- Sem sigla desnecessária, sem culpar o usuário e sem termos técnicos.
- Texto escuro sobre fundo claro (contraste mínimo AA, 4,5 para 1). Ícone e texto acompanham a cor.
- No app do cliente e no tablet do pátio: letra e botões grandes.
