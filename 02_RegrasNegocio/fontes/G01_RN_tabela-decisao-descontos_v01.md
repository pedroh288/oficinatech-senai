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

> **Revisar:** a tabela está transcrita como no slide, mas tem problemas lógicos.
> - R1, R2 e R3 são idênticas (Não, Não, Não → Não).
> - R5 e R6 têm as mesmas condições e resultados diferentes; R7 e R8 também.
> - Com 3 condições de Sim/Não existem 8 combinações; a tabela cobre só 4 combinações diferentes (faltam, por exemplo, C1 = Sim com C2 = Não, e C2 = Sim com C3 = Sim e C1 = Não).
> - A última coluna não diz o que "Sim/Não" significa (por exemplo: "o desconto é aplicado?"). A atividade pede todas as combinações possíveis.
