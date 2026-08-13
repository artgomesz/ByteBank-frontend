import { FormEvent, useEffect, useState } from "react";
import { Landmark, Plus, Search, ArrowDownCircle, ArrowUpCircle, Send, RefreshCw } from "lucide-react";
import * as api from "./api";
import type { Conta, Transacao } from "./types";

type Modal = "criar" | "depositar" | "sacar" | "transferir" | null;
const moeda = (v:number) => new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v);
const dataHora = (v:string) => new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short"}).format(new Date(v));

export default function App() {
  const [contaId,setContaId] = useState("1");
  const [conta,setConta] = useState<Conta|null>(null);
  const [contas,setContas] = useState<Conta[]>([]);
  const [transacoes,setTransacoes] = useState<Transacao[]>([]);
  const [modal,setModal] = useState<Modal>(null);
  const [erro,setErro] = useState("");
  const [sucesso,setSucesso] = useState("");
  const [loading,setLoading] = useState(false);

  async function carregarContas(){
    try { setContas(await api.listarContas()); }
    catch(e){ setErro(e instanceof Error ? e.message : "Erro ao listar contas"); }
  }

  async function carregarConta(id?:number){
    const alvo = id ?? Number(contaId);
    if(!alvo || alvo <= 0){ setErro("Informe um ID válido."); return; }
    setLoading(true); setErro(""); setSucesso("");
    try{
      const [c,t] = await Promise.all([api.buscarConta(alvo), api.listarTransacoes(alvo)]);
      setConta(c); setTransacoes(t); setContaId(String(alvo));
    }catch(e){
      setConta(null); setTransacoes([]);
      setErro(e instanceof Error ? e.message : "Erro ao carregar conta");
    }finally{ setLoading(false); }
  }

  useEffect(()=>{ carregarContas(); },[]);

  return <div className="app">
    <header>
      <div className="brand"><div className="logo"><Landmark size={22}/></div><div><b>ByteBank</b><span>Banco digital</span></div></div>
      {conta && <div className="hello">Olá, <strong>{conta.titular}</strong></div>}
    </header>

    <main>
      <section className="panel loader">
        <div>
          <label>Conta atual</label>
          <div className="row">
            <input value={contaId} onChange={e=>setContaId(e.target.value)} />
            <button className="primary" onClick={()=>carregarConta()} disabled={loading}><Search size={17}/>{loading?"Carregando...":"Carregar conta"}</button>
          </div>
        </div>
        <button className="ghost" onClick={()=>setModal("criar")}><Plus size={17}/>Criar nova conta</button>
      </section>

      {erro && <div className="alert error">{erro}</div>}
      {sucesso && <div className="alert success">{sucesso}</div>}

      {conta ? <>
        <section className="grid">
          <div className="balance">
            <span>Saldo disponível</span>
            <h1>{moeda(conta.saldo)}</h1>
            <p>Conta #{conta.id} • {conta.titular}</p>
            <div className="actions">
              <button onClick={()=>setModal("depositar")}><ArrowDownCircle size={18}/>Depositar</button>
              <button onClick={()=>setModal("sacar")}><ArrowUpCircle size={18}/>Sacar</button>
              <button onClick={()=>setModal("transferir")}><Send size={18}/>Transferir</button>
            </div>
          </div>
          <div className="panel details">
            <h3>Detalhes da conta</h3>
            <div><span>ID</span><b>{conta.id}</b></div>
            <div><span>Titular</span><b>{conta.titular}</b></div>
            <div><span>Criada em</span><b>{dataHora(conta.criadoEm)}</b></div>
            <div><span>Atualizada em</span><b>{dataHora(conta.atualizadoEm)}</b></div>
          </div>
        </section>

        <section className="panel">
          <div className="title"><h3>Movimentações</h3><button className="icon" onClick={()=>carregarConta(conta.id)}><RefreshCw size={18}/></button></div>
          {transacoes.length===0 ? <div className="empty">Nenhuma movimentação encontrada.</div> :
            transacoes.slice().sort((a,b)=>new Date(b.data).getTime()-new Date(a.data).getTime()).map(t=>
              <div className="tx" key={t.id}>
                <div><b>{t.transacao==="DEPOSITO"?"Depósito":t.transacao==="SAQUE"?"Saque":"Transferência"}</b><span>{dataHora(t.data)}</span></div>
                <strong className={t.transacao==="DEPOSITO"?"positive":"negative"}>{t.transacao==="DEPOSITO"?"+":"-"} {moeda(t.valor)}</strong>
              </div>
            )
          }
        </section>
      </> : <section className="panel empty big">Informe uma conta para visualizar seu dashboard.</section>}

      <section className="panel">
        <div className="title"><h3>Todas as contas</h3><button className="icon" onClick={carregarContas}><RefreshCw size={18}/></button></div>
        {contas.length===0 ? <div className="empty">Nenhuma conta cadastrada ainda.</div> :
          <div className="accounts">{contas.map(c=>
            <button key={c.id} onClick={()=>carregarConta(c.id)}>
              <span>Conta #{c.id}</span><b>{c.titular}</b><strong>{moeda(c.saldo)}</strong>
            </button>
          )}</div>
        }
      </section>
    </main>

    {modal && <ModalOperacao tipo={modal} conta={conta} fechar={()=>setModal(null)}
      concluido={async(m,nova)=>{
        setModal(null); setErro(""); setSucesso(m);
        await carregarContas();
        if(nova) await carregarConta(nova.id); else if(conta) await carregarConta(conta.id);
      }}
      falhou={m=>{setErro(m);setSucesso("");}}
    />}
  </div>
}

