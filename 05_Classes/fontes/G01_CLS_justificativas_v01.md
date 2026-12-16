# Justificativas do diagrama de classes

Teste da exclusão: **"se o todo for apagado, as partes continuam existindo?"**
Não continuam → composição.
Continuam → agregação.
Teste da generalização: **"é um tipo de?"**

## 1. Composições (parte some com o todo)

| Todo ◆— Parte              | Multiplicidade | Se o todo for apagado...                                                                                                                 | Decisão    |
| -------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| OrdemServico ◆— FotoOS     | 1 para 0..*    | As fotos só existem para provar o estado do carro **naquela** OS (F06). Sem a OS, a foto perde o sentido e não é reaproveitada em outra. | Composição |
| OrdemServico ◆— Defeito    | 1 para 0..*    | O defeito é o resultado do diagnóstico **daquela** OS (RN01). Fora da OS, não há a que ele se refira.                                    | Composição |
| Orcamento ◆— ItemOrcamento | 1 para 1..*    | Cada item é uma linha **daquele** orçamento. Apagado o orçamento, as linhas não valem nada sozinhas. Um orçamento tem pelo menos 1 item. | Composição |

## 2. Agregação (parte sobrevive ao todo)

| Todo ◇— Parte | Multiplicidade | Se o todo for apagado... | Decisão |
|---|---|---|---|
| Cliente ◇— Veiculo | 1 para 0..* | Se o cadastro do cliente for apagado (por exemplo, por pedido de exclusão de dados, F36), o **carro continua existindo**, com seu histórico de OS, e pode passar para outro dono. | Agregação |

## 3. Generalização (é um tipo de)

| Superclasse | Subclasse | Teste "é um tipo de" | Por que herdar |
|---|---|---|---|
| Usuario (abstrata) | Cliente | Cliente é um tipo de usuário do sistema? **Sim.** Entra pelo aplicativo. | Reaproveita id, nome, CPF, telefone, e-mail, senha criptografada (F32) e `autenticar`. |
| Usuario | Atendente | Atendente é um tipo de usuário? **Sim.** | Mesma base; acrescenta o limite de 10% de desconto (F11). |
| Usuario | Mecanico | Mecânico é um tipo de usuário? **Sim.** | Mesma base; acrescenta certificação e comissão (F17, F18). |
| Usuario | Almoxarife | Almoxarife é um tipo de usuário? **Sim.** | Mesma base; acrescenta as operações de estoque (F13, F15). |
| Usuario | Gerente | Gerente é um tipo de usuário? **Sim.** | Mesma base; acrescenta o teto de 20% e a aprovação de compras. |

`Usuario` é **abstrata** porque ninguém usa o sistema como "usuário genérico": toda pessoa é de um papel. O método `getPerfil()` é abstrato e cada subclasse responde o seu.

## 4. Classe de associação

| Classe | Entre | Qual dado depende do par | Por que não é atributo de uma só classe |
|---|---|---|---|
| **Execucao** | Mecanico e OrdemServico (muitos para muitos) | `horasTrabalhadas`, `dataRegistro` e `comissao` | Um mecânico trabalha em várias OS e uma OS tem vários mecânicos. As horas são "do Jorge **naquela** OS": não pertencem só ao mecânico nem só à OS. A comissão é calculada **por OS** (F17, RN06). |

## 5. Interfaces e realizações

| Interface | Realizada por | Por que interface e não herança |
|---|---|---|
| IPagamento | PagamentoPix, PagamentoCartao, PagamentoBoleto | As três formas pagam de jeitos diferentes (chave Pix, parcelas, código de barras), mas a OS só precisa de `processar`, `confirmar` e `getMeio`. Nova forma de pagamento = nova classe, sem mexer na OS (F24). O gateway de pagamentos é **ator**, não classe. |
| INotificador | NotificacaoSMS, NotificacaoEmail, NotificacaoWhatsApp | A OS avisa o cliente a cada mudança de status (F28) sem saber por qual canal. O cliente escolhe o canal (F08). O serviço de mensagens é **ator**, não classe. |

## 6. Dependências (uso passageiro, sem guardar referência)

| Origem ⇢ Destino | Por que é dependência e não associação |
|---|---|
| OrdemServico ⇢ INotificador | A OS só usa o notificador dentro de `mudarStatus`, para avisar. Não guarda o notificador como parte dela. |
| TelaAberturaOS ⇢ OSController | A tela chama o controller; não o possui. |
| OSController ⇢ ClienteVeiculoDAO | O controller chama o DAO para validar CPF e placa. |
| OSController ⇢ OSDAO | O controller chama o DAO para gravar a OS. |

## 7. Associações simples que poderiam ser confundidas com todo-parte

| Associação | Por que não é composição nem agregação |
|---|---|
| OrdemServico — Orcamento (1 para 0..1) | O orçamento tem vida própria: é enviado, aprovado, reprovado ou expira (RN02), e isso muda o status da OS. Não é "parte" da OS. |
| OrdemServico — IPagamento (1 para 0..*) | O pagamento é um evento financeiro, confirmado pelo gateway; fica registrado mesmo que a OS seja consultada depois. |
| OrdemServico — ReservaPeca — Peca | A reserva liga uma OS a uma peça do estoque. A peça existe sem a OS (é do estoque). |
| PedidoCompra — Peca / Fornecedor | O pedido liga uma peça a um fornecedor. Os dois existem sem o pedido. |
| Peca — Fornecedor (muitos para muitos) | Uma peça pode ser comprada de vários fornecedores e um fornecedor vende várias peças. |
| OrdemServico — Avaliacao (1 para 0..1) | A avaliação é opcional (F27): a OS existe com ou sem ela. |
| OrdemServico → StatusOS | Associação direcionada: a OS conhece seu status; o status não conhece a OS. |
