import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Auth } from '../auth';
import { TicketService } from '../ticket';

@Component({
  selector: 'app-ticket-details',
  imports: [RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.css'
})
export class TicketDetails {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  auth = inject(Auth);

  ticket = this.route.snapshot.data['ticket'];

  resolve(): void {
    if (this.ticket) {
      this.ticketService.resolveTicket(this.ticket.id);
      this.ticket = this.ticketService.getTicketById(this.ticket.id);
    }
  }
}
