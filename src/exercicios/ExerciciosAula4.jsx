import React from 'react';


export function Produto({ nome, preco }) {
  return (
    <div className="card-produto">
      <h4>{nome}</h4>
      <p>Preço: R$ {preco.toFixed(2)}</p>
    </div>
  );
}


export function BotaoAcao({ texto, aoClicar }) {
  return (
    <button className="botao-acao" onClick={aoClicar}>
      {texto}
    </button>
  );
}


export function ListaAlunos() {
  const alunos = [
    { id: 101, nome: 'Ana Silva' },
    { id: 102, nome: 'Bruno Costa' },
    { id: 103, nome: 'Carlos Souza' },
    { id: 104, nome: 'Diana Lima' },
    { id: 105, nome: 'Eduardo Reis' }
  ];

  return (
    <ul>
      {alunos.map((aluno) => (
        <li key={aluno.id}>{aluno.nome} (ID: {aluno.id})</li>
      ))}
    </ul>
  );
}


export function BadgeNota({ nota }) {
  const status = nota >= 6.0 ? 'Aprovado' : 'Reprovado';
 
  const classeStatus = nota >= 6.0 ? 'badge-aprovado' : 'badge-reprovado';

  return (
    <span className={`badge ${classeStatus}`}>
      {status} ({nota})
    </span>
  );
}


export function Card({ children }) {
  return (
    <div className="card-wrapper">
      {children}
    </div>
  );
}

export function AlunosAprovados() {
  const listaAlunos = [
    { id: 1, nome: 'Alice', nota: 8.5 },
    { id: 2, nome: 'Bob', nota: 4.5 },
    { id: 3, nome: 'Charlie', nota: 7.0 },
    { id: 4, nome: 'David', nota: 5.9 }
  ];

  const aprovados = listaAlunos.filter(aluno => aluno.nota >= 6);

  return (
    <ul>
      {aprovados.map(aluno => (
        <li key={aluno.id}>{aluno.nome} - Nota: {aluno.nota}</li>
      ))}
    </ul>
  );
}


export function BotaoCustomizado({ texto = 'Enviar Padrão', cor }) {

  const estiloCustomizado = cor ? { backgroundColor: cor, color: 'white' } : {};
  
  return (
    <button className="botao-acao" style={estiloCustomizado} onClick={() => alert(`Clicou em: ${texto}`)}>
      {texto}
    </button>
  );
}

export function ListaProdutosOrdenados() {
  const produtos = [
    { id: 1, nome: 'Mouse Wireless', preco: 89.90 },
    { id: 2, nome: 'Monitor 24"', preco: 899.00 },
    { id: 3, nome: 'Cabo HDMI', preco: 29.90 }
  ];

  const produtosOrdenados = [...produtos].sort((a, b) => a.preco - b.preco);

  return (
    <ul>
      {produtosOrdenados.map(prod => (
        <li key={prod.id}>{prod.nome} - R$ {prod.preco.toFixed(2)}</li>
      ))}
    </ul>
  );
}

export function ListaDeDesejos({ itens = [] }) {
  if (itens.length === 0) {
    return <p className="texto-vazio">Sua lista de desejos está vazia.</p>;
  }

  return (
    <ul>
      {itens.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}