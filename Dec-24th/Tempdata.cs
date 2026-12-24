
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            ViewBag.Name = "nandhu";
            ViewBag.Course = "C#";
            TempData["Message"] = "Student registered successfully!";
            return RedirectToAction("Details");
        }
        public IActionResult Details()
        {
            return View();
        }
    }
}