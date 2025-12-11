import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
 export class CustomerComponent implements OnInit {
  
  showCard : boolean = false
  showList : boolean = false
  showCustmers : boolean = false
  constructor(private _Activatedroute:ActivatedRoute) { }

  ngOnInit(): void { 
    
      
  }

 }

