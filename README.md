[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/80KZzEtR)
# CSE264 Project 10: Building an E-Commerce Site
## Due: Monday, December 01, 2025 at 11:59 PM
## Add your full name and Lehigh email address to this README!

Monica Fornaszewski- mof226@lehigh.edu

Build a simplified e-commerce web application using React, Express, and PostgreSQL. This project will implement core shopping functionality, including product listings, product details, a shopping cart, and a simulated checkout process.  Feel free to use the [Material UI Component Library](https://mui.com/material-ui/) and the [Material React Table](https://www.material-react-table.com/) library.

### Project Requirements
Your e-commerce application should have/do the following:

* Product Catalog
    * Display a list of all products retrieved from the database
    * Each product should include: name, price, description, and image
    * Products should be fetched via an API route
* Product Details Page
    * When a user clicks a product, navigate to a dynamic route (i.e. `/products/:product`)
    * Show full product details including name, price, and description
* Cart Functionality
    * Users can add products to a shopping cart
    * Users can view the cart, showing name, price, quantity, and subtotal
    * Users should be able to remove items and update quantities
    * Store cart data using React state (i.e. context, reducer, other state management tool)
* Checkout
    * Create a simple checkout page
    * Collect the users information, name, email, address, via a form or similar
    * When submitted, combine the form and cart data (in the form of a JSONB) to send a POST request 
    * Store order data in the database orders table
* Styling and UX
  * Form should validate all required fields
  * Additional styling and animations for better user experience


### Installation and Running the Project

#### Client
This project uses React + Vite template with React Router which provides a minimal setup to get React working in Vite with HMR and some ESLint rules and page routing set up.

You must have node.js running on your machine. Once you have cloned this project you can run `npm install` to install all the packages for this project. Then running `npm run dev` will run the dev version of this code, which will run this project on localhost:5173 (or at the location specified in the console).

#### Server

You must have node.js running on your machine. Once you have cloned this project you can run `npm install` to install all the packages for this project. Then running `npm run dev` will run the dev version of this code, which will run this project with nodemon. Nodemon auto-restarts the node server every time you make a change to a file. This is very helpful when you are writing and testing code.

##### .env and Postgres Installation

A Postgres instance has been provided to you. Your username for the database is your 6 character alphanumeric lehigh id. Your password for the database is your 6 character alphanumeric lehigh id followed by '_lehigh'.

You will need to create a .env from the .env.example You can do this by running this line of code in your terminal 

`cp .env.example .env`

Then store your Database credentials in your .env file.

**Note: Never EVER push private information (like credentials) to a Git Repo. We use .env to store this connection information and ensure that git (using .gitignore) never pushes this private information in the repo. Never ever store real credentials in .env.example or anywhere that is not .env as you may push these changes to your git repo.**


### Grading
* **Product List Display** -- **15 points** -- List all products from the DB using API routes
* **Product Detail Page** -- **15 points** -- Dynamic route correctly shows detailed product view
* **Cart State Management** -- **15 points** -- Cart works with add/remove/update functionality
* **Checkout Form** -- **15 points** -- Accepts users data and validates inputs
* **Order Submission** -- **15 points** -- Sends cart and form data to API and stores in DB
* **API Routes** -- **5 points** -- Well-structured GET and POST routes for products and orders
* **UI/UX & Styling** -- **10 points** -- Layout is clean, readable, and responsive
* **Overall Functionality** -- **10 points** -- The Applications works as intended without any major bugs.

**If code doesn't run/compile you can get no more than a 60. But please write comments and a README to explain what you were trying to do.**

