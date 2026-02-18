/**
 * Şatranc-ı Urefâ — Ariflerin Satrancı
 * Ana Oyun Motoru
 */

(function () {
    'use strict';

    // ==========================================
    // State
    // ==========================================
    const state = {
        playerCount: 2,
        players: [],
        currentPlayerIndex: 0,
        isRolling: false,
        isMoving: false,
        gameStarted: false,
        gameOver: false,
        turnCount: 0,
        soundEnabled: true
    };

    // ==========================================
    // DOM References
    // ==========================================
    const dom = {
        startScreen: document.getElementById('start-screen'),
        gameScreen: document.getElementById('game-screen'),
        winScreen: document.getElementById('win-screen'),
        board: document.getElementById('game-board'),
        canvas: document.getElementById('connections-canvas'),
        dice: document.getElementById('dice'),
        btnDice: document.getElementById('btn-dice'),
        btnStart: document.getElementById('btn-start'),
        btnRules: document.getElementById('btn-rules'),
        btnSound: document.getElementById('btn-sound'),
        btnRestart: document.getElementById('btn-restart'),
        btnPlayAgain: document.getElementById('btn-play-again'),
        rulesModal: document.getElementById('rules-modal'),
        modalClose: document.getElementById('modal-close'),
        playersPanel: document.getElementById('players-panel'),
        logEntries: document.getElementById('log-entries'),
        turnInfo: document.getElementById('turn-info'),
        notification: document.getElementById('notification'),
        notificationContent: document.getElementById('notification-content'),
        cellInfoContent: document.getElementById('cell-info-content'),
        winSubtitle: document.getElementById('win-subtitle'),
        winStats: document.getElementById('win-stats'),
        playerNames: document.getElementById('player-names'),
        countBtns: document.querySelectorAll('.count-btn')
    };

    // ==========================================
    // Sound Effects (Web Audio API)
    // ==========================================
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;

    function ensureAudio() {
        if (!audioCtx) {
            audioCtx = new AudioCtx();
        }
        return audioCtx;
    }

    function playTone(freq, duration, type = 'sine', volume = 0.15) {
        if (!state.soundEnabled) return;
        try {
            const ctx = ensureAudio();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(volume, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) { /* audio not supported */ }
    }

    function playDiceSound() {
        playTone(200, 0.08, 'square', 0.1);
        setTimeout(() => playTone(300, 0.08, 'square', 0.1), 80);
        setTimeout(() => playTone(400, 0.15, 'square', 0.12), 160);
    }

    function playLadderSound() {
        [400, 500, 600, 800].forEach((f, i) => {
            setTimeout(() => playTone(f, 0.15, 'sine', 0.1), i * 100);
        });
    }

    function playSnakeSound() {
        [500, 400, 300, 200].forEach((f, i) => {
            setTimeout(() => playTone(f, 0.2, 'sawtooth', 0.08), i * 120);
        });
    }

    function playWinSound() {
        [523, 659, 784, 1047].forEach((f, i) => {
            setTimeout(() => playTone(f, 0.4, 'sine', 0.12), i * 150);
        });
    }

    function playMoveSound() {
        playTone(600, 0.06, 'sine', 0.08);
    }

    // ==========================================
    // Utility: Board position ↔ Grid coordinate
    // ==========================================

    /**
     * Convert square number (1-100) to grid row/col (0-indexed, top-left origin)
     * Board goes: row 9 (bottom) = squares 1-10 (right to left first row)
     * Boustrophedon: odd rows go right-to-left, even rows go left-to-right
     */
    function squareToGrid(sq) {
        const idx = sq - 1;
        const rowFromBottom = Math.floor(idx / 10);
        const colInRow = idx % 10;
        const row = 9 - rowFromBottom;

        // Even rows from bottom (0,2,4...) go left to right (but reversed for display)
        // Odd rows from bottom (1,3,5...) go right to left
        let col;
        if (rowFromBottom % 2 === 0) {
            col = colInRow; // left to right
        } else {
            col = 9 - colInRow; // right to left
        }

        return { row, col };
    }

    /**
     * Get pixel center of a cell for canvas drawing
     */
    function getCellCenter(sq) {
        const { row, col } = squareToGrid(sq);
        const cellSize = dom.board.querySelector('.cell').offsetWidth;
        const gap = 1;
        const padding = 2;
        const x = padding + col * (cellSize + gap) + cellSize / 2;
        const y = padding + row * (cellSize + gap) + cellSize / 2;
        return { x, y };
    }

    // ==========================================
    // Board Rendering
    // ==========================================

    function buildBoard() {
        dom.board.innerHTML = '';

        // Build lookup for snakes and ladders
        const ladderFromSet = new Set(LADDERS.map(l => l.from));
        const ladderToSet = new Set(LADDERS.map(l => l.to));
        const snakeFromSet = new Set(SNAKES.map(s => s.from));
        const snakeToSet = new Set(SNAKES.map(s => s.to));

        // Create cells in display order (top-left to bottom-right)
        // Row 0 = top = squares 91-100, Row 9 = bottom = squares 1-10
        const cells = [];
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 10; col++) {
                const rowFromBottom = 9 - row;
                let colInRow;
                if (rowFromBottom % 2 === 0) {
                    colInRow = col;
                } else {
                    colInRow = 9 - col;
                }
                const sq = rowFromBottom * 10 + colInRow + 1;
                cells.push(sq);
            }
        }

        cells.forEach(sq => {
            const data = BOARD_DATA[sq - 1];
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.square = sq;

            // Add type classes
            if (ladderFromSet.has(sq)) cell.classList.add('ladder-bottom');
            if (ladderToSet.has(sq)) cell.classList.add('ladder-top');
            if (snakeFromSet.has(sq)) cell.classList.add('snake-head');
            if (snakeToSet.has(sq)) cell.classList.add('snake-tail');
            if (sq === 100) cell.classList.add('cell-gurur');
            if (sq === 1) cell.classList.add('cell-zillet');

            cell.innerHTML = `
                <span class="cell-number">${sq}</span>
                <span class="cell-ottoman">${data.nameOttoman}</span>
                <span class="cell-latin">${data.nameLatin}</span>
                <span class="cell-meaning">${data.meaning}</span>
                <div class="player-tokens" id="tokens-${sq}"></div>
            `;

            cell.addEventListener('click', () => showCellInfo(sq));
            dom.board.appendChild(cell);
        });
    }

    function drawConnections() {
        const canvas = dom.canvas;
        const board = dom.board;

        canvas.width = board.offsetWidth;
        canvas.height = board.offsetHeight;

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw ladders
        LADDERS.forEach(ladder => {
            const from = getCellCenter(ladder.from);
            const to = getCellCenter(ladder.to);
            drawCurvedLine(ctx, from, to, '#2E7D32', '#66BB6A', 3, true);
        });

        // Draw snakes
        SNAKES.forEach(snake => {
            const from = getCellCenter(snake.from);
            const to = getCellCenter(snake.to);
            drawCurvedLine(ctx, from, to, '#B71C1C', '#EF5350', 3, false);
        });
    }

    function drawCurvedLine(ctx, from, to, colorStart, colorEnd, width, isLadder) {
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2;

        // Offset the control point for a nice curve
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const offsetX = -dy * 0.2;
        const offsetY = dx * 0.2;
        const cpX = midX + offsetX;
        const cpY = midY + offsetY;

        // Gradient
        const grad = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
        grad.addColorStop(0, colorStart);
        grad.addColorStop(1, colorEnd);

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.6;

        if (isLadder) {
            ctx.setLineDash([8, 4]);
        }

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(cpX, cpY, to.x, to.y);
        ctx.stroke();

        // Draw arrowhead
        const t = 0.92;
        const ax = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * cpX + t * t * to.x;
        const ay = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * cpY + t * t * to.y;
        const angle = Math.atan2(to.y - ay, to.x - ax);
        const arrowLen = 8;

        ctx.setLineDash([]);
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = colorEnd;
        ctx.beginPath();
        ctx.moveTo(to.x, to.y);
        ctx.lineTo(
            to.x - arrowLen * Math.cos(angle - Math.PI / 6),
            to.y - arrowLen * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
            to.x - arrowLen * Math.cos(angle + Math.PI / 6),
            to.y - arrowLen * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }

    // ==========================================
    // Cell Info Display
    // ==========================================
    function showCellInfo(sq) {
        const data = BOARD_DATA[sq - 1];
        let html = `
            <div class="info-ottoman">${data.nameOttoman}</div>
            <div class="info-name">${sq}. ${data.nameLatin}</div>
            <div class="info-meaning">${data.meaning}</div>
        `;

        const ladder = LADDERS.find(l => l.from === sq);
        const snake = SNAKES.find(s => s.from === sq);
        const ladderTo = LADDERS.find(l => l.to === sq);
        const snakeTo = SNAKES.find(s => s.to === sq);

        if (ladder) {
            html += `<div class="info-connection ladder">↑ Yükseliş: ${ladder.desc}</div>`;
        }
        if (snake) {
            html += `<div class="info-connection snake">↓ Düşüş: ${snake.desc}</div>`;
        }
        if (ladderTo) {
            html += `<div class="info-connection ladder">↑ Merdiven varışı (${ladderTo.from}. kareden)</div>`;
        }
        if (snakeTo) {
            html += `<div class="info-connection snake">↓ Yılan varışı (${snakeTo.from}. kareden)</div>`;
        }

        dom.cellInfoContent.innerHTML = html;
    }

    // ==========================================
    // Player Management
    // ==========================================
    function initPlayers() {
        state.players = [];
        const nameInputs = dom.playerNames.querySelectorAll('.player-name-input');

        for (let i = 0; i < state.playerCount; i++) {
            const input = nameInputs[i].querySelector('input');
            const name = input.value.trim() || `Oyuncu ${i + 1}`;
            state.players.push({
                name: name,
                position: 0, // 0 = not on board yet
                color: PLAYER_COLORS[i].color,
                lightColor: PLAYER_COLORS[i].light,
                symbol: PLAYER_COLORS[i].symbol,
                laddersUsed: 0,
                snakesHit: 0,
                rolls: 0
            });
        }
    }

    function renderPlayersPanel() {
        dom.playersPanel.innerHTML = '';
        state.players.forEach((player, i) => {
            const card = document.createElement('div');
            card.className = `player-card ${i === state.currentPlayerIndex ? 'active-turn' : ''}`;
            card.id = `player-card-${i}`;
            card.innerHTML = `
                <div class="player-symbol" style="background:${player.color}">${player.symbol}</div>
                <div class="player-info">
                    <div class="player-name">${player.name}</div>
                    <div class="player-pos">${player.position === 0 ? 'Başlangıç' : `Kare ${player.position} — ${BOARD_DATA[player.position - 1].nameLatin}`}</div>
                </div>
            `;
            dom.playersPanel.appendChild(card);
        });
    }

    function updatePlayerCards() {
        state.players.forEach((player, i) => {
            const card = document.getElementById(`player-card-${i}`);
            if (card) {
                card.className = `player-card ${i === state.currentPlayerIndex ? 'active-turn' : ''}`;
                const posEl = card.querySelector('.player-pos');
                if (posEl) {
                    posEl.textContent = player.position === 0
                        ? 'Başlangıç'
                        : `Kare ${player.position} — ${BOARD_DATA[player.position - 1].nameLatin}`;
                }
            }
        });
    }

    function renderTokens() {
        // Clear all token containers
        document.querySelectorAll('.player-tokens').forEach(el => el.innerHTML = '');

        state.players.forEach((player, i) => {
            if (player.position > 0) {
                const container = document.getElementById(`tokens-${player.position}`);
                if (container) {
                    const token = document.createElement('div');
                    token.className = 'player-token';
                    token.style.background = player.color;
                    token.textContent = player.symbol;
                    token.id = `token-${i}`;
                    container.appendChild(token);
                }
            }
        });
    }

    // ==========================================
    // Dice Rolling
    // ==========================================
    function rollDice() {
        return Math.floor(Math.random() * 6) + 1;
    }

    async function animateDice(finalValue) {
        const frames = 10;
        const interval = 60;

        for (let i = 0; i < frames; i++) {
            const randomVal = Math.floor(Math.random() * 6);
            dom.dice.textContent = DICE_FACES[randomVal];
            dom.dice.classList.add('rolling');
            await sleep(interval);
        }

        dom.dice.textContent = DICE_FACES[finalValue - 1];
        dom.dice.classList.remove('rolling');
    }

    // ==========================================
    // Movement & Game Logic
    // ==========================================
    async function movePlayer(playerIndex, steps) {
        const player = state.players[playerIndex];
        const startPos = player.position;
        let targetPos = startPos + steps;

        // Handle entering the board
        if (startPos === 0) {
            targetPos = steps;
        }

        // Handle overshooting: bounce back from 101
        const GOAL = 101; // Visal
        if (targetPos > GOAL) {
            const overshoot = targetPos - GOAL;
            targetPos = GOAL - overshoot;
            addLog(`${player.name} fazla attı! ${GOAL}. kareden ${overshoot} geri dönüyor.`);
        }

        // Exact goal
        if (targetPos === GOAL) {
            // Animate step by step to 100, then win
            await animateSteps(playerIndex, startPos, 100);
            player.position = GOAL;
            renderTokens();
            return 'win';
        }

        // Animate step by step
        await animateSteps(playerIndex, startPos, targetPos);
        player.position = targetPos;
        renderTokens();

        // Check for snake or ladder
        await checkConnections(playerIndex);

        return 'continue';
    }

    async function animateSteps(playerIndex, from, to) {
        const player = state.players[playerIndex];
        const direction = to > from ? 1 : -1;
        let current = from;

        while (current !== to) {
            current += direction;
            player.position = current;
            renderTokens();
            playMoveSound();

            // Animate token appearance
            const token = document.getElementById(`token-${playerIndex}`);
            if (token) {
                token.classList.add('animate-in');
                setTimeout(() => token.classList.remove('animate-in'), 300);
            }

            await sleep(150);
        }
    }

    async function checkConnections(playerIndex) {
        const player = state.players[playerIndex];
        const pos = player.position;

        // Check ladder
        const ladder = LADDERS.find(l => l.from === pos);
        if (ladder) {
            player.laddersUsed++;
            const cellFrom = document.querySelector(`[data-square="${pos}"]`);
            const cellTo = document.querySelector(`[data-square="${ladder.to}"]`);

            addLog(`↑ ${player.name}: ${BOARD_DATA[pos - 1].nameLatin} → ${BOARD_DATA[ladder.to - 1].nameLatin}`, 'ladder');
            showNotification(`↑ ${ladder.desc}`, 'ladder');
            playLadderSound();

            if (cellFrom) cellFrom.classList.add('highlight-ladder');
            if (cellTo) cellTo.classList.add('highlight-ladder');

            await sleep(800);

            player.position = ladder.to;
            renderTokens();

            const token = document.getElementById(`token-${playerIndex}`);
            if (token) {
                token.classList.add('animate-in');
                setTimeout(() => token.classList.remove('animate-in'), 500);
            }

            await sleep(600);

            if (cellFrom) cellFrom.classList.remove('highlight-ladder');
            if (cellTo) cellTo.classList.remove('highlight-ladder');

            updatePlayerCards();
            return;
        }

        // Check snake
        const snake = SNAKES.find(s => s.from === pos);
        if (snake) {
            player.snakesHit++;
            const cellFrom = document.querySelector(`[data-square="${pos}"]`);
            const cellTo = document.querySelector(`[data-square="${snake.to}"]`);

            addLog(`↓ ${player.name}: ${BOARD_DATA[pos - 1].nameLatin} → ${BOARD_DATA[snake.to - 1].nameLatin}`, 'snake');
            showNotification(`↓ ${snake.desc}`, 'snake');
            playSnakeSound();

            if (cellFrom) cellFrom.classList.add('highlight-snake');
            if (cellTo) cellTo.classList.add('highlight-snake');

            await sleep(800);

            player.position = snake.to;
            renderTokens();

            const token = document.getElementById(`token-${playerIndex}`);
            if (token) {
                token.classList.add('animate-in');
                setTimeout(() => token.classList.remove('animate-in'), 500);
            }

            await sleep(600);

            if (cellFrom) cellFrom.classList.remove('highlight-snake');
            if (cellTo) cellTo.classList.remove('highlight-snake');

            updatePlayerCards();
        }
    }

    // ==========================================
    // Turn Management
    // ==========================================
    async function handleTurn() {
        if (state.isRolling || state.isMoving || state.gameOver) return;

        state.isRolling = true;
        state.isMoving = true;
        dom.btnDice.disabled = true;

        const player = state.players[state.currentPlayerIndex];
        player.rolls++;

        // Roll dice
        const diceValue = rollDice();
        playDiceSound();
        await animateDice(diceValue);

        addLog(`${player.name} zar attı: ${diceValue}`);
        state.isRolling = false;

        // Move player
        const result = await movePlayer(state.currentPlayerIndex, diceValue);

        if (result === 'win') {
            handleWin(state.currentPlayerIndex);
            return;
        }

        updatePlayerCards();

        // Next player (no extra turn on 6 in this version to stay closer to original)
        state.currentPlayerIndex = (state.currentPlayerIndex + 1) % state.playerCount;
        if (state.currentPlayerIndex === 0) state.turnCount++;

        updatePlayerCards();
        updateTurnInfo();

        state.isMoving = false;
        dom.btnDice.disabled = false;
    }

    function handleWin(playerIndex) {
        state.gameOver = true;
        const player = state.players[playerIndex];

        addLog(`${player.name} Visâl'e ulaştı! Oyun bitti.`, 'win');
        playWinSound();

        // Show win screen after delay
        setTimeout(() => {
            showScreen('win');
            dom.winSubtitle.textContent = `${player.name} ilahi vuslata erişti!`;
            dom.winStats.innerHTML = state.players.map(p => `
                <div class="win-stat">
                    <div class="stat-value" style="color:${p.color}">${p.name}</div>
                    <div class="stat-label">
                        ${p.rolls} zar | ${p.laddersUsed} merdiven | ${p.snakesHit} yılan |
                        ${p.position >= 101 ? 'Visâl ✓' : `Kare ${p.position}`}
                    </div>
                </div>
            `).join('');
        }, 1200);
    }

    function updateTurnInfo() {
        const player = state.players[state.currentPlayerIndex];
        dom.turnInfo.innerHTML = `<strong style="color:${player.color}">${player.name}</strong> — Sıra sizde`;
    }

    // ==========================================
    // Log
    // ==========================================
    function addLog(message, type = '') {
        const entry = document.createElement('div');
        entry.className = `log-entry ${type ? type + '-log' : ''}`;
        entry.textContent = message;
        dom.logEntries.insertBefore(entry, dom.logEntries.firstChild);

        // Keep max 50 entries
        while (dom.logEntries.children.length > 50) {
            dom.logEntries.removeChild(dom.logEntries.lastChild);
        }
    }

    // ==========================================
    // Notification
    // ==========================================
    function showNotification(message, type = '') {
        dom.notification.className = `notification ${type ? type + '-notif' : ''} show`;
        dom.notificationContent.textContent = message;

        setTimeout(() => {
            dom.notification.classList.remove('show');
        }, 3000);
    }

    // ==========================================
    // Screen Management
    // ==========================================
    function showScreen(name) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(`${name}-screen`);
        if (screen) screen.classList.add('active');
    }

    // ==========================================
    // Utility
    // ==========================================
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // ==========================================
    // Game Initialization
    // ==========================================
    function startGame() {
        initPlayers();

        state.currentPlayerIndex = 0;
        state.turnCount = 0;
        state.gameOver = false;
        state.isRolling = false;
        state.isMoving = false;
        state.gameStarted = true;

        showScreen('game');

        buildBoard();
        renderPlayersPanel();
        renderTokens();
        updateTurnInfo();

        dom.logEntries.innerHTML = '';
        addLog('Bismillah. Manevi yolculuk başladı...');

        dom.btnDice.disabled = false;

        // Draw connections after board is rendered
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                drawConnections();
            });
        });
    }

    function resetGame() {
        state.gameStarted = false;
        state.gameOver = false;
        state.players = [];
        state.currentPlayerIndex = 0;
        state.turnCount = 0;
        showScreen('start');
    }

    // ==========================================
    // Event Listeners
    // ==========================================

    // Player count selector
    dom.countBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            dom.countBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.playerCount = parseInt(btn.dataset.count);

            // Show/hide name inputs
            const inputs = dom.playerNames.querySelectorAll('.player-name-input');
            inputs.forEach((input, i) => {
                input.style.display = i < state.playerCount ? 'flex' : 'none';
            });
        });
    });

    // Start button
    dom.btnStart.addEventListener('click', startGame);

    // Dice button
    dom.btnDice.addEventListener('click', handleTurn);

    // Keyboard shortcut for dice
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && state.gameStarted && !state.gameOver) {
            e.preventDefault();
            handleTurn();
        }
    });

    // Rules modal
    dom.btnRules.addEventListener('click', () => {
        dom.rulesModal.classList.add('active');
    });

    dom.modalClose.addEventListener('click', () => {
        dom.rulesModal.classList.remove('active');
    });

    dom.rulesModal.addEventListener('click', (e) => {
        if (e.target === dom.rulesModal) {
            dom.rulesModal.classList.remove('active');
        }
    });

    // Sound toggle
    dom.btnSound.addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        dom.btnSound.textContent = state.soundEnabled ? '🔊' : '🔇';
    });

    // Restart
    dom.btnRestart.addEventListener('click', () => {
        if (confirm('Oyunu yeniden başlatmak istediğinize emin misiniz?')) {
            resetGame();
        }
    });

    // Play again
    dom.btnPlayAgain.addEventListener('click', resetGame);

    // Resize handler for canvas
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (state.gameStarted) {
                drawConnections();
            }
        }, 250);
    });

    // Enter key on start screen
    document.querySelectorAll('.player-name-input input').forEach(input => {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') startGame();
        });
    });

})();
