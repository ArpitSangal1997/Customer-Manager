import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cardview',
  templateUrl: './cardview.component.html',
  styleUrls: ['./cardview.component.css']
})
export class CardviewComponent implements OnInit {
  order2="View Order"
  public customers:any=[]
  userno:any
  list1:any=[]
  list2:any=[]
  constructor(private _Activatedroute:ActivatedRoute) { }

  ngOnInit(): void {
  
   const p:any = localStorage.getItem('list')
   this.customers = JSON.parse(p)
   console.log(this.customers)

  }
  delete(no:any){
    this.customers.forEach((value: any,index: any)=>{
      
      if(index==no){
     
       this.customers.splice(index,1);
    
       console.clear()
     
       localStorage.setItem('list' ,JSON.stringify(this.customers));
      }
   });

  }
  
}

