import { provideHttpClient } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { ProductDetails } from './product-details/product-details';
import { Products } from './products/products';

@NgModule({
  declarations: [App, Cart, Checkout, ProductDetails, Products],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
