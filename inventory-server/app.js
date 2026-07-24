require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./config/couchbase');

const app = express();

// app.use(cors({
//   origin: 'http://localhost:4200'
// }));
app.use(cors());

app.use(express.json());

connectDB();

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/users', require('./routes/user.routes'));

app.use(
  express.static(
    path.join(
      __dirname,
      '../inventory-system/dist/inventory-system/browser'
    )
  )
);

// app.get('/{*splat}', (req, res) => {
//   res.sendFile(
//     path.join(
//       __dirname,
//       '../inventory-system/dist/inventory-system/browser/index.html'
//     )
//   );
// });

app.use((req, res) => {
  res.sendFile(
    path.join(
      __dirname,
      '../inventory-system/dist/inventory-system/browser/index.html'
    )
  );
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});