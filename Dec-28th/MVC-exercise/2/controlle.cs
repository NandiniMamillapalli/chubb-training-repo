using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class ReservationController : Controller
    {
        public IActionResult Book()
        {
            // Store confirmation message in TempData
            TempData["Message"] = "Your booking has been confirmed!";

            // Store hotel name in ViewData
            ViewData["HotelName"] = "Grand Palace Hotel";

            // Store room type in ViewBag
            ViewBag.RoomType = "Deluxe Room";

            // Redirect to Confirmation action
            return View();
        }

        // Action 2: Confirmation
        public IActionResult Confirmation()
        {
            // Retain TempData message for another request
            TempData.Keep("Message");

            return View();
        }
        [HttpPost]
        public IActionResult Book(string? unused)
        {
            TempData["Message"] = "Your booking has been confirmed!";

            return RedirectToAction("Confirmation");
        }
    }
}
