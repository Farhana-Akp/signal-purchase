import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signalcomponent',
  standalone:true,
  imports: [CurrencyPipe],
  templateUrl: './signalcomponent.html',
  styleUrl: './signalcomponent.css',
})
export class Signalcomponent {

price=signal(130);
quantity=signal(1);

total=computed(()=>this.price()*this.quantity());

qnt():void{

  this.quantity.update(value=>value+1);
}
}
