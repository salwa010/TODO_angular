import { CommonModule } from '@angular/common';
import { Task } from '../model/task';
import { CrudService } from './../service/crud.service';
import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [FormsModule,CommonModule],
})
export class DashboardComponent {
  taskObj: Task = new Task();
  taskArr: Task[] = [];
  addTaskValue!: string;
  editTaskValue!:string;
  constructor(private crudService: CrudService) {}
  ngOnInit() {
    this.editTaskValue = '';
    this.addTaskValue = '';
    this.taskObj = new Task();
    this.taskArr = [];
    this.getAllTask();
  }

  // starting
  // addTask(etask: Task) {
  //   this.crudService.addTask(etask).subscribe(
  //     (res) => {
  //       this.ngOnInit();
  //     },
  //     (err) => {
  //       alert(err);
  //     }
  //   );
  // }

    addTask() {
      this.taskObj.task = this.addTaskValue;
    this.crudService.addTask(this.taskObj).subscribe(
      (res) => {
        this.ngOnInit();
        this.addTaskValue = '';
      },
      (err) => {
        alert(err);
      }
    );
  }
  getAllTask() {
    this.crudService.getAllTask().subscribe(
      (res) => {
        this.taskArr = res;
      },
      (err) => {
        alert('failed to get list');
      }
    );
  }

  editTask() {
   this.taskObj.task = this.editTaskValue;
    this.crudService.editTask(this.taskObj).subscribe(
      (res) => {
        this.ngOnInit();
      },
      (err) => {
        alert('failed to edit');
      }
    );
  }
  deleteTask(etask: Task) {
    this.crudService.deleteTask(etask).subscribe(
      (res) => {
        this.ngOnInit();
      }, err =>{
        alert("cant delete")
      }
    );
  }
  call(etask: Task){
    this.taskObj = etask;
    this.editTaskValue = etask.task;

  }
}
