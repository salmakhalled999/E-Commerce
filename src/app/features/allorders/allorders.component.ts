import { Iorder } from './../../core/models/iorder/iorder.interface';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CartService } from '../../core/services/cart/cart.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-allorders',
  imports: [],
  templateUrl: './allorders.component.html',
  styleUrl: './allorders.component.css',
})
export class AllordersComponent implements OnInit {
  private readonly cartService = inject(CartService)
  orderList : WritableSignal<Iorder[]> = signal([])
  userId: string|null = null

  ngOnInit(): void {
    this.decodeToken()
    this.userOrders()
  }

  decodeToken() {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded: any = jwtDecode(token);
      console.log(decoded);

      this.userId = decoded.id;
    }
  }

  userOrders() {
    this.cartService.getUserOrders(this.userId).subscribe({
      next: (res) => {
        console.log(res);
        this.orderList.set(res)

      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}
