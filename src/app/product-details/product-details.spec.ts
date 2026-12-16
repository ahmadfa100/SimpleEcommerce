import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, RouterModule } from '@angular/router';
import { ProductDetails } from './product-details';

describe('ProductDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [ProductDetails],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: convertToParamMap({ id: '1' }) } },
        },
      ],
    }).compileComponents();
  });

  it('should show the requested product', async () => {
    const fixture = TestBed.createComponent(ProductDetails);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const api = fixture.componentInstance.productService.api;
    http.expectOne(api + '/Product/1').flush({
      id: '1',
      name: 'Ballpoint Pen',
      price: 0.75,
      categoryId: '1',
      description: 'Blue pen',
      color: 'Blue',
      discount: 10,
      isAvailable: true,
    });
    await fixture.whenStable();
    http.expectOne(api + '/Category').flush([{ id: '1', name: 'Writing Supplies' }]);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h1')?.textContent).toContain('Ballpoint Pen');
    expect(page.textContent).toContain('Writing Supplies');
    expect(page.textContent).toContain('Before discount: 0.75 JOD');
    expect(page.textContent).toContain('After discount: 0.675 JOD');
    page.querySelector('button')?.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.cart.items[0]?.product.id).toBe('1');
    http.verify();
  });
});
