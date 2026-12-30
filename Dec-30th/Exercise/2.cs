using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";


using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    string query = "SELECT * FROM Books";

    using (SqlCommand cmd = new SqlCommand(query, con))
    {
        using (SqlDataReader reader = cmd.ExecuteReader())
        {
            while (reader.Read())
            {
                Console.WriteLine("ID: " +
                    reader["Id"]);

                Console.WriteLine("Title: " +
                    reader["Title"]);

                Console.WriteLine("Category: " +
                    reader["Category"]);

                Console.WriteLine("Available Copies: " +
                    reader["AvailableCopies"]);

                Console.WriteLine("-------------------");
            }
        }
    }
}



