const socket: WebSocket = new WebSocket('ws://localhost:7001');
const resultado = document.getElementById("resultado")! as HTMLElement;
import { formularioCalculadora, getCalculationData } from "./getCalculatationData";

socket.onopen = () => {
  resultado.innerText += 'Conectado ao servidor.\n';
};

socket.onmessage = (event) => {
  resultado.innerText += `${event.data}\n`;
};

socket.onclose = () => {
  resultado.innerText += 'Desconectado do servidor.\n';
};

socket.onerror = (error) => {
  resultado.innerText += 'Erro no WebSocket.\n';
  console.error('WebSocket error:', error);
};

if (formularioCalculadora) {
  formularioCalculadora.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = getCalculationData();
    if (data && socket.readyState === WebSocket.OPEN) {
      socket.send(data);
    }
  });
}
