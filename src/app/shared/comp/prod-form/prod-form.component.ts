import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ProdService } from '../../services/prod.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { Iprod } from '../../models/prod';

@Component({
  selector: 'app-prod-form',
  templateUrl: './prod-form.component.html',
  styleUrls: ['./prod-form.component.scss']
})
export class ProdFormComponent implements OnInit {
  @ViewChild('prodForm') prodForm !: NgForm

  constructor(
     private _prodService : ProdService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  
  onAdd(){
    if(this.prodForm.valid){
      let newprod : Iprod = {...this.prodForm.value, pId : Date.now(),
        pStatus: 'InProgress'
      }

      this._prodService.onAdd(newprod)
      .subscribe({
        next: res => {
          this._snackBar.opensnackBar(res.msg)
          this.prodForm.reset()
        },
        error : err => {
          this._snackBar.opensnackBar(err.msg)

        }
      })

    }
  }


}
