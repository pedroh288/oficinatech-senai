# Tabela de decisão de descontos

Condições:

- **C1** — Cliente fiel (5 ou mais OS)?
- **C2** — Pedido de desconto acima de 10%?
- **C3** — Gerente autorizou?

Regras de origem: F11 (Carla até 10%, acima só o gerente) e F12 (10% de fidelidade na mão de obra após 5 serviços).

**Decisão adotada sobre acúmulo e teto (LAC01):** os descontos não se somam automaticamente; prevalece o maior desconto válido, com teto de 20% autorizado pelo gerente.

| Regra | C2: Pedido > 10%? | C1: Cliente fiel (≥ 5 OS)? | C3: Gerente autorizou? | Ação / Resultado esperado no sistema |
|---|---|---|---|---|
| R1 | Não | Não | Não | Não |
| R2 | Não | Não | Não | Não |
| R3 | Não | Não | Não | Não |
| R4 | Não | Não | Sim | Sim |
| R5 | Sim | Não | Não | Não |
| R6 | Sim | Não | Não | Sim |
| R7 | Sim | Sim | Sim | Não |
| R8 | Sim | Sim | Sim | Sim |

