const resourceController = require('../controllers/resourceController');

function resourceRoutes(req, res, path) {
    const parts = path.split('/').filter(Boolean);

    if (req.method === 'GET' && path === '/api/resources') {
        resourceController.listResources(req, res);
        return true;
    }

    if (req.method === 'POST' && path === '/api/resources') {
        resourceController.addResource(req, res);
        return true;
    }

    if (req.method === 'PUT' && parts[1] === 'resources' && parts.length === 3) {
        resourceController.updateResource(req, res, parts[2]);
        return true;
    }

    if (req.method === 'DELETE' && parts[1] === 'resources' && parts.length === 3) {
        resourceController.deleteResource(req, res, parts[2]);
        return true;
    }

    if (req.method === 'POST' && parts[1] === 'resources' && parts[3] === 'services' && parts.length === 4) {
        resourceController.addServiceToResource(req, res, parts[2]);
        return true;
    }

    return false;
}

module.exports = resourceRoutes;
