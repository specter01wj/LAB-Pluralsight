"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ProductDetails = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var ProductDetails = /** @class */ (function () {
    function ProductDetails() {
        this.product = core_1.input.required();
        this.availableInventory = core_1.signal(3);
    }
    ProductDetails.prototype.getImageUrl = function (product) {
        return '/images/robot-parts/' + product.imageName;
    };
    ProductDetails.prototype.addToCart = function (event) {
        var _this = this;
        setTimeout(function () { return _this.availableInventory.update(function (p) { return p - 1; }); }, 1000);
        console.log(event);
    };
    ProductDetails = __decorate([
        core_1.Component({
            selector: 'app-product-details',
            imports: [common_1.CurrencyPipe],
            templateUrl: './product-details.html',
            styleUrl: './product-details.scss'
        })
    ], ProductDetails);
    return ProductDetails;
}());
exports.ProductDetails = ProductDetails;
