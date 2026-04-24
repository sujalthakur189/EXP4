const fs = require("fs");
const readline = require("readline");

const file = "employees.json";

let employees = [];
if (fs.existsSync(file)) {
  employees = JSON.parse(fs.readFileSync(file));
}

function saveData() {
  fs.writeFileSync(file, JSON.stringify(employees, null, 2));
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log("\n--- Employee Management ---");
  console.log("1. Add Employee");
  console.log("2. View Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Choose option: ", (choice) => {
    switch (choice) {
      case "1": addEmployee(); break;
      case "2": viewEmployees(); break;
      case "3": updateEmployee(); break;
      case "4": deleteEmployee(); break;
      case "5": rl.close(); break;
      default:
        console.log("Invalid choice");
        menu();
    }
  });
}

function addEmployee() {
  rl.question("Enter ID: ", (id) => {
    rl.question("Enter Name: ", (name) => {
      rl.question("Enter Salary: ", (salary) => {
        employees.push({ id, name, salary });
        saveData();
        console.log("Employee added!");
        menu();
      });
    });
  });
}

function viewEmployees() {
  console.log("\nEmployees:");
  console.table(employees);
  menu();
}

function updateEmployee() {
  rl.question("Enter ID to update: ", (id) => {
    let emp = employees.find(e => e.id === id);
    if (!emp) {
      console.log("Employee not found");
      return menu();
    }

    rl.question("New Name: ", (name) => {
      rl.question("New Salary: ", (salary) => {
        emp.name = name;
        emp.salary = salary;
        saveData();
        console.log("Updated!");
        menu();
      });
    });
  });
}

function deleteEmployee() {
  rl.question("Enter ID to delete: ", (id) => {
    employees = employees.filter(e => e.id !== id);
    saveData();
    console.log("Deleted!");
    menu();
  });
}

menu();