CREATE DATABASE JoinsDB;
GO

USE JoinsDB;
GO

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    EmployeeName VARCHAR(100),
    DepartmentID INT,
    Salary DECIMAL(10,2)
);

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000),
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing'),
(105, 'Sales');

SELECT e.EmployeeName, d.DepartmentName FROM Employees e
INNER JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName FROM Employees e
LEFT JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName FROM Employees e
RIGHT JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName FROM Employees e
FULL OUTER JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

--- A CTE (Common Table Expression) is a temporary named result set that we can use within a single SQL statement.
WITH HighSalaryEmployees AS (
    SELECT EmployeeID, EmployeeName, Salary FROM Employees 
    WHERE Salary > 60000
) SELECT * FROM HighSalaryEmployees;

--- we can further filter out the cte table as per our requirements
WITH EmployeeDetails AS (
    SELECT e.EmployeeName, e.Salary, d.DepartmentName From Employees e 
    INNER JOIN Departments d ON e.DepartmentID = d.DepartmentID
) SELECT * FROM EmployeeDetails WHERE DepartmentName = 'IT';

CREATE PROCEDURE GetAllEmployees 
AS
BEGIN 
    SELECT * FROM Employees;
END;
GO

Exec GetAllEmployees;

CREATE PROCEDURE GetEmployeesByDepartment 
@DepartmentID INT
AS 
BEGIN 
    SELECT * FROM Employees WHERE DepartmentID = @DepartmentID
END;
GO

EXEC GetEmployeesByDepartment 101;
EXEC GetEmployeesByDepartment 102;
EXEC GetEmployeesByDepartment 103;

--- two parameters
CREATE PROCEDURE GetEmployeesBySalary
    @MinSalary DECIMAL(10,2),
    @MaxSalary DECIMAL(10,2)
AS 
BEGIN
    SELECT EmployeeName, Salary
    FROM Employees
    WHERE Salary BETWEEN @MinSalary AND @MaxSalary 
END;
GO

EXEC GetEmployeesBySalary 45000, 75000;


-- default parameter: if we dont provide a parameter while executing it will use the default value
create procedure GetHighSalaryEmployees
    @MinSalary decimal(10,2) = 50000
as
begin
    select * from employees where Salary > @MinSalary;
end;
go

exec GetHighSalaryEmployees;

exec GetHighSalaryEmployees 70000;


create procedure FindEmployee
    @EmployeeID int
as 
begin
    if exists (
        select 1
        from Employees
        where EmployeeID = @EmployeeID
    )
    begin
        select * from Employees where EmployeeID = @EmployeeID
    end
    else
    begin
        print 'Employee not found'
    end
end;
go

exec FindEmployee 1;

exec FindEmployee 999;

