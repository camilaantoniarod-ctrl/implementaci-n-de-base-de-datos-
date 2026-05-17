const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const clienteRoutes = require('./routes/clienteRoutes');

app.use('/api', clienteRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});