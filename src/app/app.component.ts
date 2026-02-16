import { Component, OnInit } from '@angular/core';
import { LoaderService } from './shared/services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  isLoad: boolean = false
  constructor(private _loader: LoaderService) { }

  ngOnInit(): void {
    this._loader.Spinner$.subscribe(res => {
      this.isLoad = res
    })
  }

}
