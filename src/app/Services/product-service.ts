import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category } from '../model/category';
import { Product } from '../model/product';

@Injectable({ providedIn: 'root' })
export class ProductService {

  http = inject(HttpClient);

  api = "https://6b20fb9a8adfc6ddf4fc1cca.mockapi.io";

  getProducts() {
    return this.http.get<Product[]>(this.api + "/Product");
  }

  getCategories() {
    return this.http.get<Category[]>(this.api + "/Category");
  }

  getProductById(id: string) {
    return this.http.get<Product>(this.api + "/Product/" + id);
  }

  getPrice(product: Product) {
    const discountAmount = product.price * product.discount / 100;
    return product.price - discountAmount;
  }
}
