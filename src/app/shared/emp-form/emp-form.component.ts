import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { EmpService } from '../services/emp.service';
import { IEmployee } from '../model/data';

@Component({
  selector: 'app-emp-form',
  templateUrl: './emp-form.component.html',
  styleUrls: ['./emp-form.component.scss']
})
export class EmpFormComponent implements OnInit {

  isInEdit: boolean = false

  empForm!: FormGroup

  editId!: string

  constructor(private _service: EmpService) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

  createForm() {
    this.empForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      designation: new FormControl(null, [Validators.required]),
      salary: new FormControl(null, [Validators.required]),
      phone: new FormControl(null, [Validators.required]),
    })
  }

  patchData() {
    this._service.onEdit$.subscribe(res => {
      this.empForm.patchValue(res)
      this.isInEdit = true
      this.editId = res.id
    })
  }

  onAdd() {
    if (this.empForm.valid) {
      let createObj: IEmployee = this.empForm.value
      this._service.onAdd(createObj).subscribe(res => {
        let newObj: IEmployee = {
          ...createObj,
          id: res.name
        }
        this._service.addSub$.next(newObj)
        this.empForm.reset()
      })
    }
  }

  onUpdate() {
    if (this.empForm.valid) {
      let createObj: IEmployee = {
        ...this.empForm.value,
        id: this.editId
      }
      this._service.onUpdate(createObj).subscribe(res => {
        this._service.updateSub$.next(createObj)
        this.isInEdit = false
        this.empForm.reset()
      })
    }
  }

}
