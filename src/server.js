const express = require('express');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();

app.use(express.json());

app.use('/api', pedidoRoutes);

const PORT = 3000;

//função que mantem o servidor ligado
app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
});