import { Component, Input, OnInit } from '@angular/core';
import { IEmployee } from '../model/data';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmComponent } from '../confirm/confirm.component';
import { EmpService } from '../services/emp.service';

@Component({
  selector: 'app-emp-card',
  templateUrl: './emp-card.component.html',
  styleUrls: ['./emp-card.component.scss']
})
export class EmpCardComponent implements OnInit {

  @Input() employee!: IEmployee[]


  constructor(private _matDailog: MatDialog,
    private _service: EmpService
  ) { }

  ngOnInit(): void {
  }


  onRemove(postId: string) {
    let Config = new MatDialogConfig()
    Config.data = `Are You With Id ${postId} Delete`
    Config.width = '400px'
    Config.disableClose = true

    let dailog = this._matDailog.open(ConfirmComponent, Config).afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(postId).subscribe(res => {
          this._service.removeSub$.next(postId)
        })
      }
    })
  }

  onEdit(blog: IEmployee) {
    this._service.onEdit$.next(blog)
  }
}
