using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    public static void Main(string[] args)
    {
        Dictionary<string, List<Employee>> departments = new Dictionary<string, List<Employee>>
        {
            {
                "IT", new List<Employee>
                {
                    new Employee(101, "Rahul", "Developer"),
                    new Employee(102, "Priya", "Tester"),
                    new Employee(103, "Arjun", "Software Engineer")
                }
            },
            {
                "HR", new List<Employee>
                {
                    new Employee(104, "Sneha", "HR Manager"),
                    new Employee(105, "Kiran", "HR Executive")
                }
            },
            {
                "Operations", new List<Employee>
                {
                    new Employee(106, "Amit", "Operations Manager"),
                    new Employee(107, "Neha", "Coordinator")
                }
            }
        };

        // 1. Add a new department

        departments.Add("Marketing", new List<Employee>());

        Console.WriteLine("New department added successfully");


        // 2. Add an employee to an existing department

        Employee newEmployee = new Employee(108, "Meera", "HR Executive");

        bool employeeExists = departments.Any(d => d.Value.Any(e => e.Id == newEmployee.Id));

        if (!employeeExists && departments.ContainsKey("HR"))
        {
            departments["HR"].Add(newEmployee);
            Console.WriteLine("Employee added successfully");
        }
        else
        {
            Console.WriteLine("Employee ID already exists or department not found");
        }


        // 3. Search for an employee across all departments by ID

        int searchId = 102;
        bool found = false;

        foreach (var d in departments)
        {
            foreach (var e in d.Value)
            {
                if (e.Id == searchId)
                {
                    Console.WriteLine("\nEmployee Found:");
                    Console.WriteLine($"ID: {e.Id}");
                    Console.WriteLine($"Name: {e.Name}");
                    Console.WriteLine($"Designation: {e.Designation}");
                    Console.WriteLine($"Department: {d.Key}");

                    found = true;
                    break;
                }
            }

            if (found)
                break;
        }

        if (!found)
        {
            Console.WriteLine("Employee not found");
        }


        // 4. Transfer an employee from IT to HR

        int transferId = 103;

        if (departments.ContainsKey("IT") && departments.ContainsKey("HR"))
        {
            Employee? transferEmployee = departments["IT"].Find(e => e.Id == transferId);

            if (transferEmployee != null)
            {
                departments["IT"].Remove(transferEmployee);
                departments["HR"].Add(transferEmployee);

                Console.WriteLine("\nEmployee transferred successfully");
            }
            else
            {
                Console.WriteLine("Employee not found in IT department");
            }
        }


        // 5. Display employee count of each department

        Console.WriteLine("\nEmployee Count by Department:");

        foreach (var d in departments)
        {
            Console.WriteLine($"{d.Key}: {d.Value.Count}");
        }


        // 6. Identify the department with the highest employee count

        var highestDepartment = departments.OrderByDescending(d => d.Value.Count).First();

        Console.WriteLine("\nDepartment with highest employees:");

        Console.WriteLine($"{highestDepartment.Key}: {highestDepartment.Value.Count} employees");


        // 7. Display total number of employees across all departments

        int totalEmployees = departments.Sum(d => d.Value.Count);

        Console.WriteLine($"\nTotal number of employees: {totalEmployees}");
    }
}