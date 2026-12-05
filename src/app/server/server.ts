import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LowerCasePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-server',
  templateUrl: './server.html',
  styleUrl: './server.css',
  imports: [FormsModule, NgClass, NgStyle, UpperCasePipe, LowerCasePipe],
  standalone: true,
})
export class Server {
  serverID = signal(10);
  serverStatus = signal('Offline');
  allowServerCreation = signal(false);
  serverCreationStatus = signal('not created');
  serverName = signal('Server 1');
  serverCreation = signal(false);
  servers = signal(['SERVER 1', 'SERVER 2']);

  isActive = signal(true);
  isDisabled = signal(false);

  fontSize = signal(21);
  textColor = signal('blue');

  toggleActive() {
    this.isActive.set(false);
  }

  toggleDisabled() {
    this.isDisabled.set(true);
  }

  getServerStatus() {
    return this.serverStatus();
  }

  onServerCreation() {
    this.serverCreationStatus.set('created');
    this.serverCreation.set(true);
    this.servers.update((list) => [...list, this.serverName()]);
  }
}
