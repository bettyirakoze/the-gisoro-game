<template>
  <div class="game-container">
    <h1 class="title">🟡 Igisoro Game</h1>

    <!-- STATUS PANEL -->
    <div class="status">
      <div class="player">
        Current Player:
        <span :class="game.currentPlayer === 0 ? 'p1' : 'p2'">
          Player {{ game.currentPlayer + 1 }}
        </span>
      </div>

      <div v-if="game.waitingForCapture" class="capture-box">
        <p>🔥 Capture available</p>
        <button class="btn capture" @click="confirmCapture">Capture</button>
        <button class="btn pass" @click="passTurn">Pass (ndahise)</button>
      </div>

      <div v-else class="actions">
        <button class="btn retreat" @click="retreat">
          Retreat (ndakubye)
        </button>
      </div>
    </div>

    <!-- BOARD -->
    <div class="board">
      <div
        v-for="(row, r) in game.board"
        :key="r"
        class="row"
      >
        <button
          v-for="(cell, c) in row"
          :key="c"
          class="cell"
          @click="play(r, c)"
        >
          {{ cell }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import {
  createGame,
  playMove,
  confirmCapture,
  passTurn,
  retreat
} from "./game/engine";

export default {
  data() {
    return {
      game: createGame()
    };
  },

  methods: {
    play(r, c) {
      this.game = playMove(this.game, r, c);
    },
    confirmCapture() {
      this.game = confirmCapture(this.game);
    },
    passTurn() {
      this.game = passTurn(this.game);
    },
    retreat() {
      this.game = retreat(this.game);
    }
  }
};
</script>

<style>
/* 🌐 GLOBAL */
.game-container {
  font-family: Arial, sans-serif;
  text-align: center;
  background: #0f172a;
  color: white;
  min-height: 100vh;
  padding: 20px;
}

/* 🟡 TITLE */
.title {
  font-size: 28px;
  margin-bottom: 15px;
}

/* 🟢 STATUS PANEL */
.status {
  background: #1e293b;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 20px;
}

/* 👤 PLAYER DISPLAY */
.player {
  font-size: 18px;
  margin-bottom: 10px;
}

.p1 {
  color: #38bdf8;
  font-weight: bold;
}

.p2 {
  color: #f97316;
  font-weight: bold;
}

/* 🔥 BUTTONS */
.btn {
  padding: 8px 14px;
  margin: 5px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

.capture {
  background: #22c55e;
  color: white;
}

.pass {
  background: #f59e0b;
  color: white;
}

.retreat {
  background: #ef4444;
  color: white;
}

/* 🟫 BOARD */
.board {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}

/* ROW */
.row {
  display: flex;
  justify-content: center;
  gap: 6px;
}

/* CELL */
.cell {
  width: 55px;
  height: 55px;
  font-size: 16px;
  border-radius: 10px;
  border: none;
  background: #334155;
  color: white;
  cursor: pointer;
  transition: 0.2s;
}

.cell:hover {
  background: #475569;
  transform: scale(1.05);
}

/* CAPTURE BOX */
.capture-box {
  background: #334155;
  padding: 10px;
  border-radius: 10px;
}
</style>