"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Cart = void 0;
var core_1 = require("@angular/core");
var cart_item_1 = require("../cart-item/cart-item");
var products_json_1 = require("../products.json");
var Cart = /** @class */ (function () {
    function Cart() {
        this.cartItems = [products_json_1["default"][2], products_json_1["default"][4]];
    }
    Cart = __decorate([
        core_1.Component({
            selector: 'app-cart',
            imports: [cart_item_1.CartItem],
            templateUrl: './cart.html',
            styleUrl: './cart.scss'
        })
    ], Cart);
    return Cart;
}());
exports.Cart = Cart;
