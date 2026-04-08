import { useState } from "react";

let App = () => {
  let [computerMove, setComputerMove] = useState("");
  let [playerMove, setPlayerMove] = useState("");
  let [playerScore, setPlayerScore] = useState(0);
  let [computerScore, setComputerScore] = useState(0);

  let handlePlayerMove = (move) => () => {
    setPlayerMove(move);
    let _computerMove = generateComputerMove();
    setComputerMove(_computerMove);
    updateScore(move, _computerMove);
  };

  let generateComputerMove = () => {
    let randomNum = Math.random();

    if (randomNum < 0.33) {
      return "ROCK";
    } else if (randomNum < 0.67) {
      return "PAPER";
    } else {
      return "SCISSOR";
    }
  };

  let updateScore = (playerMove, computerMove) => {
    if (playerMove === computerMove) return;
    if (
      (playerMove === "ROCK" && computerMove === "SCISSOR") ||
      (playerMove === "PAPER" && computerMove === "ROCK") ||
      (playerMove === "SCISSOR" && computerMove === "PAPER")
    ) {
      setPlayerScore(playerScore + 1);
    } else {
      setComputerScore(computerScore + 1);
    }
  };

  let getEmoji = (move) => {
    if (move === "ROCK") return "🪨";
    if (move === "PAPER") return "📃";
    if (move === "SCISSOR") return "✂️";
  };

  return (
    <div>
      <h1>Computer : You</h1>
      <h1>
        {getEmoji(computerMove)} : {getEmoji(playerMove)}
      </h1>
      <h1>
        {computerScore} : {playerScore}
      </h1>
      <button onClick={handlePlayerMove("ROCK")}>🪨</button>
      <button onClick={handlePlayerMove("PAPER")}>📃</button>
      <button onClick={handlePlayerMove("SCISSOR")}>✂️</button>
    </div>
  );
};

export default App;