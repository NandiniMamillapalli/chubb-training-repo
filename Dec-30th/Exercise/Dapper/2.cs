using Dapper;
using LibraryDapper;
using Microsoft.Data.SqlClient;
using System;
using System.Data;

string connectionString =
    "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

using (IDbConnection con =
    new SqlConnection(connectionString))
{
    con.Open();

    Console.Write("Enter Book ID: ");

    int id = Convert.ToInt32(Console.ReadLine());

    string query = "SELECT * FROM Books WHERE Id = @Id";

    Book? book = con.QueryFirstOrDefault<Book>(
        query,
        new { Id = id }
    );

    if (book != null)
    {
        Console.WriteLine("Book found!");

        Console.WriteLine("ID: " + book.Id);
        Console.WriteLine("Title: " + book.Title);
        Console.WriteLine("Category: " + book.Category);

        Console.WriteLine(
            "Available Copies: " + book.AvailableCopies);
    }
    else
    {
        Console.WriteLine("Book does not exist.");
    }
}