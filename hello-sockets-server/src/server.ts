import { WebSocketServer, WebSocket } from 'ws';
import http from 'http';

// Server HTTP básico para upgrade
type RequestListener = (req: http.IncomingMessage, res: http.ServerResponse) => void;
const httpServer: http.Server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('WebSocket server is running');
});

const wss: WebSocketServer = new WebSocketServer({ server: httpServer });

wss.on('connection', (ws: WebSocket) => {
  console.log('Novo cliente conectado');

  // Recebe mensagens do cliente
  ws.on('message', (data) => {
    const calculation = data.toString();
    const linhas = calculation.split('\n');
    const dados: Record<string, any> = {}
    linhas.forEach(linha => {
      const [chave, valor] = linha.split(': ');
      if (chave && valor) {
        dados[chave.trim()] = valor.trim();
      }
    });
    
    const num1 = parseFloat(dados['NUMBER1'] || '0');
    const operation = dados['OPERATION'] || '';
    const num2 = parseFloat(dados['NUMBER2'] || '0');
    
    let response: number;
    switch (operation) {
      case 'ADD':
        response = num1 + num2;
        break;
      case 'SUB':
        response = num1 - num2;
        break;
      case 'MULT':
        response = num1 * num2;
        break;
      case 'DIV':
        response = num2 !== 0 ? num1 / num2 : 0;
        break;
      default:
        response = 0;
    }
    
    // Envia resposta
    const reply: string = `Resultado: ${response}`;
    ws.send(reply);
  });

  ws.on('close', () => console.log('Cliente desconectado'));
});

const PORT: number = 7001;
httpServer.listen(PORT, () => console.log(`Servidor WebSocket ouvindo na porta ${PORT}`));