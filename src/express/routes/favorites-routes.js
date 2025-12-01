'use strict';

const {Router} = require(`express`);
const favoritesRouter = new Router();

favoritesRouter.get(`/`, (req, res) => res.render(`favorites`));

module.exports = favoritesRouter;