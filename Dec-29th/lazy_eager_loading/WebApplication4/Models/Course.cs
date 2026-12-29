//namespace WebApplication4.Models
//{
//    public class Course
//    {
//        public int ID { get; set; }
//        public string Name { get; set; } = "";
//    }
//}


namespace WebApplication4.Models
{
    public class Course
    {
        public int ID { get; set; }

        public string Name { get; set; } = "";

        // Navigation property
        public virtual ICollection<Student> Students { get; set; }
            = new List<Student>();
    }
}
