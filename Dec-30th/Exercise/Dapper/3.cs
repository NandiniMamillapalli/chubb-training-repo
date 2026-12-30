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

    string insertQuery = @"
        INSERT INTO Books
        (Title, Category, AvailableCopies)
        VALUES
        (@Title, @Category, @Copies)";

    int insertedRows = con.Execute(
        insertQuery,
        new
        {
            Title = "Computer Networks",
            Category = "Technology",
            Copies = 4
        }
    );

    Console.WriteLine(
        "Inserted rows: " + insertedRows);
}