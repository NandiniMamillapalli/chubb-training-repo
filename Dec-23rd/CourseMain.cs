using System;

class Program
{
    static void Main(string[] args)
    {
        CourseManager manager = new CourseManager();

        // 1. Register new participant
        Console.WriteLine("REGISTER PARTICIPANTS");

        manager.RegisterParticipant("C#", "Kiran");
        manager.RegisterParticipant("C#", "Rahul");

        // 2. Duplicate registration is prevented by HashSet

        // 3. Remove participant
        Console.WriteLine("\nREMOVE PARTICIPANTS");

        manager.RemoveParticipant("SQL", "Kiran");
        manager.RemoveParticipant("SQL", "John");

        // 4. Display all unique participants
        manager.DisplayUniqueParticipants();

        // 5. Participants attending both C# and Angular
        manager.DisplayCommonParticipants();

        // 6. Participants attending all three courses
        manager.DisplayAllCourseParticipants();

        // 7. Course-wise participant count
        manager.DisplayCourseCounts();

        // 8. Total unique participants
        manager.DisplayTotalUniqueParticipants();
    }
}