import express from 'express';

const app = express();
const port = 3002;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Bienvenido a mi servidor base con Express y TypeScript!');
});

app.get('/usuario/:id', (req, res) => {
    const { id } = req.params;
    res.send(`Usuario con ID: ${id}`);
});

app.get('/buscar', (req, res) => {
    const { nombre } = req.query;
    res.send(`Buscando usuario con nombre: ${nombre || 'No se proporcionó un nombre'}`);
});

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto:${port}`);
});