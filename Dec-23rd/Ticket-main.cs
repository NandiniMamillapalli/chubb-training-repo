using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Sockets;

class Program
{
    static void Main()
    {
        Queue<Ticket> pendingTickets = new Queue<Ticket>();
        Stack<Ticket> resolvedTickets = new Stack<Ticket>();

        // Initialize tickets
        pendingTickets.Enqueue(new Ticket(101, "Password reset", "Pending"));
        pendingTickets.Enqueue(new Ticket(102, "Network issue", "Pending"));
        pendingTickets.Enqueue(new Ticket(103, "Software installation", "Pending"));
        pendingTickets.Enqueue(new Ticket(104, "Printer issue", "Pending"));
        pendingTickets.Enqueue(new Ticket(105, "Email configuration", "Pending"));

        // 1. Add a new ticket
        Ticket newTicket = new Ticket(106, "System update", "Pending");
        pendingTickets.Enqueue(newTicket);

        Console.WriteLine("NEW TICKET ADDED");

        // 2, 3, 4. Process tickets, resolve them and push into stack

        int processCount = 2;

        for (int i = 0; i < processCount; i++)
        {
            if (pendingTickets.Count > 0)
            {
                Ticket processedTicket = pendingTickets.Dequeue();

                processedTicket.Status = "Resolved";

                resolvedTickets.Push(processedTicket);

                Console.WriteLine($"Processed: {processedTicket.TicketId} - {processedTicket.Description}");
            }
        }

        // 5. Display all pending tickets
        Console.WriteLine("\nPENDING TICKETS");

        foreach (Ticket ticket in pendingTickets)
        {
            ticket.Display();
        }

        // 6. Display most recently resolved ticket without removing it
        Console.WriteLine("\nMOST RECENTLY RESOLVED TICKET");

        if (resolvedTickets.Count > 0)
        {
            resolvedTickets.Peek().Display();
        }
        else
        {
            Console.WriteLine("No resolved tickets");
        }

        // 7. Reopen the most recently resolved ticket
        Console.WriteLine("\nREOPENING MOST RECENTLY RESOLVED TICKET");

        if (resolvedTickets.Count > 0)
        {
            Ticket reopenedTicket = resolvedTickets.Pop();

            reopenedTicket.Status = "Pending";

            pendingTickets.Enqueue(reopenedTicket);

            Console.WriteLine($"Ticket {reopenedTicket.TicketId} reopened successfully");
        }

        // 8. Display pending and resolved ticket counts
        Console.WriteLine("\nTICKET COUNTS");

        Console.WriteLine($"Pending Tickets: {pendingTickets.Count}");
        Console.WriteLine($"Resolved Tickets: {resolvedTickets.Count}");
    }
}