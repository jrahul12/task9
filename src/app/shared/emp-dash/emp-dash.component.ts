import { Component, OnInit } from '@angular/core';
import { EmpService } from '../services/emp.service';
import { LoaderService } from '../services/loader.service';
import { IEmployee } from '../model/data';

@Component({
  selector: 'app-emp-dash',
  templateUrl: './emp-dash.component.html',
  styleUrls: ['./emp-dash.component.scss']
})
export class EmpDashComponent implements OnInit {


  empArr: IEmployee[] = []

  constructor(private _employee: EmpService,
    private _snackBar: LoaderService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._employee.fetchAll().subscribe(res => {
      this.empArr = res
      this._snackBar.snackBar(`employee Fetched SuccessFully`)

    })
  }

  onAdd() {
    this._employee.addSub$.subscribe(res => {
      this.empArr.unshift(res)
      this._snackBar.snackBar(`employee Added SuccessFully`)
    })
  }

  onRemove() {
    this._employee.removeSub$.subscribe(res => {
      let value = this.empArr.findIndex(b => b.id === res)
      if (value > -1) {
        this.empArr.splice(value, 1)
        this._snackBar.snackBar(`employee Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._employee.updateSub$.subscribe(res => {
      let value = this.empArr.findIndex(b => b.id === res.id)
      this.empArr[value] = res
      this._snackBar.snackBar(`employee Updated SuccessFully`)
    })
  }



}
