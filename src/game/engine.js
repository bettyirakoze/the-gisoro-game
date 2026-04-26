export function createGame() {
  return {
    board: [
      [0,0,0,0,0,0,0,0],
      [4,4,4,4,4,4,4,4],
      [0,0,0,0,0,0,0,0],
      [4,4,4,4,4,4,4,4]
    ],
    currentPlayer: 0,
    waitingForCapture: false,
    captureData: null
  };
}

// ---------------- HELPERS ----------------

function getRows(player) {
  return player === 0 ? [0,1] : [2,3];
}

function validMove(board, player, row, col) {
  const [r1, r2] = getRows(player);
  if (row !== r1 && row !== r2) return false;
  if (board[row][col] <= 1) return false;
  return true;
}

function track(player) {
  if (player === 0) {
    return [
      [1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],
      [0,7],[0,6],[0,5],[0,4],[0,3],[0,2],[0,1],[0,0]
    ];
  } else {
    return [
      [3,0],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],
      [2,7],[2,6],[2,5],[2,4],[2,3],[2,2],[2,1],[2,0]
    ];
  }
}

// ---------------- CAPTURE CHECK ----------------

function canCapture(board, player, row, col) {
  const opponentRows = player === 0 ? [2,3] : [0,1];
  const front = player === 0 ? 0 : 2;

  if (row !== front) return false;

  return (
    board[opponentRows[0]][col] > 0 &&
    board[opponentRows[1]][col] > 0
  );
}

// ---------------- MAIN MOVE ----------------

export function playMove(game, row, col) {

  // ❗ BLOCK if waiting for capture decision
  if (game.waitingForCapture) return game;

  let board = game.board.map(r => [...r]);
  let player = game.currentPlayer;

  if (!validMove(board, player, row, col)) return game;

  const t = track(player);

  let seeds = board[row][col];
  board[row][col] = 0;

  let index = t.findIndex(p => p[0] === row && p[1] === col);
  let start = index;

  while (true) {
    let i = index;

    while (seeds > 0) {
      i = (i + 1) % t.length;
      let [r,c] = t[i];
      board[r][c]++;
      seeds--;
    }

    let [lr, lc] = t[i];

    // 🔥 CAPTURE REQUEST (STOP GAME FLOW)
    if (canCapture(board, player, lr, lc)) {
      return {
        ...game,
        board,
        waitingForCapture: true,
        captureData: { lr, lc }
      };
    }

    if (board[lr][lc] > 1) {
      seeds = board[lr][lc];
      board[lr][lc] = 0;
      index = i;
    } else {
      break;
    }
  }

  return {
    ...game,
    board,
    currentPlayer: 1 - player,
    waitingForCapture: false,
    captureData: null
  };
}

// ---------------- CAPTURE ACTION ----------------

export function confirmCapture(game) {
  let board = game.board.map(r => [...r]);
  let player = game.currentPlayer;

  const opponentRows = player === 0 ? [2,3] : [0,1];
  const col = game.captureData.lc;

  board[opponentRows[0]][col] = 0;
  board[opponentRows[1]][col] = 0;

  return {
    ...game,
    board,
    currentPlayer: 1 - player,
    waitingForCapture: false,
    captureData: null
  };
}

// ---------------- PASS ----------------

export function passTurn(game) {
  return {
    ...game,
    currentPlayer: 1 - game.currentPlayer,
    waitingForCapture: false,
    captureData: null
  };
}

// ---------------- RETREAT ----------------

export function retreat(game) {
  let board = game.board.map(r => [...r]);
  let player = game.currentPlayer;

  const opponentRows = player === 0 ? [2,3] : [0,1];

  for (let c = 0; c < 8; c++) {
    if (board[opponentRows[0]][c] > 0) {
      board[opponentRows[0]][c]--;
      board[opponentRows[1]][c]++;
      break;
    }
  }

  return {
    ...game,
    board,
    currentPlayer: 1 - player,
    waitingForCapture: false,
    captureData: null
  };
}