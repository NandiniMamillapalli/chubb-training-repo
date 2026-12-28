using System;
using System.Collections.Generic;

public class CourseManager
{
    Dictionary<string, HashSet<string>> courses = new Dictionary<string, HashSet<string>>();

    public CourseManager()
    {
        courses.Add("C#", new HashSet<string> { "Rahul", "Priya", "Amit" });
        courses.Add("Angular", new HashSet<string> { "Priya", "Sneha", "Rahul" });
        courses.Add("SQL", new HashSet<string> { "Amit", "Kiran", "Sneha" });
    }

    // 1 and 2. Register participant and prevent duplicates
    public void RegisterParticipant(string course, string participant)
    {
        if (!courses.ContainsKey(course))
        {
            Console.WriteLine("Course does not exist");
            return;
        }

        if (courses[course].Add(participant))
            Console.WriteLine(participant + " registered successfully for " + course);
        else
            Console.WriteLine(participant + " is already registered for " + course);
    }

    // 3. Remove participant
    public void RemoveParticipant(string course, string participant)
    {
        if (!courses.ContainsKey(course))
        {
            Console.WriteLine("Course does not exist");
            return;
        }

        if (courses[course].Remove(participant))
            Console.WriteLine(participant + " removed from " + course);
        else
            Console.WriteLine(participant + " is not registered for " + course);
    }

    // 4. Display all unique participants
    public void DisplayUniqueParticipants()
    {
        HashSet<string> participants = new HashSet<string>();

        foreach (var course in courses)
        {
            foreach (string participant in course.Value)
            {
                participants.Add(participant);
            }
        }

        Console.WriteLine("\nAll Unique Participants:");

        foreach (string participant in participants)
        {
            Console.WriteLine(participant);
        }
    }

    // 5. Participants attending both C# and Angular
    public void DisplayCommonParticipants()
    {
        HashSet<string> common = new HashSet<string>(courses["C#"]);

        common.IntersectWith(courses["Angular"]);

        Console.WriteLine("\nParticipants attending both C# and Angular:");

        foreach (string participant in common)
        {
            Console.WriteLine(participant);
        }
    }

    // 6. Participants attending all three courses
    public void DisplayAllCourseParticipants()
    {
        HashSet<string> common = new HashSet<string>(courses["C#"]);

        common.IntersectWith(courses["Angular"]);
        common.IntersectWith(courses["SQL"]);

        Console.WriteLine("\nParticipants attending all three courses:");

        if (common.Count == 0)
            Console.WriteLine("No common participants");
        else
        {
            foreach (string participant in common)
            {
                Console.WriteLine(participant);
            }
        }
    }

    // 7. Display course-wise participant count
    public void DisplayCourseCounts()
    {
        Console.WriteLine("\nCourse-wise Participant Count:");

        foreach (var course in courses)
        {
            Console.WriteLine(course.Key + " : " + course.Value.Count);
        }
    }

    // 8. Total unique participants
    public void DisplayTotalUniqueParticipants()
    {
        HashSet<string> participants = new HashSet<string>();

        foreach (var course in courses)
        {
            foreach (string participant in course.Value)
            {
                participants.Add(participant);
            }
        }

        Console.WriteLine("\nTotal Unique Participants: " + participants.Count);
    }
}