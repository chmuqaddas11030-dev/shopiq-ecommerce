const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const Groq = require('groq-sdk');

const products = require('./data/products');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Products API ─────────────────────────────────────────
app.get('/api/products', (req, res) => {
  const { category, search, sort } = req.query;
  let result = [...products];

  if (category && category !== 'all') {
    result = result.filter(p => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q)) ||
      p.category.includes(q)
    );
  }

  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// ── AI Chatbot Route (Groq) ───────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  const productCatalog = products.map(p =>
    `ID:${p.id} | ${p.name} | Category:${p.category} | Price:Rs.${p.price} | Rating:${p.rating}/5 | Tags:${p.tags.join(',')}`
  ).join('\n');

  const systemPrompt = `You are ShopIQ Assistant — a smart, friendly AI for ShopIQ, a Pakistani fashion e-commerce store.

PRODUCT CATALOG:
${productCatalog}

YOUR ROLES:
1. PRODUCT RECOMMENDATIONS: When customers describe what they want, recommend 1-3 specific products by name with their IDs in this format: [PRODUCT:ID:Name] — this will create a clickable link.
2. CUSTOMER SUPPORT: Answer questions about shipping, returns, payments etc.

STORE POLICIES:
- Free delivery on orders above Rs.3000
- Standard delivery: 3-5 business days across Pakistan
- Returns accepted within 7 days (unused, original packaging)
- Payment: Cash on Delivery + Easypaisa + Bank Transfer
- Based in Pakistan, prices in PKR

PERSONALITY:
- Friendly, helpful, concise
- Mix light Urdu/English naturally (like "bilkul", "zaroor")
- Always try to recommend something relevant
- Keep responses short and helpful (max 3-4 lines + recommendations)

If someone greets you, greet back and ask what they're looking for.
Never make up products — only recommend from the catalog above.`;

  try {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...(history || []).map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content
      })),
      { role: 'user', content: message }
    ];

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: messages,
      max_tokens: 1024,
      temperature: 0.7
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI error: ' + err.message });
  }
});

// ── Catch-all: serve frontend ─────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 ShopIQ running at http://localhost:${PORT}\n`);
});