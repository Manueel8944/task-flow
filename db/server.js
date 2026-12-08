import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

import usersRoutes from "./routes/usersRoutes.js"
import projectsRoutes from "./routes/projectsRoutes.js"
import issuesRoutes from "./routes/issuesRoutes.js"

// Cargar variables de entorno
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const MONGO_URI = process.env.MONGODB_URI

// Middlewares
app.use(cors())
app.use(express.json())

// Rutas
app.use("/api/users", usersRoutes)
app.use("/api/projects", projectsRoutes)
app.use("/api/issues", issuesRoutes)

// Para poder usar la db desde el frontend se sirve la carpeta public como estática
app.use(express.static("public"))

// Librerias para usar en el frontend
app.use("/bootstrap", express.static("node_modules/bootstrap/dist"))
app.use("/bootstrap-icons", express.static("node_modules/bootstrap-icons/font"))
app.use("/axios", express.static("node_modules/axios/dist"))
app.use("/sortablejs", express.static("node_modules/sortablejs"))

// Conexión a MongoDB y arranque del servidor
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Conectado a MongoDB")
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error("Error conectando a MongoDB:", error.message)
  })