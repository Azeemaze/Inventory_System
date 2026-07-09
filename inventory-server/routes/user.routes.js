const router = require('express').Router();

const userController = require('../controllers/user.controller');

router.post('/register', userController.registerUser);
router.get('/getUsers', userController.getUsers);

module.exports = router;
