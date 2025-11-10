import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors"
import chatbotRoutes from "./routes/chatbot.route.js"

const app = express()
dotenv.config()

const port =process.env.PORT || 3000


// MIddleware

app.use(express.json());
app.use(cors());


//Database Connection Code
mongoose.connect(process.env.MONGO_URI)
.then(()=> {
    console.log("Connected to the MongoDB")
}).catch((error)=>{
    console.log("Error connected to MongoDB", error)
})



app.get('/', (req, res) => {
  res.send('Hello World!')
})



// Routes 

app.use("/bot/v1/", chatbotRoutes)


app.listen(port, () => {
  console.log(`Server is running ${port}`)
})
