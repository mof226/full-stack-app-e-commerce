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

// use your orders_lehighID table to store the orders placed


app.listen(app.get('port'), () => {
    console.log('App is running at http://localhost:%d in %s mode', app.get('port'), app.get('env'));
    console.log('  Press CTRL-C to stop\n');
  });
  