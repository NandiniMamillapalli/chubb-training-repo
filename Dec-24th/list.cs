
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            List<string> students = new List<string>()
            {
                "rahul","priya","amit","sneha"
            };
            ViewData["Students"] = students;
            return View();
        }
    }
}