const express = require('express');

const router = express.Router();

const {
    registerEmployee,
    getAllEmployees,
    loginEmployee,
    deleteEmployee,
    updateEmployee
} = require('../controllers/employeeController');


// Import authentication middleware
const verifyToken = require('../middleware/authMiddleware');


// Register API
router.post('/register', registerEmployee);


// Login API
router.post('/login', loginEmployee);


// Protected GET API
router.get('/', verifyToken, getAllEmployees);


// Delete API
router.delete('/:id', deleteEmployee);


// Update API
router.put('/:id', updateEmployee);


module.exports = router;