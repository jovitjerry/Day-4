import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-content',
  imports: [RouterLink],
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content {
  product: any;
  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
  ) {}
  ngOnInit() {
    let id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getFakeStoreItemsByID(id).subscribe((res: any) => {
        this.product = res;
        this.cdr.detectChanges();
      });
    }
  }
}
