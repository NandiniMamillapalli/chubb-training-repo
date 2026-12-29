//using Microsoft.EntityFrameworkCore;
//using WebApplication4.Data;

//var builder = WebApplication.CreateBuilder(args);


//builder.Services.AddDbContext<WebApplication4Context>(options =>
//    options.UseSqlServer(
//        builder.Configuration.GetConnectionString("WebApplication4Context"))
//    .UseLazyLoadingProxies()
//    .LogTo(Console.WriteLine, LogLevel.Information));

//// Add MVC services
//builder.Services.AddControllersWithViews();

//// Configure database connection
//builder.Services.AddDbContext<WebApplication4Context>(options =>
//    options.UseSqlServer(
//        builder.Configuration.GetConnectionString("DefaultConnection")));

//var app = builder.Build();

//// Configure the HTTP request pipeline
//if (!app.Environment.IsDevelopment())
//{
//    app.UseExceptionHandler("/Home/Error");
//    app.UseHsts();
//}

//app.UseHttpsRedirection();
//app.UseStaticFiles();

//app.UseRouting();

//app.UseAuthorization();

//app.MapControllerRoute(
//    name: "default",
//    pattern: "{controller=Home}/{action=Index}/{id?}");

//app.Run();


using Microsoft.EntityFrameworkCore;
using WebApplication4.Data;

var builder = WebApplication.CreateBuilder(args);

// Database configuration
builder.Services.AddDbContext<WebApplication4Context>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"))
    .UseLazyLoadingProxies()
    .LogTo(Console.WriteLine, LogLevel.Information));

// MVC services
builder.Services.AddControllersWithViews();

var app = builder.Build();

// HTTP request pipeline
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

// API controllers
app.MapControllers();

// MVC route
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
