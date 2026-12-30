using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";


using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    Console.Write("Enter category: ");
    string category = Console.ReadLine() ?? "";

    string query =
        "SELECT * FROM Books WHERE Category = @Category";

    using (SqlCommand cmd = new SqlCommand(query, con))
    {
        cmd.Parameters.AddWithValue("@Category", category);

        using (SqlDataReader reader = cmd.ExecuteReader())
        {
            while (reader.Read())
            {
                Console.WriteLine(
                    reader["Id"] + " - " +
                    reader["Title"] + " - " +
                    reader["Category"] + " - " +
                    reader["AvailableCopies"]);
            }
        }
    }
}



