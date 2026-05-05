import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import router from "./src/Routes/index.js"

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());

app.use(express.json());


app.get('/', (req, res) => {
  res.send('Server running on Windows 🚀');
});

app.use(router)

app.listen(PORT, ()=> console.log(`Server is running on Port ${PORT}`))
console.log("🔥🔥🔥 RESEND VERSION ACTIVE 🔥🔥🔥");