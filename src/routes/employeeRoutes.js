const express = require('express');

const router = express.Router();

const {
    registerEmployee,
    getAllEmployees,
    loginEmployee,
    deleteEmployee,
    updateEmployee
} = require('../controllers/employeeController');


// Register API
router.post('/register', registerEmployee);


// Login API
router.post('/login', loginEmployee);


// Get All Employees API
router.get('/', getAllEmployees);


// Delete API
router.delete('/:id', deleteEmployee);


// Update API
router.put('/:id', updateEmployee);


module.exports = router;
