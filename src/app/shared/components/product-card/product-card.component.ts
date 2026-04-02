import { CurrencyPipe} from '@angular/common';
import { Iproduct } from './../../../core/models/Iproduct/iproduct.interface';
import { Component, inject, input, InputSignal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
private readonly cartService = inject(CartService)
private readonly wishlistService = inject(WishlistService)
private readonly toastr = inject(ToastrService);
data : InputSignal<Iproduct> = input.required<Iproduct>()

stars: number[] = [1,2,3,4,5];
ratingAverage: number = 0;

ngOnInit(){
  this.ratingAverage = this.data().ratingsAverage
}

getStarType(star: number): string {
  if (this.ratingAverage >= star) {
    return 'full';
  } 
  else if (this.ratingAverage >= star - 0.5) {
    return 'half';
  } 
  else {
    return 'empty';
  }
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

  addProductToWishList(id:any){
    this.wishlistService.addProductToWishList(id).subscribe({
      next: (res) => {
        console.log(res);
        this.toastr.success(res.message,'Fresh Cart')
        this.wishlistService.wishlistNum.set(res.count)
        
      },
      error: (err) => {
        console.log(err);
      }
    });
  }



}
