using System;
using Dapper;
using Microsoft.Data.SqlClient;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public int Quantity { get; set; }
}

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        // 1. CREATE


        /// ADO.NET - Legacy -- 2005 -- 
        /// DAPPER
        /// ENTITY FRAMEWORK CORE -- so many unnecessary joins and gets un data

        string insertQuery = @"INSERT INTO Products (Name, Price, Quantity)
                               OUTPUT INSERTED.Id
                               VALUES (@Name, @Price, @Quantity)";

        int id = connection.QuerySingle<int>(insertQuery, new
        {
            Name = "Webcam",
            Price = 3000,
            Quantity = 10
        });

        Console.WriteLine("Product created with ID: " + id);

        // 2. READ ALL

        var products = connection.Query<Product>("SELECT * FROM Products ORDER BY Id");

        Console.WriteLine("\nAll Products:");

        foreach (var product in products)
        {
            Console.WriteLine(
                $"{product.Id} - {product.Name} - {product.Price} - {product.Quantity}");
        }

        // 3. UPDATE

        int updated = connection.Execute(
            "UPDATE Products SET Price = @Price WHERE Id = @Id",
            new { Price = 3500, Id = id });

        Console.WriteLine("\nRows updated: " + updated);

        // 4. READ BY ID

        var item = connection.QuerySingleOrDefault<Product>(
            "SELECT * FROM Products WHERE Id = @Id",
            new { Id = id });

        if (item != null)
        {
            Console.WriteLine($"{item.Name} - {item.Price}");
        }

        // 5. DELETE

        int deleted = connection.Execute(
            "DELETE FROM Products WHERE Id = @Id",
            new { Id = id });

        Console.WriteLine("\nRows deleted: " + deleted);
    }
}