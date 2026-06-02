import { Component, OnInit } from '@angular/core';
import { ProdService } from '../../services/prod.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { Iprod } from '../../models/prod';

@Component({
  selector: 'app-prod-card',
  templateUrl: './prod-card.component.html',
  styleUrls: ['./prod-card.component.scss']
})
export class ProdCardComponent implements OnInit {

  constructor(
      private _prodService : ProdService,
    private _snackBar : SnackBarService
  ) { }

  getprodarr !: Array<Iprod> 


  ngOnInit(): void {
    this.fetchcard()

  }

  
  fetchcard(){
    this._prodService.fetchProd()
    .subscribe({
      next : data => {
        this.getprodarr = data
      },
      error : err => {
        console.log(err);
        
      }
    })
  }

  onUpdate(obj :Iprod, status: "InProgress" | "Dispatched" | "Delivered"){

    let updatedObj : Iprod = {
      pName : obj.pName,
      pInfo : obj.pInfo,
      pStatus : status,
      pId : obj.pId
    } 

    this._prodService.upadateprod(updatedObj)
    .subscribe({
      next : res => {
        this._snackBar.opensnackBar(res.msg)
      },
      error : err => {
        this._snackBar.opensnackBar(err.msg)

      }
    })


  }

  trackByFun(index:number, prod: Iprod){
    return prod.pId
  }


}
