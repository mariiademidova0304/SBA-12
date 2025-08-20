require('dotenv').config();
const express = require('express');
const app = express();
const movieRoutes = require('./routes/movieRoutes.js')

app.use('/api', movieRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})