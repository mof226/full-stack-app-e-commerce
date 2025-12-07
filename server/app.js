import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import { query } from './db/postgres.js';

// create the app
const app = express()
// it's nice to set the port number so it's always the same
app.set('port', process.env.PORT || 3000);
// set up some middleware to handle processing body requests
app.use(express.json())
// set up some midlleware to handle cors
app.use(cors())

// base route
app.get('/', (_req, res) => {
    res.send("Welcome to the Shopping API!!!")
})


app.get('/up', (_req, res) => {
  res.json({status: 'up'})
})

app.get('/products', (req, res) => {
  try {
    const qs = `SELECT * FROM products`
    query(qs).then(data => {res.json(data.rows)})
  } catch (error) {
    console.log(error)
    res.send(error)
  }
})

// Get single product
app.get('/products/:id', (req, res) => {
  try {
    const { id } = req.params
    const qs = `SELECT * FROM products WHERE id = $1`
    query(qs, [id]).then(data => {res.json(data.rows[0])})
  } catch (error) {
    console.log(error)
    res.send(error)
  }
})

// use your orders_lehighID table to store the orders placed

// Create order
app.post('/orders', (req, res) => {
  try {
    const { customer_name, email, address, items } = req.body
    const qs = `INSERT INTO orders_mof226 (customer_name, email, address, items) VALUES ($1, $2, $3, $4) RETURNING id`
    query(qs, [customer_name, email, address, JSON.stringify(items)]).then(data => {
      res.json({ success: true, order_id: data.rows[0].id })
    })
  } catch (error) {
    console.log(error)
    res.send(error)
  }
})

app.listen(app.get('port'), () => {
    console.log('App is running at http://localhost:%d in %s mode', app.get('port'), app.get('env'));
    console.log('  Press CTRL-C to stop\n');
  });
  