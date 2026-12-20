const usageController = require('../controllers/usageController');

function usageRoutes(req, res, path, query) {
    const parts = path.split('/').filter(Boolean);

    if (req.method === 'GET' && path === '/api/sessions') {
        usageController.listSessions(req, res, query.get('status'));
        return true;
    }

    if (req.method === 'POST' && path === '/api/usage/start') {
        usageController.startUsage(req, res);
        return true;
    }

    if (req.method === 'POST' && parts[1] === 'usage' && parts[3] === 'stop' && parts.length === 4) {
        usageController.stopUsage(req, res, parts[2]);
        return true;
    }

    return false;
}

module.exports = usageRoutes;
