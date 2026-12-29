using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        string query = @"INSERT INTO Products (Name, Price, Quantity)
                         VALUES (@Name, @Price, @Quantity)"; // parameterised query

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = "Monitor";

        command.Parameters.Add("@Price", SqlDbType.Int).Value = 12000;

        command.Parameters.Add("@Quantity", SqlDbType.Int).Value = 5;

        int rows = command.ExecuteNonQuery();

        Console.WriteLine("Rows inserted: " + rows);
    }
}