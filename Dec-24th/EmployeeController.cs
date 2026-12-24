using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class EmployeeController : Controller
    {
        public string Index()
        {
            return "This is a index";
        }
        public string Department()
        {
            return "This employee belongs to IT department";
        }
        public string Salary()
        {
            return "The salary of this employee is 60000";
        }
    }
}
