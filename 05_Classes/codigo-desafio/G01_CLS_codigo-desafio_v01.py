"""Desafio extra da etapa 5: esqueleto de classes do OficinaTech (Python 3.9+).

Mostra: classe abstrata (Usuario), 5 herdeiros, interface (IPagamento) com 3 realizacoes,
interface (INotificador) com 3 realizacoes, enumeracao (StatusOS) e polimorfismo.
Os nomes de classes, atributos e metodos seguem o diagrama G01_CLS_diagrama-classes_V01.
Para rodar: python G01_CLS_codigo-desafio_v01.py
"""
from abc import ABC, abstractmethod
from enum import Enum


# ---------- Enumeracao ----------
class StatusOS(Enum):
    ABERTA = 1
    EM_DIAGNOSTICO = 2
    AGUARDANDO_APROVACAO = 3
    APROVADA = 4
    AGUARDANDO_PECAS = 5
    EM_EXECUCAO = 6
    EM_VISTORIA = 7
    CONCLUIDA = 8
    ENTREGUE = 9
    CANCELADA = 10


# ---------- Abstracao e heranca: Usuario ----------
class Usuario(ABC):
    def __init__(self, id, nome, cpf, senha):
        self._id = id
        self._nome = nome
        self._cpf = cpf
        self.__senha_hash = None          # privado (encapsulamento)
        self.setSenha(senha)

    def setSenha(self, senha):
        self.__senha_hash = hash(senha)   # exemplo didatico; no sistema real usar bcrypt/argon2 (F32)

    def autenticar(self, senha):
        return self.__senha_hash == hash(senha)

    def getNome(self):
        return self._nome

    @abstractmethod
    def getPerfil(self):
        ...


class Cliente(Usuario):
    def __init__(self, id, nome, cpf, senha, canalPreferido="WhatsApp", totalServicos=0):
        super().__init__(id, nome, cpf, senha)
        self.canalPreferido = canalPreferido
        self.totalServicos = totalServicos

    def ehFiel(self):                     # RN04: 5 ou mais servicos
        return self.totalServicos >= 5

    def getPerfil(self):
        return "Cliente"


class Atendente(Usuario):
    limiteDesconto = 10.0                 # RN03

    def podeConceder(self, pct):
        return pct <= self.limiteDesconto

    def getPerfil(self):
        return "Atendente"


class Mecanico(Usuario):
    def __init__(self, id, nome, cpf, senha, certificadoInjecao=False):
        super().__init__(id, nome, cpf, senha)
        self.certificadoInjecao = certificadoInjecao

    def possuiCertificacao(self):         # RN07
        return self.certificadoInjecao

    def getPerfil(self):
        return "Mecânico"


class Almoxarife(Usuario):
    def getPerfil(self):
        return "Almoxarife"


class Gerente(Usuario):
    tetoDesconto = 20.0                   # LAC01

    def getPerfil(self):
        return "Gerente"


# ---------- Interface 1: IPagamento (3 realizacoes) ----------
class IPagamento(ABC):
    @abstractmethod
    def processar(self, valor): ...
    @abstractmethod
    def confirmar(self): ...
    @abstractmethod
    def getMeio(self): ...


class PagamentoPix(IPagamento):
    def __init__(self, chavePix="chave@oficina"):
        self.chavePix = chavePix

    def processar(self, valor):
        print(f"  Pix de R$ {valor:.2f} enviado ao gateway (chave {self.chavePix})")
        return True

    def confirmar(self):
        return True

    def getMeio(self):
        return "Pix"


class PagamentoCartao(IPagamento):
    def __init__(self, parcelas=1):
        self.parcelas = parcelas

    def processar(self, valor):
        print(f"  Cartão: R$ {valor:.2f} em {self.parcelas}x enviado ao gateway")
        return True

    def confirmar(self):
        return True

    def getMeio(self):
        return "Cartão"


class PagamentoBoleto(IPagamento):
    def __init__(self, vencimento="3 dias"):
        self.vencimento = vencimento

    def processar(self, valor):
        print(f"  Boleto de R$ {valor:.2f} gerado (vence em {self.vencimento})")
        return True

    def confirmar(self):
        return False                      # boleto só confirma depois da compensacao

    def getMeio(self):
        return "Boleto"


# ---------- Interface 2: INotificador (3 realizacoes) ----------
class INotificador(ABC):
    @abstractmethod
    def enviar(self, c, msg): ...
    @abstractmethod
    def getCanal(self): ...


class NotificacaoSMS(INotificador):
    def enviar(self, c, msg):
        print(f"  [SMS] para {c.getNome()}: {msg}")
        return True

    def getCanal(self):
        return "SMS"


class NotificacaoEmail(INotificador):
    def enviar(self, c, msg):
        print(f"  [E-mail] para {c.getNome()}: {msg}")
        return True

    def getCanal(self):
        return "E-mail"


class NotificacaoWhatsApp(INotificador):
    def enviar(self, c, msg):
        print(f"  [WhatsApp] para {c.getNome()}: {msg}")
        return True

    def getCanal(self):
        return "WhatsApp"


# ---------- Ordem de servico ----------
class OrdemServico:
    def __init__(self, numero, cliente, notificador):
        self.numero = numero
        self.cliente = cliente
        self._notificador = notificador   # INotificador (dependencia por interface)
        self._status = StatusOS.ABERTA
        self.valorTotal = 0.0

    def getStatus(self):
        return self._status

    def podeCancelar(self):               # RN09
        return self._status in (StatusOS.ABERTA, StatusOS.EM_DIAGNOSTICO,
                                StatusOS.AGUARDANDO_APROVACAO, StatusOS.APROVADA,
                                StatusOS.AGUARDANDO_PECAS)

    def mudarStatus(self, novo):
        self._status = novo
        self._notificador.enviar(self.cliente, f"Sua OS {self.numero} mudou para {novo.name}")

    def calcularTotal(self):
        return self.valorTotal


if __name__ == "__main__":
    print("== Polimorfismo 1: IPagamento ==")
    os_ = OrdemServico(1042, Cliente(1, "Dona Lúcia", "000.000.000-00", "x", totalServicos=5), NotificacaoWhatsApp())
    os_.valorTotal = 1020.0
    for pagamento in (PagamentoPix(), PagamentoCartao(parcelas=3), PagamentoBoleto()):   # variavel da interface
        ok = pagamento.processar(os_.calcularTotal())
        print(f"  -> {pagamento.getMeio()}: processado={ok}, confirmado={pagamento.confirmar()}")

    print("== Polimorfismo 2: INotificador ==")
    cliente = Cliente(2, "Mariana", "111.111.111-11", "y")
    for canal in (NotificacaoSMS(), NotificacaoEmail(), NotificacaoWhatsApp()):
        canal.enviar(cliente, "Seu carro está pronto")

    print("== Polimorfismo 3: Usuario.getPerfil() ==")
    for u in (Cliente(3, "A", "1", "s"), Atendente(4, "Carla", "2", "s"), Mecanico(5, "Jorge", "3", "s", True),
              Almoxarife(6, "Neide", "4", "s"), Gerente(7, "Marcos", "5", "s")):
        print(f"  {u.getNome()}: {u.getPerfil()}")

    print("== OS notifica a cada mudanca de status ==")
    os_.mudarStatus(StatusOS.EM_DIAGNOSTICO)
    print("  pode cancelar em diagnóstico?", os_.podeCancelar())
    os_.mudarStatus(StatusOS.EM_EXECUCAO)
    print("  pode cancelar em execução?", os_.podeCancelar())
