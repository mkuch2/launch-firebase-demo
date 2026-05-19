import { useState, useEffect } from "react";
import { collection, addDoc, getDocs, setDoc, doc } from "firebase/firestore";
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
        setResponses(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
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

  const handleLike = async (responseId, likes = 0) => {
    try {
      await setDoc(
        doc(db, "responses", responseId),
        { likes: likes + 1 },
        { merge: true },
      );

      setResponses((currentResponses) =>
        currentResponses.map((response) =>
          response.id === responseId
            ? { ...response, likes: (response.likes ?? 0) + 1 }
            : response,
        ),
      );
    } catch (e) {
      console.error("Error adding like to response: " + (e.message ?? ""));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "responses"), {
        name: name,
        response: selectedOption,
        likes: 0,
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
          <Response
            key={r.id}
            name={r.name}
            response={r.response}
            likes={r.likes ?? 0}
            handleLike={() => handleLike(r.id, r.likes ?? 0)}
          />
        ))}
      </div>
    </div>
  );
}
