import express, { request, response } from 'express';
import connectToMongoDB from './services/database.config.js';
import product_router from './routes/product.route.js';
import dotenv from 'dotenv'


dotenv.config()

const app = express()

app.use(express.json())

connectToMongoDB()

app.use('/api/products', product_router)


app.listen(8080, () => {
    console.log('Servidor funcionando en puerto ' + 8080)
})



