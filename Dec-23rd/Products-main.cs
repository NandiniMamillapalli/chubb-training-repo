using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    public static void Main(string[] args)
    {
        List<Product> products = new List<Product>
        {
            new Product { Id = 101, Name = "Laptop", Price = 55000, Quantity = 10 },
            new Product { Id = 102, Name = "Mouse", Price = 800, Quantity = 25 },
            new Product { Id = 103, Name = "Keyboard", Price = 1500, Quantity = 15 },
            new Product { Id = 104, Name = "Monitor", Price = 12000, Quantity = 3 },
            new Product { Id = 105, Name = "Webcam", Price = 3000, Quantity = 2 }
        };

        // 1. Add a new product with unique ID
        Product newProduct = new Product
        {
            Id = 106,
            Name = "Printer",
            Price = 15000,
            Quantity = 8
        };

        if (!products.Any(p => p.Id == newProduct.Id))
        {
            products.Add(newProduct);
            Console.WriteLine("Product added successfully");
        }
        else
        {
            Console.WriteLine("Product ID already exists");
        }

        // 2. Search for a product by ID
        int searchId = 103;

        Product? searchedProduct = products.Find(p => p.Id == searchId);

        if (searchedProduct != null)
        {
            Console.WriteLine("\nProduct Found:");
            Console.WriteLine($"Name: {searchedProduct.Name}");
            Console.WriteLine($"Price: {searchedProduct.Price}");
            Console.WriteLine($"Quantity: {searchedProduct.Quantity}");
        }
        else
        {
            Console.WriteLine("Product not found");
        }

        // 3. Update quantity of a product
        int updateId = 101;

        Product? updateProduct = products.Find(p => p.Id == updateId);

        if (updateProduct != null)
        {
            updateProduct.Quantity = 20;
            Console.WriteLine("\nProduct quantity updated successfully");
        }
        else
        {
            Console.WriteLine("Product not found");
        }

        // 4. Remove a product by ID
        int removeId = 105;

        int removed = products.RemoveAll(p => p.Id == removeId);

        if (removed > 0)
        {
            Console.WriteLine("\nProduct removed successfully");
        }
        else
        {
            Console.WriteLine("Product not found");
        }

        // 5. Display products with quantity below 5
        Console.WriteLine("\nProducts with quantity below 5:");

        var lowStock = products.Where(p => p.Quantity < 5);

        foreach (var p in lowStock)
        {
            Console.WriteLine($"{p.Id} - {p.Name} - Quantity: {p.Quantity}");
        }

        // 6. Calculate total inventory value
        decimal totalValue = products.Sum(p => p.Price * p.Quantity);

        Console.WriteLine($"\nTotal Inventory Value: {totalValue}");

        // 7. Display the most expensive product
        Product? expensiveProduct = products.MaxBy(p => p.Price);

        if (expensiveProduct != null)
        {
            Console.WriteLine("\nMost Expensive Product:");
            Console.WriteLine($"ID: {expensiveProduct.Id}");
            Console.WriteLine($"Name: {expensiveProduct.Name}");
            Console.WriteLine($"Price: {expensiveProduct.Price}");
        }
    }
}


