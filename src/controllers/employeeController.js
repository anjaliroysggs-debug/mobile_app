const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// Register Employee API
const registerEmployee = (req, res) => {

    // Request body data
    const { name, email, password, designation } = req.body;

    // Password hash karna
    const hashedPassword = bcrypt.hashSync(password, 10);

    // SQL query
    const sql = `
        INSERT INTO employees(name, email, password, designation)
        VALUES (?, ?, ?, ?)
    `;

    // Execute query
    db.query(
        sql,

        // Hashed password save hoga
        [name, email, hashedPassword, designation],

        (err, result) => {

            // Error handling
            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: 'Database Error'
                });
            }

            // Success response
            res.status(201).json({
                message: 'Employee Registered Successfully'
            });

        }
    );
};


module.exports = {
    registerEmployee
};

// Get All Employees API
const getAllEmployees = (req, res) => {

    // SQL query
    const sql = 'SELECT * FROM employees';

    // Query execute
    db.query(sql, (err, result) => {

        // Error handling
        if (err) {

            console.log(err);

            return res.status(500).json({
                message: 'Database Error'
            });
        }

        // Send employee data
        res.status(200).json(result);

    });

};



// Employee Login API
const loginEmployee = (req, res) => {

    // Request body data
    const { email, password } = req.body;

    // SQL query
    const sql = `
        SELECT * FROM employees
        WHERE email = ?
    `;

    // Execute query
    db.query(sql, [email], (err, result) => {

        // Error handling
        if (err) {

            console.log(err);

            return res.status(500).json({
                message: 'Database Error'
            });
        }

        // Employee not found
        if (result.length === 0) {

            return res.status(401).json({
                message: 'Employee Not Found'
            });
        }

        // Employee data
        const employee = result[0];

        // Compare password
        const isPasswordMatch = bcrypt.compareSync(
            password,
            employee.password
        );

        // Invalid password
        if (!isPasswordMatch) {

            return res.status(401).json({
                message: 'Invalid Password'
            });
        }

        // JWT token generate
        const token = jwt.sign(
            {
                id: employee.id,
                email: employee.email
            },
            process.env.JWT_SECRET || 'mySecretKey',
            {
                expiresIn: '1d'
            }
        );

        // Success response
        res.status(200).json({
            message: 'Login Successful',

            token,

            employee
        });

    });

};

// Delete Employee API
const deleteEmployee = (req, res) => {

    // URL se employee id lena
    const { id } = req.params;

    // SQL query
    const sql = `
        DELETE FROM employees
        WHERE id = ?
    `;

    // Execute query
    db.query(sql, [id], (err, result) => {

        // Error handling
        if (err) {

            console.log(err);

            return res.status(500).json({
                message: 'Database Error'
            });
        }

        // Success response
        res.status(200).json({
            message: 'Employee Deleted Successfully'
        });

    });

};


// Update Employee API
const updateEmployee = (req, res) => {

    // URL se id lena
    const { id } = req.params;

    // Body se updated data lena
    const { name, email, designation } = req.body;

    // SQL query
    const sql = `
        UPDATE employees
        SET name = ?, email = ?, designation = ?
        WHERE id = ?
    `;

    // Query execute
    db.query(
        sql,
        [name, email, designation, id],
        (err, result) => {

            // Error handling
            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: 'Database Error'
                });
            }

            // Success response
            res.status(200).json({
                message: 'Employee Updated Successfully'
            });

        }
    );
};















module.exports = {
    registerEmployee,
    getAllEmployees,
    loginEmployee,
    deleteEmployee,
    updateEmployee
};
