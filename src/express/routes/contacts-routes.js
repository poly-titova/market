'use strict';

const {Router} = require(`express`);
const contactsRouter = new Router();

contactsRouter.get(`/`, (req, res) => res.render(`contacts`));

module.exports = contactsRouter;