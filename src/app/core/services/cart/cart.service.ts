import { HttpClient } from '@angular/common/http';
import { inject, Injectable, WritableSignal, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly httpClient = inject(HttpClient)
  numOfCartItem : WritableSignal<number>= signal(0)

  // add product to cart 
  addProductToCart(prodId: any): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/cart`,
      {
        productId: prodId
      }
    )
  }

  // get logged user cart
  getLoggedUserCart(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/api/v1/cart`)
  }

  // remove item from cart
  removeItemFromCart(itemId: any): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/cart/${itemId}`)
  }

  // clear cart
  clearCart(): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/cart`)
  }

  // Checkout Sessio
  checkoutSession(cartId:any , data:any): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,data)
  }

  // Get User Orders
  getUserOrders(userId:any): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/api/v1/orders/user/${userId}`)
  }

  // update item quantity
  updateItemQuantity(itemId: any, itemCount: any): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/api/v1/cart/${itemId}`,
      {
        count: itemCount
      }
    )
  }


}
