using Microsoft.Data.SqlClient;

string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();

    using (SqlTransaction transaction = con.BeginTransaction())
    {
        try
        {
            // Step 1: Reduce available copies
            string updateQuery = @"
                UPDATE Books
                SET AvailableCopies = AvailableCopies - 1
                WHERE Id = @Id AND AvailableCopies > 0";

            using (SqlCommand cmd =
                new SqlCommand(updateQuery, con, transaction))
            {
                cmd.Parameters.AddWithValue("@Id", 1);

                int rows = cmd.ExecuteNonQuery();

                if (rows == 0)
                {
                    throw new Exception(
                        "Book not found or no copies available.");
                }
            }

            // Step 2: Insert loan record
            string insertQuery = @"
                INSERT INTO BookLoans
                (LoanCode, BookId, Borrower)
                VALUES
                (@LoanCode, @BookId, @Borrower)";

            using (SqlCommand cmd =
                new SqlCommand(insertQuery, con, transaction))
            {
                cmd.Parameters.AddWithValue("@LoanCode", "L003");
                cmd.Parameters.AddWithValue("@BookId", 1);
                cmd.Parameters.AddWithValue("@Borrower", "Anil");

                cmd.ExecuteNonQuery();
            }

            // Step 3: Save both operations
            transaction.Commit();

            Console.WriteLine("Book borrowed successfully!");
        }
        catch (Exception ex)
        {
            // Cancel both operations
            transaction.Rollback();

            Console.WriteLine("Transaction failed: " + ex.Message);
            Console.WriteLine("Changes rolled back.");
        }
    }
}