import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Observable, map, timer } from 'rxjs';
import { Ticket, TicketService } from './ticket';

export const ticketResolver: ResolveFn<Ticket | undefined> = route => {
  const ticketService = inject(TicketService);
  const id = Number(route.paramMap.get('id'));

  return timer(3000).pipe(
    map(() => Number.isFinite(id) ? ticketService.getTicketById(id) : undefined)
  );
};
