using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    string query = "SELECT COUNT(*) FROM Books";

    using (SqlCommand cmd = new SqlCommand(query, con))
    {
        int totalBooks = Convert.ToInt32(cmd.ExecuteScalar());

        Console.WriteLine("Total books: " + totalBooks);
    }
}