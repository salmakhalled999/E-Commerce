import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products/products.service';
import { CurrencyPipe } from '@angular/common';
import { Iproduct } from '../../core/models/Iproduct/iproduct.interface';
import { CartService } from '../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly productsService = inject(ProductsService)
  private readonly cartService = inject(CartService)
  private readonly toastr = inject(ToastrService);
  productId : WritableSignal<string|null> = signal('')
  prodData : WritableSignal<Iproduct> = signal({} as Iproduct)

ngOnInit(): void {
  this.getProductIdFromRoute()
}

  getProductIdFromRoute(){
    this.activatedRoute.paramMap.subscribe((url)=>{
      if(url.get('id')){
        this.productId.set(url.get('id'))
        this.getSpecificProduct()
      }
    })
  }

  getSpecificProduct(){
    this.productsService.getSpecificProduct(this.productId()).subscribe({
      next:(res)=>{
        console.log(res)
        this.prodData.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  // send prodId after click on specific product
addProductToCart(id:any){
  this.cartService.addProductToCart(id).subscribe({
    next: (res) => {
      console.log(res);
      this.toastr.success(res.message,'Fresh Cart')
      this.cartService.numOfCartItem.set(res.numOfCartItems)
    },
    error: (err) => {
      console.log(err);
    }
  });
}

}
