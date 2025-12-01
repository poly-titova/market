'use strict';

const {Router} = require(`express`);
const catalogRouter = new Router();

catalogRouter.get(`/`, (req, res) => res.render(`catalog`));

module.exports = catalogRouter;