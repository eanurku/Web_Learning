import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signal-basics',
  styleUrl: './signal-basics.css',
  templateUrl: './signal-basics.html',
})
export class SignalBasics {


  employeeName:string="anu kumar";
  employeeNumber=signal("32232322");
  isActive:WritableSignal<boolean>=signal(true);

  constructor() {
    setTimeout(() => {
      this.changeEmployeeNumber();
    }, 5000);

  
  }

  changeEmployeeNumber(){
    this.employeeNumber.set("12345678");
  }
  
}
