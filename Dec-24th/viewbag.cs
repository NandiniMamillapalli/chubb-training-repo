
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            ViewBag.Name = "nandhu";
            ViewBag.Age = 22;
            ViewBag.Course = "CS";
            ViewBag.Marks = 98;
            return View();
            //List<string> students = new List<string>()
            //{
            //    "rahul","priya","amit","sneha"
            //};
            //ViewData["Students"] = students;
            //return View();
        }
    }
}