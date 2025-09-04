import { WebSocketServer } from "ws";
import express from "express";
import { handler } from "../../build/handler.js"; // 경로 수정

const app = express();
const port = process.env.PORT || 10000;

// WebSocket 서버 설정
const wss = new WebSocketServer({ noServer: true });
let players = {};

wss.on("connection", (ws) => {
  let playerId = null;
  console.log(`${playerId} is now online!`);
  ws.on("message", (message) => {
    const data = JSON.parse(message);
    if (data.type === "register") {
      playerId = data.playerId;
      players[playerId] = ws;
      console.log(`Player ${playerId} connected`);
      ws.send(
        JSON.stringify({
          type: "connected",
          message: `Player ${playerId} connected to the server.`,
        })
      );

      // 모든 클라이언트에게 현재 접속 상태 보내기
      Object.values(players).forEach((client) => {
        client.send(JSON.stringify({
          type: "updatePlayers",
          players: Object.keys(players) // 접속 중인 플레이어 목록
        }));
      });
    } else if (data.type === "move") {
      const { playerId, position, dice1, dice2, double, turn } = data;
      Object.values(players).forEach((client) => {
        client.send(
          JSON.stringify({
            type: "move",
            playerId,
            position,
            dice1,
            dice2,
            double,
            turn,
          })
        );
      });
    } else if (data.type === "turn") {
      const { playerId, position, dice1, dice2, double, turn } = data;
      Object.values(players).forEach((client) => {
        client.send(
          JSON.stringify({
            type: "turn",
            playerId,
            position,
            dice1,
            dice2,
            double,
            turn,
          })
        );
      });
    } else if (data.type === "buyGround") {
      const { playerId, where } = data;
      Object.values(players).forEach((client) => {
        client.send(JSON.stringify({ type: "buyGround", playerId, where }));
      });
    } else if (data.type === "buyStructure") {
      const { playerId, where, hotel, building, house } = data;
      Object.values(players).forEach((client) => {
        client.send(
          JSON.stringify({
            type: "buyStructure",
            playerId,
            where,
            hotel,
            building,
            house,
          })
        );
      });
    } else if (data.type === "tax") {
      const {
        player1,
        player2,
        player3,
        player4,
        playerId,
        passmoney,

      } = data;
      Object.values(players).forEach((client) => {
        client.send(
          JSON.stringify({
            type: "tax",
            player1,
            player2,
            player3,
            player4,
            playerId,
            passmoney,

          })
        );
      });
    } else if (data.type === "pay") {
      const {
        player1,
        player2,
        player3,
        player4,

      } = data;
      Object.values(players).forEach((client) => {
        client.send(
          JSON.stringify({
            type: "pay",
            player1,
            player2,
            player3,
            player4,
          })
        );
      });
    }
  });

  ws.on("close", () => {
    if (playerId) {
      console.log(`Player ${playerId} disconnected`);
      delete players[playerId];
    }
    // 접속 종료 후 모든 클라이언트에 갱신
    Object.values(players).forEach((client) => {
      client.send(JSON.stringify({
        type: "updatePlayers",
        players: Object.keys(players)
      }));
    });
  });

});

app.use(handler);

const server = app.listen(port, () => {
  console.log(`서버가 포트 ${port}에서 실행 중입니다.`);
});

server.on("upgrade", (request, socket, head) => {
  wss.handleUpgrade(request, socket, head, (ws) => {
    wss.emit("connection", ws, request);
  });
});

console.log("WebSocket 서버가 실행 중입니다.");
