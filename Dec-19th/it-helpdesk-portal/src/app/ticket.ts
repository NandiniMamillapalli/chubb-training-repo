import { Injectable, signal, computed } from '@angular/core';

export type Priority = 'High' | 'Medium' | 'Low';
export type TicketStatus = 'Open' | 'Resolved';

export interface Ticket {
  id: number;
  title: string;
  priority: Priority;
  status: TicketStatus;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly ticketState = signal<Ticket[]>([
    { id: 1001, title: 'Cannot connect to office Wi-Fi', priority: 'High', status: 'Open', description: 'Laptop cannot connect to the office wireless network.' },
    { id: 1002, title: 'Email application is slow', priority: 'Medium', status: 'Open', description: 'Email takes a long time to open and sync.' },
    { id: 1003, title: 'Request access to shared drive', priority: 'Low', status: 'Resolved', description: 'Access to the Finance shared drive was requested.' },
    { id: 1004, title: 'Printer not responding', priority: 'High', status: 'Open', description: 'The second-floor printer is not responding.' },
    { id: 1005, title: 'Password reset assistance', priority: 'Medium', status: 'Resolved', description: 'Help resetting the employee account password.' },
    { id: 1006, title: 'Install approved software', priority: 'Low', status: 'Open', description: 'Install an approved productivity application.' }
  ]);

  tickets = this.ticketState.asReadonly();
  totalCount = computed(() => this.ticketState().length);
  openCount = computed(() => this.ticketState().filter(t => t.status === 'Open').length);
  resolvedCount = computed(() => this.ticketState().filter(t => t.status === 'Resolved').length);

  getTicketById(id: number): Ticket | undefined {
    return this.ticketState().find(ticket => ticket.id === id);
  }

  resolveTicket(id: number): void {
    this.ticketState.update(items =>
      items.map(ticket => ticket.id === id ? { ...ticket, status: 'Resolved' } : ticket)
    );
  }
}
