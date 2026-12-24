using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
   public class StudentController : Controller
   {
       public string Index()
       {
           return "This is an index page";
       }
       public string FirstName()
       {
           return "Venkata Nandini";
       }
       public string LastName()
       {
           return "Mamillapalli";
       }
       public string Admin()
       {
           return "Admin she is a cute little girl";
       }
   }
}

// to acces it run and it will open in port 5086 then navigate to /student    /student/firstname    /student/lastname



