"use strict";
exports.__esModule = true;
exports.routes = void 0;
var catalog_1 = require("./catalog/catalog");
var cart_1 = require("./cart/cart");
exports.routes = [
    { path: '', redirectTo: '/catalog', pathMatch: 'full' },
    { path: 'catalog', component: catalog_1.Catalog },
    { path: 'cart', component: cart_1.Cart },
];
