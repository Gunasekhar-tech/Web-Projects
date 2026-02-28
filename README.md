Project Overview

MegaStore is a dynamic E-Commerce frontend built with HTML, CSS, and JavaScript.
It fetches product data from a REST API and displays them in a responsive product grid. Users can search, filter, and add products to a cart that persists using LocalStorage. The design is clean, modern, and inspired by popular online stores like Amazon.

Features

✅ Responsive grid layout for products

✅ Dynamic product loading from API (fetch)

✅ Search functionality by product name

✅ Category filtering with dropdown

✅ Cart sidebar with add/remove/update functionality

✅ Cart persistence using LocalStorage

✅ Product rating display

✅ Total price calculation

Technologies Used

HTML5 – Semantic markup for structure

CSS3 – Styling, grid layout, responsive design

JavaScript (ES6) – Dynamic rendering, cart logic, API fetch

LocalStorage – Persistent cart data

DummyJSON API – Sample product data

Project Structure
MegaStore/
│
├── index.html          # Main HTML file
├── style.css           # CSS styling
├── script.js           # JavaScript logic
├── README.md           # Project documentation
└── assets/             # Optional images/icons
Getting Started
Clone the repository
git clone https://github.com/yourusername/MegaStore.git
cd MegaStore
Open in Browser

Open index.html in your favorite browser

No server setup required (works locally)

How It Works

Product Loading:

On page load, products are fetched from DummyJSON API using fetch.

Search & Filter:

Users can type in the search box or select a category to filter displayed products.

Add to Cart:

Clicking "Add to Cart" updates the cart sidebar.

Quantity increases if the product is already in the cart.

Cart Persistence:

Cart is saved in LocalStorage, so it stays even after refreshing the page.

Total Calculation:

Total price is automatically updated when products are added or removed.

Future Enhancements

Pagination or infinite scrolling for large product lists

Product detail page with more info

Backend integration for full-stack E-Commerce

User authentication and order management
