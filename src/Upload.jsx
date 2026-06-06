import { useState } from "react";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const handleSubmit = async () => {
  alert("Detect button clicked");
};
    console.log(file);
    const formData = new FormData();
    formData.append("file", file);

    const res = async  ;axios.post(
      "http://localhost:5000/predict",
      formData
    );

    setResult(res.data);
  };

  return (
    <div>
      <h2>Deep Fake Detection</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleSubmit}>
        Detect
      </button>

      {result && (
        <div>
          <h3>Result: {result.prediction}</h3>
          <h3>Confidence: {result.confidence}%</h3>
        </div>
      )}
    </div>
  );


export default Upload;