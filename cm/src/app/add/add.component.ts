import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ListComponent } from '../list/list.component';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {
  customerForm = new FormGroup({
    customername: new FormControl(''),
    gender: new FormControl(''),
    companyname: new FormControl(''),
    companyaddress:new FormControl(''),
  });
  list1:any=[]
  list: any=[]
  userno:any
  list2:any=[]
  edit:Boolean=false
  constructor(private _Activatedroute:ActivatedRoute) { }
 
  ngOnInit(): void{
    this._Activatedroute.paramMap.subscribe(params => { 
      this.userno = params.get('userno'); 
      if(this.userno!=null){
       
        this.edit = true

      }
      const p:any = localStorage.getItem('list')
      this.list1= JSON.parse(p);
      this.list2= this.list1[this.userno]
      this.customerForm = new FormGroup({
        customername: new FormControl(this.list2?.customerName),
        gender: new FormControl(this.list2?.gender),
        companyname: new FormControl(this.list2?.companyName),
        companyaddress:new FormControl(this.list2?.companyAddress),
      });
      })

  }
  submit(){
  
    if(this.userno==null){
     let customer={
      customerName:this.customerForm.value.customername,
      gender:this.customerForm.value.gender,
      companyName:this.customerForm.value.companyname,
      companyAddress:this.customerForm.value.companyaddress,
      order:[]
    }
    const data:any =localStorage.getItem('list');
    let list = JSON.parse(data);
    list.push(customer)
    localStorage.setItem('list', JSON.stringify(list));
   
     }
   
    else{
    
      let customer = {
        customerName:this.customerForm.value.customername,
        gender:this.customerForm.value.gender,
        companyName:this.customerForm.value.companyname,
        companyAddress:this.customerForm.value.companyaddress,
        order:[]
      }
      const data:any =localStorage.getItem('list');
      let list = JSON.parse(data);
      list[this.userno] = customer
      localStorage.setItem('list', JSON.stringify(list));
    } 
  }
}