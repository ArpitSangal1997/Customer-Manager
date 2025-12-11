import { Component, Input, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-addorder',
  templateUrl: './addorder.component.html',
  styleUrls: ['./addorder.component.css']
})
export class AddorderComponent implements  OnInit{
  id:any
  cust:any
  packagesArray: any= [
    {
      'category': 'FootBall', 'price' : 5000, 'rating' : 12155
    },
    {
      'category': 'BaseBall', 'price' : 6000, 'rating' : 32215
    },
    {
      'category': 'BasketBall', 'price' :4000, 'rating' : 85225
    },
    {
      'category': 'CircketBall', 'price' :8000, 'rating' : 18653
    },
    {
      'category': 'FooseBall', 'price' :10000 ,'rating' : 1653020
    },
  ]
 
  constructor(private _Activatedroute:ActivatedRoute ) { }

  ngOnInit(): void {
    this._Activatedroute.paramMap.subscribe(params => { 
      this.id = params.get('id'); 
    
  })
 }
 add(order:any){
     const p:any = localStorage.getItem('list')
     this.cust = JSON.parse(p);
     this.cust[this.id]?.order.push(order);
     localStorage.setItem('list' , JSON.stringify(this.cust))
     alert("Conguratulations your order has been placed Successfully")
    
   }
}