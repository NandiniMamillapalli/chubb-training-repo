using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    class Manager: Employee
    {
        public int Teamsize {get; set;}
        public void ManageTeam()
        {
            Console.WriteLine($"{Name} is managing a team of {Teamsize} members");
        }
    }
}