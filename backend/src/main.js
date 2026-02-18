import express from "express";

const PORT = 8000;

const app = express();

app.use(express.static('../frontend'))

app.listen(PORT, () => {
  console.log("App is running on http://localhost:8000");
});
