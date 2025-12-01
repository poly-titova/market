'use strict';

const {Router} = require(`express`);
const cartRouter = new Router();

cartRouter.get(`/`, (req, res) => res.render(`cart`));

module.exports = cartRouter;