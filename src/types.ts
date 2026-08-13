export interface Conta {
  id: number;
  titular: string;
  saldo: number;
  criadoEm: string;
  atualizadoEm: string;
}
export interface Transacao {
  id: number;
  valor: number;
  data: string;
  transacao: "DEPOSITO" | "SAQUE" | "TRANSFERENCIA";
}
export interface ErroApi {
  mensagem?: string;
  status?: number;
  error?: string;
}
