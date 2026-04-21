const express = require('express');
const app = express();
const puerto = 3000;

// Datos del paciente (variables)
const paciente = {
    nombre: "Pichin God",
    edad: 19,
    diagnostico: "Down Asintomático",
    estado: "Crítico (UCI)"
};

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Registro de Pacientes</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #eef2f7;
                    padding: 40px;
                }

                .contenedor {
                    background-color: white;
                    max-width: 500px;
                    margin: auto;
                    padding: 25px;
                    border-radius: 10px;
                    border: 1px solid #ccc;
                }

                h1 {
                    text-align: center;
                    color: #2c3e50;
                    margin-bottom: 10px;
                }

                h2 {
                    text-align: center;
                    color: #27ae60;
                    font-size: 18px;
                    margin-bottom: 25px;
                }

                .fila {
                    margin-bottom: 15px;
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                .label {
                    font-weight: bold;
                    color: #333;
                }

                .valor {
                    color: #555;
                }
            </style>
        </head>

        <body>

            <div class="contenedor">
                <h1>Sistema de Registro de Pacientes</h1>
                <h2>Funcionando Correctamente</h2>

                <div class="fila">
                    <span class="label">Nombre:</span>
                    <span class="valor">${paciente.nombre}</span>
                </div>

                <div class="fila">
                    <span class="label">Edad:</span>
                    <span class="valor">${paciente.edad} años</span>
                </div>

                <div class="fila">
                    <span class="label">Diagnóstico:</span>
                    <span class="valor">${paciente.diagnostico}</span>
                </div>

                <div class="fila">
                    <span class="label">Estado:</span>
                    <span class="valor">${paciente.estado}</span>
                </div>
            </div>

        </body>
        </html>
    `);
});

app.listen(puerto, () => {
    console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
});