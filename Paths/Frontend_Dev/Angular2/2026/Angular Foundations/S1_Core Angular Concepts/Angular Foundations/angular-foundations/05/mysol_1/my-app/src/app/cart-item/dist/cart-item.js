"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CartItem = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var CartItem = /** @class */ (function () {
    function CartItem() {
        this.product = core_1.input.required();
    }
    CartItem.prototype.getImageUrl = function (product) {
        return '/images/robot-parts/' + product.imageName;
    };
    CartItem.prototype.removeFromCart = function () {
    };
    CartItem.prototype.getPriceClasses = function () {
        return { strikethrough: this.product().discount > 0 };
    };
    CartItem = __decorate([
        core_1.Component({
            selector: 'app-cart-item',
            imports: [common_1.CurrencyPipe, common_1.NgClass],
            templateUrl: './cart-item.html',
            styleUrl: './cart-item.scss'
        })
    ], CartItem);
    return CartItem;
}());
exports.CartItem = CartItem;
