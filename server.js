import express from "express";

const port = 8080;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  // res.sendFile(path.join(__dirname, "index.html");
  res.sendFile("/Users/deric/VsCodei/aula-1506-atividade/index.html");
});

app.get("/login/:email/:senha", (req, res) => {
  email = req.params.email;
  senha = req.params.senha;
  res.send({
    email: email,
    senha: senha,
  });
});

app.listen(port, () => console.log("Server tá on!"));
