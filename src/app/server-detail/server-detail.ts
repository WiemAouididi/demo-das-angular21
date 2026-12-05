import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-server-detail',
  imports: [],
  templateUrl: './server-detail.html',
  styleUrl: './server-detail.css',
})
export class ServerDetail {
  name = input<string>();
  deleteServer = output<string>();
  status = model('offline');

  toggleStatus() {
    this.status.update((s) => (s === 'online' ? 'offline' : 'online'));
  }

  onDelete() {
    this.deleteServer.emit(<string>this.name());
  }
}
