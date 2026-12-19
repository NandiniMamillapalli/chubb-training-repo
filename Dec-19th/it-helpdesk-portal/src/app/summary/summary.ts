import { Component, inject } from '@angular/core';
import { TicketService } from '../ticket';

@Component({
  selector: 'app-summary',
  imports: [],
  templateUrl: './summary.html',
  styleUrl: './summary.css'
})
export class Summary {
  tickets = inject(TicketService);
}
