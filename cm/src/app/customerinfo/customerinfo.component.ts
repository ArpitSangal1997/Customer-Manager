import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-customerinfo',
  templateUrl: './customerinfo.component.html',
  styleUrls: ['./customerinfo.component.css']
})
export class CustomerinfoComponent implements OnInit {
 show:Boolean=false
 show1:Boolean=false
 userno:any
 list1:any=[]
 list2:any=[]
 grand="Grand Total"
 p1:any
 r="Remove"
  constructor(private _Activatedroute:ActivatedRoute) { }

  ngOnInit(): void {

    this._Activatedroute.paramMap.subscribe(params => { 
      this.userno = params.get('userno'); 
      const p:any = localStorage.getItem('list')
      this.list1= JSON.parse(p);
      this.list2= this.list1[this.userno]
    })

  }
  edit(){

    this.show=true;
    this.show1 =false;
  }
  order(){
    if(this.list2.order!=null){
      this.show1 = true
    }
    this.show = false
  }
  getTotal(order:any){
    let p=0
      if(order.length){
        order.forEach((ele:any) => {
          p = p + ele.price
        });
      }
      this.p1=p
      return this.p1
     } 
   remove(ind: any){
   this.list2.order.splice(ind,1)
   localStorage.setItem('list' , JSON.stringify(this.list1)) 
   let p=0
      if(this.list2.order.length){
        this.list2.order.forEach((ele:any) => {
          p = p + ele?.price
        });
      }
      this.p1=p
      return this.p1
   }

}
