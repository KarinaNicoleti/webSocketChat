const WebSocket = require('ws');

// Configuração do servidor WebSocket
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
    console.log('Novo cliente conectado');

    ws.on('message', (message) => {
        try {
            // Parse da mensagem recebida
            const data = JSON.parse(message);

            console.log(`Mensagem recebida de ${data.user}: ${data.message}`);

            // Envia a mensagem para todos os clientes conectados
            wss.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify(data));
                }
            });
        } catch (error) {
            console.error('Erro ao processar a mensagem:', error);
        }
    });

    ws.on('close', () => {
        console.log('Cliente desconectado');
    });

    ws.send(JSON.stringify({ user: 'Server', message: 'Bem-vindo ao servidor WebSocket!' }));
});

console.log('Servidor WebSocket rodando na porta 8080');
