# Catálogo de regras de negócio

Total: 13 regras (mínimo exigido pela atividade: 12). Cada regra traz enunciado, origem (frase F), exceção, o que o sistema faz quando a regra é violada e onde ela aparece (caso de uso, estado da OS, tela).

| Código | Enunciado (O problema) | Origem | Exceção | Violação (o que o sistema faz) | Onde aparece |
|---|---|---|---|---|---|
| RN01 | Toda OS inicia com diagnóstico e registro de defeitos. | F05 | Nenhuma | Bloqueia orçamento e pede diagnóstico. | Diagnosticar; Estado: Em diagnóstico; Tela: Diagnóstico. |
| RN02 | Orçamento sem resposta em 5 dias úteis cancela sozinho. | F10 | Já respondido | Cancela OS e avisa cliente e recepção. | Gerir orçamento; Estado: Cancelada; Tela: Orçamentos. |
| RN03 | Carla dá até 10% de desconto; acima, só gerente. | F11 | Desconto do gerente | Bloqueia e pede autorização do gerente. | Desconto; Estado: Em orçamento; Tela: Resumo. |
| RN04 | 5+ serviços concluídos dão 10% na mão de obra. | F12 | Peças sem desconto padrão | Aplica 10% só na mão de obra. | Calcular valor; Estado: Em orçamento; Tela: Valores. |
| RN05 | Ao aprovar um orçamento, o sistema deve reservar imediatamente as peças necessárias no estoque para evitar uso em outro veículo. | F14 | Sem saldo em estoque | Bloqueia reserva e alerta falta de peça. | Reservar peça; Estado: Aguardando peças; Tela: Estoque. |
| RN06 | A comissão de cada mecânico deve ser calculada por OS com base nas horas trabalhadas registradas nessa OS. | F17 | Sem horas registradas | Bloqueia fechamento e avisa pendência. | Comissões; Estado: Encerrada; Tela: Horas/Comissões. |
| RN07 | Serviços de injeção eletrônica só podem ser executados por mecânico que possua certificação técnica válida. | F18 | Nenhuma | Bloqueia atribuição e avisa restrição. | Atribuir mecânico; Estado: Em execução; Tela: Equipe. |
| RN08 | A vistoria final só pode iniciar após a conclusão simultânea da manutenção mecânica e da higienização do veículo. | F19 | Sem higienização na OS | Bloqueia vistoria e indica pendência. | Vistoria final; Estado: Em vistoria; Tela: Checklist. |
| RN09 | A OS só pode ser cancelada antes do início da execução; depois, não tem volta. | F22 | Encerramento administrativo por exceção crítica com registro de auditoria e autorização gerencial | Bloqueia o cancelamento e explica que a OS já está em execução. | Cancelar OS; Estado: Em execução; Tela: Detalhes da OS. |
| RN10 | CPF e placa devem ser válidos sempre que um cliente ou veículo for cadastrado. | F01, F02 | Nenhuma (no cadastro rápido a validação continua) | Bloqueia a gravação e destaca o campo inválido. | Abrir OS; Estado: Aberta; Tela: Abertura da OS. |
| RN11 | O agendamento só aceita horário livre dentro do expediente (7h às 19h). | F03, F33 | A definir pela equipe | Bloqueia a escolha de horário ocupado ou fora do expediente. | Agendar visita; Estado: antes da OS; Tela: Agenda (app). |
| RN12 | A OS só pode ser encerrada com pagamento confirmado ou acordo autorizado pela gerência. | F23, F24 | Autorização da gerência | Bloqueia o encerramento e pede pagamento ou autorização. | Encerrar OS; Estado: Encerrada; Tela: Pagamento e entrega. |
| RN13 | Toda alteração ou movimentação de OS exige usuário autenticado e fica registrada em log (quem, o quê e quando). | F11, F20 | Rotina automática aparece no log como "Sistema" | Bloqueia a ação e pede login. | Editar/Mover; Estado: Todos; Tela: Operação e auditoria. |

## Anexo — RN09 a RN13 como estão no slide (com defeito)

| Código | O Problema | Origem | Exceção | Violação | Onde aparece |
|---|---|---|---|---|---|
| RN09 | Toda OS inicia com diagnóstico e registro de defeitos. | F22 | Encerramento administrativo por exceção crítica com registro de auditoria e autorização gerencial. | Bloqueia orçamento e pede diagnóstico. | Cancelar OS; Estado: Em execução; Tela: Detalhes OS. |
| RN10 | Orçamento sem resposta em 5 dias úteis cancela sozinho. | F01, F02 | Já respondido | Cancela OS e avisa cliente e recepção. | Abrir OS; Estado: Aberta; Tela: Abertura OS. |
| RN11 | Carla dá até 10% de desconto; acima, só gerente. | F03, F33 | Desconto do gerente | Bloqueia e pede autorização do gerente. | Encerrar OS; Estado: Encerrada; Tela: Pagamento/Entrega. |
| RN12 | 5+ serviços concluídos dão 10% na mão de obra. | F23, F24 | Peças sem desconto padrão | Aplica 10% só na mão de obra. | Editar/Mover; Estado: Todos; Tela: Operação/Auditoria. |
| RN13 | Toda OS inicia com diagnóstico e registro de defeitos. | F11, F20 | Nenhuma | Bloqueia orçamento e pede diagnóstico. | Diagnosticar; Estado: Em diagnóstico; Tela: Diagnóstico. |
