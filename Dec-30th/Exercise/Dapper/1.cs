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

    string query = "SELECT * FROM Books";

    var books = con.Query<Book>(query);

    foreach (var book in books)
    {
        Console.WriteLine("ID: " + book.Id);

        Console.WriteLine("Title: " + book.Title);

        Console.WriteLine("Category: " + book.Category);

        Console.WriteLine(
            "Available Copies: " + book.AvailableCopies);

        Console.WriteLine("-------------------");
    }
}