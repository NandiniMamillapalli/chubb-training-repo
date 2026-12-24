 public IActionResult Index()
 {
     ViewData["Name"] = "Nandhu";
     ViewData["Age"] = 22;
     ViewData["Course"] = "Computer Science";
     ViewData["Marks"] = 96;
     return View();
     
 }