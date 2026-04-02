import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private readonly httpClient = inject(HttpClient)
  wishlistNum : WritableSignal<number>  = signal(0)


  // Add product to wishlist
  addProductToWishList(prodId : any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}/api/v1/wishlist`,{
      productId : prodId
    })
  }

  // Get logged user wishlist
    getLoggedUserWishList():Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/wishlist`)
  }

  // Remove product from wishlist
  removeProductFromWishlist(itemId:any):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/wishlist/${itemId}`)
  }

}
