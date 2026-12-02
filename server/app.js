import express from 'express'

const app = express()

const PORT = process.env.PORT ?? 8080

app.use(express.json())

import session from 'express-session'

 app.use(session({
   secret: process.env.SESSION_SECRET,
   resave: false,
   saveUninitialized: false,
   cookie: { secure: false }
 }))

import authRouter from './routers/authRouter.js'
app.use(authRouter)

app.listen (PORT, (error) => {
    if (error) {
        console.log("Error starting the server", error)
        return
    }
    console.log("Server is running on port ", PORT)
})
