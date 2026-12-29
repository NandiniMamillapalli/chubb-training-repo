//using Microsoft.EntityFrameworkCore;
//using WebApplication4.Models;

//namespace WebApplication4.Data
//{
//    public class WebApplication4Context : DbContext
//    {
//        public WebApplication4Context(
//            DbContextOptions<WebApplication4Context> options)
//            : base(options)
//        {
//        }

//        public DbSet<Student> Students { get; set; } = default;
//        public DbSet<Course> Courses { get; set; }
//    }
//}

using Microsoft.EntityFrameworkCore;
using WebApplication4.Models;

namespace WebApplication4.Data
{
    public class WebApplication4Context : DbContext
    {
        public WebApplication4Context(
            DbContextOptions<WebApplication4Context> options)
            : base(options)
        {
        }

        public DbSet<Student> Students { get; set; }

        public DbSet<Course> Courses { get; set; }
    }
}
