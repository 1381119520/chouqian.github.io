const socket = io();

const nameInput = document.getElementById('names');
const drawBtn = document.getElementById('draw-btn');
const resultSection = document.getElementById('result-section');
const groupsDiv = document.getElementById('groups');

let hasJoined = false;

drawBtn.addEventListener('click', function() {
    const name = nameInput.value.trim();
    if (!name) {
        alert('请输入你的名字！');
        return;
    }
    if (!hasJoined) {
        socket.emit('join', name);
        hasJoined = true;
        drawBtn.disabled = true;
        nameInput.disabled = true;
        drawBtn.textContent = '等待其他人加入...';
    }
});

socket.on('participants', (list) => {
    drawBtn.textContent = `已加入：${list.length}/8，等待其他人...`;
});

socket.on('groups', (groups) => {
    groupsDiv.innerHTML = '';
    groups.forEach((group, i) => {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'group';
        const title = document.createElement('div');
        title.className = 'group-title';
        title.textContent = `第${i+1}组`;
        groupDiv.appendChild(title);
        const members = document.createElement('div');
        members.textContent = group.join('， ');
        groupDiv.appendChild(members);
        groupsDiv.appendChild(groupDiv);
    });
    resultSection.style.display = 'block';
    drawBtn.textContent = '分组已完成';
});
