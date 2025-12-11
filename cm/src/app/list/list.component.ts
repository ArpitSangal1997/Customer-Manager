
import { Component, OnInit,} from '@angular/core';


@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit{
   addorder="View Order"
  
   constructor() { }

   public customers:any=[]

   ngOnInit(): void{

   const p:any = localStorage.getItem('list')
   this.customers = JSON.parse(p)
  
   } 

   remove(ind: any){
   
    this.customers.forEach((value: any,index: any)=>{
      
       if(index==ind){
      
        this.customers.splice(index,1);
     
        console.clear()
      
        localStorage.setItem('list' ,JSON.stringify(this.customers));
       }
    });

  }
 
  
}