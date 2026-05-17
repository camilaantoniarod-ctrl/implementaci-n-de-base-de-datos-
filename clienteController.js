const db = require('../config/db');

exports.obtenerClientes = (req, res) => {
    const sql = 'SELECT * FROM clientes';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

exports.obtenerCliente = (req, res) => {
    const { id } = req.params;

    const sql = 'SELECT * FROM clientes WHERE id = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (results.length === 0) {
            return res.status(404).json({
                mensaje: 'Cliente no encontrado'
            });
        }

        res.json(results[0]);
    });
};

exports.crearCliente = (req, res) => {
    const { nombre, email, telefono } = req.body;

    const sql = `
        INSERT INTO clientes(nombre, email, telefono)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [nombre, email, telefono], (err, results) => {

        if (err) {

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'El correo ya existe'
                });
            }

            return res.status(500).json(err);
        }

        res.status(201).json({
            mensaje: 'Cliente creado',
            id: results.insertId
        });
    });
};

exports.actualizarCliente = (req, res) => {

    const { id } = req.params;
    const { nombre, email, telefono } = req.body;

    const sql = `
        UPDATE clientes
        SET nombre = ?, email = ?, telefono = ?
        WHERE id= ?
    `;

    db.query(sql, [nombre, email, telefono, id], (err, results) => {

        if (err) {

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'El correo ya existe'
                });
            }

            return res.status(500).json(err);
        }

        res.json({
            mensaje: 'Cliente actualizado'
        });
    });
};

exports.eliminarCliente = (req, res) => {

    const { id } = req.params;

    const sql = 'DELETE FROM clientes WHERE id = ?';

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: 'Cliente eliminado'
        });
    });
};