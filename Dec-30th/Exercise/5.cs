using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    // Find the newly inserted book ID
    string selectQuery =
        "SELECT Id FROM Books WHERE Title = @Title";

    int bookId;

    using (SqlCommand cmd = new SqlCommand(selectQuery, con))
    {
        cmd.Parameters.AddWithValue("@Title", "Data Structures");

        object? result = cmd.ExecuteScalar();

        if (result == null)
        {
            Console.WriteLine("Book not found.");
            return;
        }

        bookId = Convert.ToInt32(result);
    }

    // Update copies
    string updateQuery =
        "UPDATE Books SET AvailableCopies = 7 WHERE Id = @Id";

    using (SqlCommand cmd = new SqlCommand(updateQuery, con))
    {
        cmd.Parameters.AddWithValue("@Id", bookId);

        int updatedRows = cmd.ExecuteNonQuery();

        Console.WriteLine("Updated rows: " + updatedRows);
    }

    // Delete the same book
    string deleteQuery =
        "DELETE FROM Books WHERE Id = @Id";

    using (SqlCommand cmd = new SqlCommand(deleteQuery, con))
    {
        cmd.Parameters.AddWithValue("@Id", bookId);

        int deletedRows = cmd.ExecuteNonQuery();

        Console.WriteLine("Deleted rows: " + deletedRows);
    }
}