using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    string query = @"INSERT INTO Books
                     (Title, Category, AvailableCopies)
                     VALUES
                     (@Title, @Category, @Copies)";

    using (SqlCommand cmd = new SqlCommand(query, con))
    {
        cmd.Parameters.AddWithValue("@Title", "Data Structures");
        cmd.Parameters.AddWithValue("@Category", "Technology");
        cmd.Parameters.AddWithValue("@Copies", 5);

        int rows = cmd.ExecuteNonQuery();

        Console.WriteLine(rows + " book inserted.");
    }
}

