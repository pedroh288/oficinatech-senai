# Orientação a objetos no diagrama de classes

Etapa 5 · Entregável 5.5. Onde aparecem os quatro pilares, com recorte do diagrama `G01_CLS_diagrama-classes_V01` (bloco **Usuario e subclasses** e bloco **IPagamento e realizações**).

## Encapsulamento

`Usuario` guarda `- senhaHash: String` como **privado**. Ninguém lê nem escreve a senha direto: o acesso é pelos métodos públicos `+ setSenha(senha)` (que grava já criptografada, F32) e `+ autenticar(senha)`. O mesmo vale para `Peca.quantidadeEstoque` (privado): só muda por `baixar(qtd)`, que impede saldo negativo, e se consulta por `temSaldo(qtd)` e `abaixoDoMinimo()`.

## Herança

`Cliente`, `Atendente`, `Mecanico`, `Almoxarife` e `Gerente` herdam de `Usuario` os atributos `# id`, `# nome`, `# cpf`, `# telefone`, `# email` (protegidos, visíveis às subclasses) e os métodos `autenticar`, `setSenha` e `getNome`. Cada subclasse só escreve o que é dela (por exemplo, `Mecanico.certificadoInjecao`).

## Abstração

- `Usuario` é **classe abstrata**: não se cria um "usuário genérico". Ela declara `getPerfil()` sem corpo.
- `IPagamento` e `INotificador` são **interfaces**: dizem *o que* fazer (`processar`, `enviar`), sem dizer *como*.

## Polimorfismo

Uma variável da **interface** recebe objetos de classes diferentes e a mesma chamada faz coisas diferentes:

```java
// Pagar OS (RF17): a OS não sabe se é Pix, cartão ou boleto
IPagamento pagamento = new PagamentoPix();        // ou PagamentoCartao, ou PagamentoBoleto
boolean ok = pagamento.processar(os.calcularTotal());
if (ok && pagamento.confirmar()) {
    System.out.println("Pago por " + pagamento.getMeio());   // "Pix", "Cartão" ou "Boleto"
}
```

```java
// Notificar o cliente (RF20): o canal vem da escolha do cliente
List<INotificador> canais = List.of(new NotificacaoSMS(), new NotificacaoEmail(), new NotificacaoWhatsApp());
for (INotificador canal : canais) {
    canal.enviar(cliente, "Sua OS 1042 mudou para Em vistoria");   // cada classe envia do seu jeito
}
```

```java
// Polimorfismo por herança: cada papel responde o seu perfil
Usuario u = new Mecanico();
String perfil = u.getPerfil();     // "Mecânico"; com new Gerente() seria "Gerente"
```
