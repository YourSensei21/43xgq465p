// App.jsx
import React from "react";
import "./App.css";

// Base Person class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getInfo() {
    return `${this.name}, Age: ${this.age}`;
  }
}

// Student subclass
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getInfo() {
    return `${super.getInfo()} | Course: ${this.course}`;
  }
}

// Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getInfo() {
    return `${super.getInfo()} | Subject: ${this.subject}`;
  }
}

function App() {
  // Create instances
  const student1 = new Student("Alice", 20, "Computer Science");
  const student2 = new Student("Bob", 22, "Mathematics");
  const teacher1 = new Teacher("Dr. Smith", 40, "Physics");
  const teacher2 = new Teacher("Prof. Johnson", 50, "History");

  // Store them in arrays for rendering
  const students = [student1, student2];
  const teachers = [teacher1, teacher2];

  return (
    <div className="app-container">
      <h2>Person Class Hierarchy</h2>

      <section>
        <h3>Students</h3>
        <div className="card-container">
          {students.map((student, index) => (
            <div key={index} className="card student-card">
              {student.getInfo()}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Teachers</h3>
        <div className="card-container">
          {teachers.map((teacher, index) => (
            <div key={index} className="card teacher-card">
              {teacher.getInfo()}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;