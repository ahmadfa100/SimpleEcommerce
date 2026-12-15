import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../Services/cart-service';
import { ProductService } from '../Services/product-service';
import { Product } from '../model/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
})
export class ProductDetails {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cart = inject(CartService);

  get product() {
    return this.productService.getProductById(this.route.snapshot.paramMap.get('id') || '');
  }

  get category() {
    return this.productService.categories.find(
      (category) => category.id === this.product?.categoryId,
    );
  }

  addedProductId = '';

  addToCart(product: Product) {
    this.cart.add(product);
    this.addedProductId = product.id;
  }
}
