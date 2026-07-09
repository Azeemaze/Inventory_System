require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { connectDB } = require('./config/couchbase');

const app = express();

app.use(cors({
  origin: 'http://localhost:4200'
}));

app.use(express.json());

connectDB();

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/users', require('./routes/user.routes'));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});