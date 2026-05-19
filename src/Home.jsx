import { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import Response from "./components/Response";

export default function Home() {
  const [selectedOption, setSelectedOption] = useState(null);
  const [name, setName] = useState("");
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const snapshot = await getDocs(collection(db, "responses"));
        setResponses(snapshot.docs.map((d) => d.data()));
      } catch (e) {
        console.error("Error fetching responses: " + (e.message ?? ""));
      }
    };

    fetchResponses();
  }, []);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "responses"), {
        name: name,
        response: selectedOption,
      });
    } catch (e) {
      console.error("Error adding response to database: " + (e.message ?? ""));
    } finally {
      setName("");
      setSelectedOption(null);
    }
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
        <button type="submit">Submit</button>
      </form>

      <div className="responses-container">
        {responses.map((r) => (
          <Response name={r.name} response={r.response} />
        ))}
      </div>
    </div>
  );
}
