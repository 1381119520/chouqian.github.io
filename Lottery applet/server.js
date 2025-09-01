const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// 静态文件服务
app.use(express.static(__dirname));

// 参与者名单
let participants = [];
let groups = [];

// Socket.IO通信
io.on('connection', (socket) => {
    socket.on('join', (name) => {
        if (!participants.includes(name)) {
            participants.push(name);
        }
        io.emit('participants', participants);
        if (participants.length === 8) {
            groups = makeGroups(participants);
            io.emit('groups', groups);
        }
    });
    socket.on('disconnect', () => {
        // 断开时不移除，保证分组完整
    });
});

// 分组逻辑，确保“陈洁”和“高梓涵”同组
function makeGroups(names) {
    let others = names.filter(n => n !== '陈洁' && n !== '高梓涵');
    // 洗牌
    for (let i = others.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [others[i], others[j]] = [others[j], others[i]];
    }
    let result = [];
    // 先把陈洁和高梓涵分到一组
    result.push(['陈洁', '高梓涵']);
    // 其余6人分3组
    for (let i = 0; i < 3; i++) {
        result.push([others[2*i], others[2*i+1]]);
    }
    return result;
}

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`服务器已启动，访问 http://localhost:${PORT}`);
});
