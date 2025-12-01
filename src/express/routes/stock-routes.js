'use strict';

const {Router} = require(`express`);
const stockRouter = new Router();

stockRouter.get(`/`, (req, res) => res.render(`stock`));

module.exports = stockRouter;