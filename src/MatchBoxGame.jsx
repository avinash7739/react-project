import { useState } from "react";
//import "./MatchBoxGame.css";

function MatchBoxGame() {
  // STEP 2: States
  const [userInput, setUserInput] = useState("");
  const [winningBox, setWinningBox] = useState(null);
  const [result, setResult] = useState("");

  // STEP 3: Check function
  const checkMatch = () => {
    const userNumber = Number(userInput);

    if (userNumber < 1 || userNumber > 4) {
      setResult("❌ Enter number between 1 and 4");
      setWinningBox(null);
      return;
    }

    // STEP 4: Random winning box
    const randomBox = Math.floor(Math.random() * 4) + 1;
    setWinningBox(randomBox);

    // STEP 5: Win / Lose logic
    if (userNumber === randomBox) {
      setResult("🎉 YOU WIN!");
    } else {
      setResult(`😢 YOU LOSE! Winning box was ${randomBox}`);
    }
  };

  return (
    <div className="game">
      <h2>🎯 Match the Hidden Box</h2>
      <p>Enter a number between <b>1 to 4</b></p>

      {/* STEP 6: Boxes */}
      <div className="boxes">
        {[1, 2, 3, 4].map((box) => (
          <div
            key={box}
            className={`box ${winningBox === box ? "win" : ""}`}
          >
            {winningBox === box ? "🎁" : "?"}
          </div>
        ))}
      </div>

      {/* STEP 7: Input */}
      <input
        type="number"
        placeholder="Enter 1 - 4"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />

      <br />
      <button onClick={checkMatch}>Check</button>

      {/* STEP 8: Result */}
      <div className="result">{result}</div>
    </div>
  );
}

export default MatchBoxGame;
