const userController = require('../controllers/userController');

function userRoutes(req, res, path) {
    if (req.method === 'GET' && path === '/api/users') {
        userController.listUsers(req, res);
        return true;
    }

    if (req.method === 'POST' && path === '/api/users') {
        userController.createUser(req, res);
        return true;
    }

    return false;
}

module.exports = userRoutes;
