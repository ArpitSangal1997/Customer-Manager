import { Component, OnInit,} from '@angular/core';


@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
 
  addorder="Add Order"

  constructor() { }
  public customers:any=[]
  ngOnInit(): void {
    const p:any = localStorage.getItem('list')
    this.customers=JSON.parse(p)

   }
  
  getTotal(order:any){
  let p=0
    if(order.length){
      order.forEach((ele:any) => {
        p = p + ele.price
      });
    }
    return p;
   }
}
