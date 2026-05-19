import { useState, useEffect } from "react";

export default function Home() {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleChange = (e) => {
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
          <input
            type="radio"
            value="bacon"
            checked={selectedOption === "bacon"}
            onChange={handleChange}
          ></input>
          JavaScript
        </label>
        <label>
          <input
            type="radio"
            value="eggs"
            checked={selectedOption === "eggs"}
            onChange={handleChange}
          ></input>
          Eggs
        </label>
      </form>
    </div>
  );
}
