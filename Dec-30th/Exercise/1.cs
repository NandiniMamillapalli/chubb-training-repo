using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";


using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    Console.WriteLine("Database connected successfully!");

    con.Close();
}

Console.WriteLine("Connection closed.");