function ModalOperacao({tipo,conta,fechar,concluido,falhou}:{
  tipo:Exclude<Modal,null>, conta:Conta|null, fechar:()=>void,
  concluido:(m:string,c?:Conta)=>void, falhou:(m:string)=>void
}){
  const [titular,setTitular]=useState("");
  const [valor,setValor]=useState("");
  const [destino,setDestino]=useState("");
  const [loading,setLoading]=useState(false);

  async function submit(e:FormEvent){
    e.preventDefault(); setLoading(true);
    try{
      if(tipo==="criar"){
        if(!titular.trim()) throw new Error("Informe o titular.");
        const nova=await api.criarConta(titular.trim());
        concluido("Conta criada com sucesso.",nova); return;
      }
      if(!conta) throw new Error("Carregue uma conta primeiro.");
      const v=Number(valor);
      if(!v || v<=0) throw new Error("Informe um valor maior que zero.");
      if(tipo==="depositar"){ await api.depositar(conta.id,v); concluido("Depósito realizado com sucesso."); }
      else if(tipo==="sacar"){ await api.sacar(conta.id,v); concluido("Saque realizado com sucesso."); }
      else {
        const d=Number(destino);
        if(!d || d<=0) throw new Error("Informe uma conta destino válida.");
        if(d===conta.id) throw new Error("Não é possível transferir para a própria conta.");
        await api.transferir(conta.id,d,v); concluido("Transferência realizada com sucesso.");
      }
    }catch(e){ falhou(e instanceof Error?e.message:"Erro na operação"); }
    finally{ setLoading(false); }
  }

  const titulo={criar:"Criar nova conta",depositar:"Depositar",sacar:"Sacar",transferir:"Transferir"}[tipo];
  return <div className="backdrop" onMouseDown={fechar}><div className="modal" onMouseDown={e=>e.stopPropagation()}>
    <div className="modal-head"><h2>{titulo}</h2><button onClick={fechar}>×</button></div>
    <form onSubmit={submit}>
      {tipo==="criar" ? <label>Titular<input value={titular} onChange={e=>setTitular(e.target.value)} autoFocus/></label> :
      <>
        {tipo==="transferir" && <label>Conta destino<input value={destino} onChange={e=>setDestino(e.target.value)} /></label>}
        <label>Valor<input value={valor} onChange={e=>setValor(e.target.value)} inputMode="decimal" autoFocus/></label>
      </>}
      <div className="modal-actions"><button type="button" className="ghost" onClick={fechar}>Cancelar</button><button className="primary" disabled={loading}>{loading?"Processando...":"Confirmar"}</button></div>
    </form>
  </div></div>
}
