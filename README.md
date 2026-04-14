# Calculadora de Rede com Mini-Protocolo 🧮🌐

Este projeto consiste em uma aplicação **Cliente-Servidor** que implementa um serviço de calculadora distribuída. A comunicação é realizada em tempo real através de **WebSockets**, utilizando um mini-protocolo textual baseado em linhas para a troca de dados.

## 🚀 Tecnologias Utilizadas

* **Linguagem:** TypeScript
* **Ambiente de Execução:** Node.js (Servidor)
* **Comunicação:** WebSockets (WS API)
* **Frontend:** HTML5 / JavaScript (Cliente)

## 📋 O Protocolo de Comunicação

A principal característica deste projeto é o uso de um protocolo customizado estruturado em pares de `CHAVE: VALOR`.

### 1. Requisição (Cliente -> Servidor)
Cada mensagem de cálculo enviada pelo cliente deve seguir este formato:
```text
OPERATION: [ADD | SUB | MULT | DIV]
OPERAND1: [valor numérico]
OPERAND2: [valor numérico]
```

### 2. Resposta (Servidor -> Cliente)
O servidor processa a requisição e responde com três linhas informativas:
```text
RESULT: [valor calculado]
STATUS: [OK | ERROR]
MESSAGE: [descrição do resultado ou erro]
```

## 🛠️ Funcionalidades

- [x] **Conexão Persistente:** Estabelecimento de conexão via WebSocket ao carregar a página.
- [x] **Operações Matemáticas:** Suporte para Adição, Subtração, Multiplicação e Divisão.
- [x] **Validação de Erros:** Tratamento de divisão por zero e formatos de mensagem inválidos.
- [x] **Encerramento Elegante:** Envio de mensagem vazia para sinalizar o fechamento da conexão.

## 📂 Estrutura do Projeto

```text
├── src/
│   ├── server.ts         # Lógica do servidor Node.js e processamento do protocolo
│   ├── client.ts         # Gerenciamento da conexão WebSocket no navegador
│   └── getCalculationData.ts # Utilitário para captura e formatação dos dados do formulário
├── index.html            # Interface do usuário
└── package.json          # Dependências e scripts do projeto
```

## 🚦 Como Executar

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o cliente e  servidor:**
   ```bash
   npm run start
   ```

3. **Inicie o cliente:**
   Abra o arquivo `index.html` em seu navegador (recomendado usar uma extensão como *Live Server* ou um bundler como *Vite*).

## 🧪 Exemplos de Teste

### Operação Válida
**Input:**
```text
OPERATION: ADD
OPERAND1: 10.5
OPERAND2: 5.5
```
**Output esperado:**
```text
RESULT: 16
STATUS: OK
MESSAGE: Operação concluída com sucesso
```

### Erro de Divisão
**Input:**
```text
OPERATION: DIV
OPERAND1: 10
OPERAND2: 0
```
**Output esperado:**
```text
RESULT: 0
STATUS: ERROR
MESSAGE: Erro: Divisão por zero não permitida
```

---
*Este projeto foi desenvolvido para fins acadêmicos com o objetivo de estudar a implementação de protocolos sobre WebSockets.*
