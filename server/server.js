import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectdb from './config/mongodb.js'
import { clerkWebhooks } from './controllers/webhooks.js'

const app=express()

await connectdb()

app.use(cors())

app.get('/',(req,res)=>res.send('API Working'))

app.post('/clerk',express.json(),clerkWebhooks)

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{console.log(`Server is listen on ${PORT}`)})