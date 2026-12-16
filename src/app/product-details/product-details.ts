import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../Services/cart-service';
import { ProductService } from '../Services/product-service';
import { Category } from '../model/category';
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

  product = signal<Product | null>(null);
  categories = signal<Category[]>([]);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: product => this.product.set(product),
    });

    this.productService.getCategories().subscribe({
      next: categories => this.categories.set(categories),
    });
  }

  categoryName(id: string) {
    const category = this.categories().find(category => category.id === id);
    return category?.name || '';
  }
}
