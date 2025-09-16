import React, {useState, useEffect} from "react";

function Relogio(){
  // Criar um estado chamado 'hora'
  const [hora, setHora] = useState(new Date())

  // useEffect executado sem dependências isto é [] vazio
  useEffect(() => {
    // Inicia um intervalo que atualiza a hora a cada segundo, ou seja, inicia o relógio
    const idIntervalo = setInterval(() => {
      // Função a ser executada
    console.log("Atualizando o relógio...")
    setHora(new Date());
    }, 1000);

    // Return dentro do useEffect será executado quando o componente for desmontado
    // Evita-se que o setInteval rode desnecessariamente em segundo plano
    return() => {
      clearInterval(idIntervalo);
      console.log("Relógio parado. Intervalo limpo");
    }
  }, []); // Array de dependência vazio: o efeito roda apenas na montagem e desmontagem

  return(
    <div>
      <h2>Relógio Digital</h2>
      {/* Mostra a hora no formato local ex: 22:34:56*/}
      <p>A hora atual é: {hora.toLocaleTimeString()}</p>
    </div>
  );
}

export default Relogio;