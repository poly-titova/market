'use strict';

const express = require(`express`);
const path = require(`path`);
const mainRoutes = require(`./routes/main-routes`);
const catalogRoutes = require(`./routes/catalog-routes`);
const stockRoutes = require(`./routes/stock-routes`);
const contactsRoutes = require(`./routes/contacts-routes`);
const favoritesRoutes = require(`./routes/favorites-routes`);
const cartRoutes = require(`./routes/cart-routes`);

const DEFAULT_PORT = 8080;
const PUBLIC_DIR = `public`;

const app = express();

app.use(`/`, mainRoutes);
app.use(`/catalog`, catalogRoutes);
app.use(`/stock`, stockRoutes);
app.use(`/contacts`, contactsRoutes);
app.use(`/favorites`, favoritesRoutes);
app.use(`/cart`, cartRoutes);

app.use(express.static(path.resolve(__dirname, PUBLIC_DIR)));

app.set(`views`, path.resolve(__dirname, `templates`));
app.set(`view engine`, `pug`);


app.listen(DEFAULT_PORT);
console.info(`Ожидаю соединений на ${DEFAULT_PORT}`);
