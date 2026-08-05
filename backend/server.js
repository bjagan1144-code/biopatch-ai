const express = require("express");
const cors = require("cors");
const { execFile } = require("child_process");

const app = express();

app.use(cors());
app.use(express.json());

// API ROUTE
app.post("/predict", (req, res) => {
  const { drug, polymer, ph, temperature } = req.body;

  // call python model
  const pythonCommand = process.platform === "win32" ? "python" : "python3";
  execFile(
    pythonCommand,
    ["./model/predict.py", drug, polymer, ph, temperature],
    (err, stdout, stderr) => {
      if (err) {
        console.log(stderr);
        return res.status(500).json({ error: "Python execution failed" });
      }

      try {
        const result = JSON.parse(stdout);
        res.json(result);
      } catch (e) {
        res.status(500).json({
          error: "Invalid Python output",
          raw: stdout
        });
      }
    }
  );
});

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});