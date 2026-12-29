using System;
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

        string query = "SELECT Id, Name, Price, Quantity FROM Products";

        using SqlCommand command =
            new SqlCommand(query, connection);

        using SqlDataReader reader = command.ExecuteReader(); // for insert, update, delete -- ExecureNonQuery()

        while (reader.Read())
        {
            int id = reader.GetInt32(0);

            string name = reader.GetString(1);

            int price = reader.GetInt32(2);

            int quantity = reader.GetInt32(3);

            Console.WriteLine($"{id} - {name} - {price} - {quantity}");
        }
    }
}