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

    // Find the book ID
    string selectQuery = @"
        SELECT Id FROM Books
        WHERE Title = @Title";

    int? bookId = con.QueryFirstOrDefault<int?>(
        selectQuery,
        new { Title = "Computer Networks" }
    );

    if (bookId.HasValue)
    {
        // Delete the book
        string deleteQuery =
            "DELETE FROM Books WHERE Id = @Id";

        int deletedRows = con.Execute(
            deleteQuery,
            new { Id = bookId.Value }
        );

        Console.WriteLine(
            "Deleted rows: " + deletedRows);
    }
    else
    {
        Console.WriteLine("Book not found.");
    }
}