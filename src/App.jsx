
import React, { useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  GraduationCap,
  LayoutDashboard,
  X,
  Save,
} from "lucide-react";

import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        name: "John Doe",
        email: "john@gmail.com",
        phone: "0788123456",
        gender: "Male",
        course: "Software Engineering",
        year: "Year 3",
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@gmail.com",
        phone: "0788234567",
        gender: "Female",
        course: "Information Technology",
        year: "Year 2",
      },
    ];
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    gender: "",
    course: "",
    year: "",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setStudents(
        students.map((student) =>
          student.id === editingId
            ? { ...form, id: editingId }
            : student
        )
      );
      alert("Student updated successfully!");
    } else {
      const newStudent = {
        ...form,
        id: Date.now(),
      };

      setStudents([...students, newStudent]);
      alert("Student registered successfully!");
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      gender: student.gender,
      course: student.course,
      year: student.year,
    });

    setEditingId(student.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  const filteredStudents = students.filter((student) =>
    [
      student.name,
      student.email,
      student.phone,
      student.course,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <GraduationCap size={32} />
          <h2>StudentMS</h2>
        </div>

        <div className="menu">
          <p className="menu-title">MAIN MENU</p>

          <div className="menu-item active">
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          <div className="menu-item">
            <Users size={20} />
            Students
          </div>

          <div className="menu-item">
            <UserPlus size={20} />
            Registration
          </div>
        </div>

        <div className="sidebar-footer">
          Student Information System
          <br />
          Version 1.0
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Student Dashboard</h2>
            <p>Manage your student information</p>
          </div>

          <div className="admin-profile">
            <div className="avatar">A</div>
            <span>Administrator</span>
          </div>
        </header>

        <section className="dashboard">
          <div className="welcome">
            <div>
              <h1>Welcome Back, Admin!</h1>
              <p>Here is an overview of your student records.</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setForm(emptyForm);
                setEditingId(null);
                setShowForm(true);
              }}
            >
              <UserPlus size={18} />
              Add Student
            </button>
          </div>

          <div className="stats">
            <div className="stat-card">
              <div className="stat-icon blue">
                <Users />
              </div>
              <div>
                <p>Total Students</p>
                <h2>{students.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <GraduationCap />
              </div>
              <div>
                <p>Male Students</p>
                <h2>
                  {students.filter((s) => s.gender === "Male").length}
                </h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <Users />
              </div>
              <div>
                <p>Female Students</p>
                <h2>
                  {students.filter((s) => s.gender === "Female").length}
                </h2>
              </div>
            </div>
          </div>

          <section className="table-container">
            <div className="table-header">
              <div>
                <h2>Student Records</h2>
                <p>View and manage registered students.</p>
              </div>

              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>Course</th>
                    <th>Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student, index) => (
                      <tr key={student.id}>
                        <td>{index + 1}</td>
                        <td className="student-name">{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.phone}</td>
                        <td>{student.gender}</td>
                        <td>{student.course}</td>
                        <td>{student.year}</td>
                        <td>
                          <div className="actions">
                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(student)}
                              title="Edit student"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(student.id)}
                              title="Delete student"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="empty">
                        No students found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <div>
                  <h2>
                    {editingId ? "Update Student" : "Register Student"}
                  </h2>
                  <p>Enter the student's information below.</p>
                </div>

                <button
                  className="close-btn"
                  onClick={() => setShowForm(false)}
                >
                  <X />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Gender</label>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Course</label>
                    <select
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select course</option>
                      <option value="Software Engineering">
                        Software Engineering
                      </option>
                      <option value="Information Technology">
                        Information Technology
                      </option>
                      <option value="Computer Science">
                        Computer Science
                      </option>
                      <option value="Business Information Technology">
                        Business Information Technology
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Academic Year</label>
                    <select
                      name="year"
                      value={form.year}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select year</option>
                      <option value="Year 1">Year 1</option>
                      <option value="Year 2">Year 2</option>
                      <option value="Year 3">Year 3</option>
                      <option value="Year 4">Year 4</option>
                    </select>
                  </div>
                </div>

                <div className="form-buttons">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="save-btn">
                    <Save size={18} />
                    {editingId ? "Update Student" : "Save Student"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
