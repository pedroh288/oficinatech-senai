# Tabela de decisão de descontos (v02)

**Condições**
- **C1** — O cliente é fiel (5 ou mais serviços concluídos)? (F12, RN04)
- **C2** — O desconto pedido pelo atendente é maior que 10%? (F11, RN03)
- **C3** — O gerente autorizou o pedido? (F11)

**Decisões da equipe (fecham a LAC01)**

| Regra | C1 Fiel? | C2 Pedido > 10%? | C3 Gerente autorizou? | O que o sistema faz                                                                               |
| ----- | -------- | ---------------- | --------------------- | ------------------------------------------------------------------------------------------------- |
| R1    | Não      | Não              | Não                   | Aplica o pedido do atendente (até 10%). Sem pedido, nenhum desconto.                              |
| R2    | Não      | Não              | Sim                   | Aplica o pedido (até 10%). A autorização não era necessária e é ignorada.                         |
| R3    | Não      | Sim              | Não                   | **Bloqueia** o desconto acima de 10% e pede autorização do gerente (RN03). Fica em espera.        |
| R4    | Não      | Sim              | Sim                   | Aplica o pedido, limitado ao teto de 20%. Se pedir mais que 20%, aplica 20% e avisa.              |
| R5    | Sim      | Não              | Não                   | Aplica o **maior** entre fidelidade (10% da mão de obra) e o pedido (até 10% do total). Não soma. |
| R6    | Sim      | Não              | Sim                   | Igual à R5. A autorização era desnecessária.                                                      |
| R7    | Sim      | Sim              | Não                   | Mantém a fidelidade (já garantida) e **bloqueia** o pedido acima de 10% até o gerente autorizar.  |
| R8    | Sim      | Sim              | Sim                   | Aplica o **maior** entre fidelidade e o pedido autorizado, limitado ao teto de 20%.               |
