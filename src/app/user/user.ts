import { Component, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  id = input.required<number>();
  name = input.required<string>();

  // user!: {id: number, name: string};
  // constructor(private act: ActivatedRoute) {
  // }
  //
  // ngOnInit() {
  //   this.user = {id : this.act.snapshot.params['id'],
  //                name: this.act.snapshot.params['name']}
  // }
}
