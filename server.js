const express = require('express');
const cors = require('cors');
const path = require('path');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

const app = express();
const PORT = 5000;
const TOKEN = 'BAES';
const SERIAL_PORT = 'COM3'; // Cambia esto si tu Arduino está en otro puerto

let datos = [];

// SerialPort con configuración moderna
const port = new SerialPort({ path: SERIAL_PORT, baudRate: 9600 });
const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

// Al recibir datos del Arduino
parser.on('data', (line) => {
  try {
    const json = JSON.parse(line.trim());
    const registro = {
      ...json,
      timestamp: new Date().toISOString()
    };
    datos.push(registro);
    if (datos.length > 100) datos.shift();
    console.log('Dato recibido:', registro);
  } catch (err) {
    console.error('Error al parsear JSON:', err.message);
  }
});

// CORS + archivos estáticos
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Ruta de datos protegida por token
app.get('/datos', (req, res) => {
  if (req.query.token !== TOKEN) {
    return res.status(401).json({ error: 'Token incorrecto' });
  }
  res.json(datos);
});

// Escuchar en IPv6 localhost (::1)
app.listen(PORT, '::', () => {
  console.log(`Servidor corriendo en http://[::1]:${PORT}`);
});
