import type { Conta, ErroApi, Transacao } from "./types";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";

async function tratar<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let erro: ErroApi = {};
    try { erro = await response.json(); } catch {}
    throw new Error(erro.mensagem || erro.error || `Erro HTTP ${response.status}`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function criarConta(titular: string) {
  return tratar<Conta>(await fetch(`${API_URL}/contas`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({titular})
  }));
}
export async function buscarConta(id: number) {
  return tratar<Conta>(await fetch(`${API_URL}/contas/${id}`));
}
export async function listarContas() {
  return tratar<Conta[]>(await fetch(`${API_URL}/contas`));
}
export async function depositar(id: number, valor: number) {
  return tratar<void>(await fetch(`${API_URL}/contas/${id}/depositar`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({valor})
  }));
}
export async function sacar(id: number, valor: number) {
  return tratar<void>(await fetch(`${API_URL}/contas/${id}/sacar`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({valor})
  }));
}
export async function transferir(idOrigem: number, idDestino: number, valor: number) {
  return tratar<void>(await fetch(`${API_URL}/contas/${idOrigem}/transferir/${idDestino}`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({valor})
  }));
}
export async function listarTransacoes(id: number) {
  return tratar<Transacao[]>(await fetch(`${API_URL}/contas/${id}/transacoes`));
}
