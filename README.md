# ShopIQ — E-Commerce Store with AI Chatbot

A full-stack fashion e-commerce web application with an AI-powered chatbot for product recommendations and customer support.

## Features

- 🛍 **Product Catalog** — 16+ fashion products with categories, filters, and sorting
- 🤖 **AI Chatbot** — Powered by Claude API for product recommendations + customer support
- 🛒 **Shopping Cart** — Add/remove items, quantity control, free delivery threshold
- 🔍 **Search & Filter** — Real-time search, category filters, sort by price/rating
- 📱 **Responsive Design** — Works on mobile and desktop

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **AI:** Anthropic Claude API (claude-sonnet)
- **Deployment:** Can be hosted on Railway, Render, or any Node.js host

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/shopiq-ecommerce.git
cd shopiq-ecommerce
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
```
Open `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_key_here
```
Get your API key from [console.anthropic.com](https://console.anthropic.com)

### 4. Run the server
```bash
npm start
```

Visit `http://localhost:3000`

## Project Structure

```
shopiq-ecommerce/
├── server.js           # Express server + API routes
├── data/
│   └── products.js     # Product catalog
├── public/
│   ├── index.html      # Main HTML
│   ├── css/style.css   # Styles
│   └── js/app.js       # Frontend JavaScript
├── .env.example        # Environment variables template
└── package.json
```

## AI Chatbot

The chatbot uses the Anthropic Claude API and can:
- Recommend products based on user descriptions
- Answer questions about shipping, returns, and payments
- Provide clickable product cards inline in the chat

## Developer

**Muqaddas Tariq** — Full Stack Web Developer  
📧 chmuqaddas11030@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/muqaddas-tariq)
