const billController = require('../controllers/billController');

function billRoutes(req, res, path) {
    const parts = path.split('/').filter(Boolean);

    if (req.method === 'GET' && path === '/api/bills') {
        billController.listBills(req, res);
        return true;
    }

    if (req.method === 'GET' && parts[1] === 'bills' && parts.length === 3) {
        billController.getBill(req, res, parts[2]);
        return true;
    }

    return false;
}

module.exports = billRoutes;
