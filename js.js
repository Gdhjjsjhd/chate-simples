const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const file = 'chat.txt';

fs.writeFileSync(file, '--- Início da conversa ---');
const user = ['Usuário1', 'Usuário2'];

let turn = 0;

function logMessage(userName, message) {
    const log = `${userName}: ${message}\n`;
    fs.appendFileSync(file, log);
}

function askMessage() {
    const currentUser = user[turn];
    rl.question(`[${currentUser}] Digite sua mensagem: `, (message) => {
        if (message.toLowerCase() === 'sair') {
            console.log('Encerrando a conversa...');
            rl.close();
            return;
        }

        logMessage(currentUser, message);

        turn = (turn + 1) % user.length;

        askMessage();
    });
}

askMessage();