using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class MovieController : Controller
    {
        public IActionResult Index()
        {
            ViewData["MovieName"] = "Interstellar";
            ViewData["Director"] = "Christopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = "169 minutes";
            ViewData["ReleaseYear"] = 2014;
            return View();
        }
        public IActionResult Recommendations()
        {
            ViewBag.Movies = new List<String>
            {
                "Inception", "The Dark Knight",
                "Tenet",
                "The Prestige",
                "Dunkirk"
            };
            return View();
        }
    }
}
