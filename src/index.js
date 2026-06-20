const express = require('express');
const cors = require('cors');
const router = require('./route');

const app = express();
const PORT = 4000;

app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://hub-spot-reporting-dashboard-e13jcpbu8-abegams-projects.vercel.app',
    ],
  }),
);

app.use(express.json());
app.use('/api', router);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
