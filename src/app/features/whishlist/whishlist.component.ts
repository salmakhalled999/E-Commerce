import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Icart } from '../../core/models/icart/icart.interface';
import { CartService } from '../../core/services/cart/cart.service';
import { WishlistService } from '../../core/services/wishlist/wishlist.service';
import { Iproduct } from '../../core/models/Iproduct/iproduct.interface';
import { IwishList } from '../../core/models/Iwishlist/iwish-list.interface';

@Component({
  selector: 'app-whishlist',
  imports: [],
  templateUrl: './whishlist.component.html',
  styleUrl: './whishlist.component.css',
})
export class WhishlistComponent {
    private readonly wishlistService = inject(WishlistService)
    wishListDetails : WritableSignal<IwishList> = signal({} as IwishList)
    productDetails : WritableSignal<Iproduct> = signal({} as Iproduct)

  ngOnInit(): void {
    this.getLoggedUserWishList()
  }

  getLoggedUserWishList(){
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        console.log(res);
        this.wishListDetails.set(res)
        
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  removeProductFromWishlist(id:any){
    this.wishlistService.removeProductFromWishlist(id).subscribe({
      next: (res) => {
        console.log(res);
        // this.cartDetails.set(res)
        // this.wishlistService.numOfCartItem.set(res.numOfCartItems)
      },
      error: (err) => {
        console.log(err);
      }
    });
  }



}
