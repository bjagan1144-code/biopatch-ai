import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    drug: "",
    polymer: "",
    ph: "",
    temperature: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predict = async () => {
    try {
      const apiBaseUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
      const res = await axios.post(`${apiBaseUrl}/predict`, form);
      setResult(res.data);
    } catch (err) {
      console.log(err);
      alert("Backend not connected");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>BioPatch AI</h1>

      <input name="drug" placeholder="Drug" onChange={handleChange} /><br /><br />
      <input name="polymer" placeholder="Polymer" onChange={handleChange} /><br /><br />
      <input name="ph" placeholder="pH" onChange={handleChange} /><br /><br />
      <input name="temperature" placeholder="Temperature" onChange={handleChange} /><br /><br />

      <button onClick={predict}>Predict Release</button>

      {result && (
        <div>
          <h2>Result</h2>
          <p>{JSON.stringify(result)}</p>
        </div>
      )}
    </div>
  );
}

export default App;