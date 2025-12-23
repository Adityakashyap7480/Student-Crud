"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
const Student = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    class: "",
    phone: "",
    password: "",
  });
  const [editingId, setEditingId] = useState(null);
  const API_URL = "http://localhost:5000/students";

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new student
  const handleAdd = async () => {
    try {
      const res = await axios.post(API_URL, form);
      setStudents([res.data, ...students]);
      setForm({ name: "", email: "", class: "", phone: "", password: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (student: any) => {
    setForm({
      name: student.name,
      email: student.email,
      class: student.class,
      phone: student.phone,
      password: student.password,
    });
    setEditingId(student._id);
  };

  // Update student
  const handleUpdate = async () => {
    try {
      const res = await axios.patch(`${API_URL}/${editingId}`, form);
      setStudents(
        students.map((s: any) => (s._id === editingId ? res.data : s))
      );
      setEditingId(null);
      setForm({ name: "", email: "", phone: "", class: "", password: "" });
    } catch (err) {
      console.error(err);
    }
  };

  // Delete student
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setStudents(students.filter((s: any) => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Student CRUD App</h1>

      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={{ border: "2px solid black" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ border: "2px solid black" }}
        />

        <input
          type="number"
          name="phone"
          placeholder="phone"
          value={form.phone}
          onChange={handleChange}
          style={{ border: "2px solid black" }}
        />

        <input
          type="text"
          name="class"
          placeholder="Class"
          value={form.class}
          onChange={handleChange}
          style={{ border: "2px solid black" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{ border: "2px solid black" }}
        />
        
        {editingId ? (
          <button onClick={handleUpdate}>Update Student</button>
        ) : (
          <button onClick={handleAdd}>Add Student</button>
        )}
      </div>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>phone</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student: any) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>{student.class}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button onClick={() => handleDelete(student._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Student;
