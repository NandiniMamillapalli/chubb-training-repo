import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Ticket, TicketService, Priority } from '../ticket';
import { Auth } from '../auth';

@Component({
  selector: 'app-tickets',
  imports: [RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class Tickets {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ticketService = inject(TicketService);
  auth = inject(Auth);

  tickets = this.ticketService.tickets;
  priority = 'All';

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      this.priority = params.get('priority') ?? 'All';
    });
  }

  get filteredTickets(): Ticket[] {
    const all = this.tickets();
    return this.priority === 'All'
      ? all
      : all.filter(ticket => ticket.priority === this.priority);
  }

  setPriority(value: string): void {
    this.router.navigate(['/dashboard/tickets'], {
      queryParams: value === 'All' ? {} : { priority: value }
    });
  }

  resolve(id: number): void {
    this.ticketService.resolveTicket(id);
  }
}
