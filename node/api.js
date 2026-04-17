const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/candidates', require('./routes/candidates'));
app.use('/api/applications', require('./routes/applications'));

app.listen(3000, () => {
    console.log('Server running on port 3000');
});