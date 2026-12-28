using System.ComponentModel.DataAnnotations;

namespace WebApplication4.Models
{
    public class Student
    {
        [Key]
        public int Id { get; set; }

        public string FirstName { get; set; } 

        public string LastName { get; set; } 

        public string Address { get; set; } 

        public long PhoneNumber { get; set; }
        public int? CourseId { get; set; } // foreign key
        public Course? Course { get; set; } //relationshipp
    }
}
