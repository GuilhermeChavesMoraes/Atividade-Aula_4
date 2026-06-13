import React from 'react';
import './App.css'; 


import { 
  Produto, 
  BotaoAcao, 
  ListaAlunos, 
  BadgeNota, 
  Card, 
  AlunosAprovados, 
  BotaoCustomizado, 
  ListaProdutosOrdenados, 
  ListaDeDesejos 
} from './exercicios/ExerciciosAula4';

function App() {
  return (
    <div className="container-aula">
      <h1 className="titulo-principal">Aula 4: Props, Listas e Condicionais</h1>
      
      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 1: Props Básicas</h3>
        <Produto nome="Teclado Mecânico" preco={249.90} />
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 2: Eventos via Props</h3>
        <BotaoAcao texto="Disparar Alerta" aoClicar={() => alert('Evento executado via Prop!')} />
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 3 e 4: Listas e Keys</h3>
        <ListaAlunos />
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 5: Condicional Ternário</h3>
        <p>Ricardo: <BadgeNota nota={8.2} /></p>
        <p>Júlia: <BadgeNota nota={4.5} /></p>
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 6: Composição com Children</h3>
        <Card>
          <h4>Dentro do Card Container</h4>
          <p>Este bloco de texto inteiro foi encapsulado pela tag Card.</p>
        </Card>
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 7: Filtrar Alunos Aprovados (Nota &gt;= 6)</h3>
        <AlunosAprovados />
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 8: Props Padrão (ES6)</h3>
        <BotaoCustomizado /> {/* Padrão */}
        <BotaoCustomizado texto="Botão Customizado Roxo" cor="#8e44ad" /> {/* Customizado */}
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 9: Ordenar Lista por Preço</h3>
        <ListaProdutosOrdenados />
      </section>

      <section className="secao-exercicio">
        <h3 className="titulo-exercicio">Ex 10: Mensagem de 'Vazio'</h3>
        <h5>Com itens na lista:</h5>
        <MakeDesejosList itens={['PlayStation 5', 'Monitor Ultrawide']} />
        
        <h5>Sem itens na lista:</h5>
        <ListaDeDesejos itens={[]} />
      </section>
    </div>
  );
}

const MakeDesejosList = ListaDeDesejos;

export default App;