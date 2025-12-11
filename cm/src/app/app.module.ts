import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainComponent } from './navbar/main.component';
import { CustomerComponent } from './customer/customer.component';
import { OrderComponent } from './order/order.component';
import { AddComponent } from './add/add.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListComponent } from './list/list.component';
import { CardviewComponent } from './cardview/cardview.component';
import { CustomerinfoComponent } from './customerinfo/customerinfo.component';
import { AddorderComponent } from './addorder/addorder.component';




@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    CustomerComponent,
    OrderComponent,
    AddComponent,
    ListComponent,
    CardviewComponent,
    CustomerinfoComponent,
    AddorderComponent,
      
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
