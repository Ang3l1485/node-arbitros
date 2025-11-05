const spring = require('../services/springService');

// Controlador: recibe la solicitud (puerto 3000) y delega en el cliente externo
module.exports = {
	getById: async (req, res) => {
		const token = req.headers.authorization;
		try {
			const resp = await spring.getArbitroById(req.params.id, token);
			res.json(resp.data);
		} catch (err) {
			res
				.status(err.response?.status || 500)
				.json({ error: err.message, details: err.response?.data });
		}
	},

	getPartidos: async (req, res) => {
		const token = req.headers.authorization;
		try {
			const resp = await spring.getPartidosForArbitro(req.params.id, token);
			res.json(resp.data);
		} catch (err) {
			res
				.status(err.response?.status || 500)
				.json({ error: err.message, details: err.response?.data });
		}
	},

	getPagos: async (req, res) => {
		const token = req.headers.authorization;
		try {
			const resp = await spring.getPagosForArbitro(req.params.id, token);
			res.json(resp.data);
		} catch (err) {
			res
				.status(err.response?.status || 500)
				.json({ error: err.message, details: err.response?.data });
		}
	}
};
