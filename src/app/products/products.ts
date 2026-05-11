import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from "../card/card";
import { ApiService } from '../api-service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data:any[] = [];
  constructor(private apiservice: ApiService, private cdr:ChangeDetectorRef){}

  ngOnInit(){
    this.apiservice.getFakeStoreItems().subscribe((res:any)=>{
      this.data = res;
      this.cdr.detectChanges();
    })
  }
}
