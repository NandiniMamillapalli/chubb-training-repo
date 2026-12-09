CREATE DATABASE EmployeeDB;
GO
USE EmployeeDB;
GO

create table Employees(
	EmployeeID int primary key identity(1,1),
	EmployeeName varchar(100) not null,
	Department varchar(50),
	Salary decimal(10,2),
	City varchar(50),
	JoiningDate Date
);

INSERT INTO Employees
(EmployeeName, Department, Salary, City, JoiningDate)
VALUES
('Priya Reddy', 'HR', 45000, 'Bangalore', '2023-06-10'),
('Arjun Kumar', 'IT', 85000, 'Hyderabad', '2022-03-12'),
('Sneha Patel', 'Finance', 55000, 'Mumbai', '2024-02-20'),
('Vikram Singh', 'Sales', 40000, 'Delhi', '2025-01-10'),
('Neha Gupta', 'IT', 75000, 'Bangalore', '2023-07-15'),
('Amit Verma', 'Finance', 60000, 'Mumbai', '2022-11-25'),
('Sara Ahmed', 'HR', 48000, 'Hyderabad', '2024-08-12'),
('Rohit Das', 'Sales', 52000, 'Delhi', '2023-09-18'),
('Anjali Rao', 'IT', 95000, 'Hyderabad', '2021-05-22');

select employeename, Department from employees;

select * from employees where Department='IT';

select * from employees where Salary > 60000;

select * from employees where Department = 'IT' and City='Hyderabad';

update employees set salary =70000 where EmployeeID=1;

update Employees set salary=50000, city='Hyderabad' where EmployeeID=2;

update Employees set Salary = Salary*1.10 Where Department='IT';

delete from Employees Where EmployeeID=5;
select * from employees;

delete from employees where city='Delhi';

SELECT * FROM Employees WHERE department = 'Finance';

SELECT * FROM Employees WHERE Salary > 50000;

SELECT * FROM Employees WHERE department = 'IT' AND City='Banglore';