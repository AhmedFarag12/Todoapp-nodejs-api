const express=require("express")

const cors=require("cors")

const morgan=require("morgan")

const app=express()

app.use(cors())

app.use(morgan("dev"))

app.use(express.json())

app.use("/api/auth",require("./routes/authRoutes"))

app.use("/api/todos",require("./routes/todoRoutes"))

module.exports=app