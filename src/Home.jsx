import { useState, useEffect } from "react";
import { doc, addDoc } from "firebase/firestore";

export default function Home() {
  const [selectedOption, setSelectedOption] = useState(null);
  const [name, setName] = useState("");

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <h1>Would you rather eat bacon or eggs</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Your Name:
          <input type="text" value={name} onChange={handleNameChange}></input>
        </label>
        <label>
          <input
            type="radio"
            value="bacon"
            checked={selectedOption === "bacon"}
            onChange={handleOptionChange}
          ></input>
          Bacon
        </label>
        <label>
          <input
            type="radio"
            value="eggs"
            checked={selectedOption === "eggs"}
            onChange={handleOptionChange}
          ></input>
          Eggs
        </label>
      </form>
    </div>
  );
}
