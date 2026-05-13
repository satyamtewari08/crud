"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type Employee = {
  _id?: string;
  name: string;
  email: string;
  position: string;
  salary: string;
};

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
const [hasSearched, setHasSearched] = useState(false);
const [activityStream, setActivityStream] = useState<string[]>([]);

  const [formData, setFormData] = useState<Employee>({
    name: "",
    email: "",
    position: "",
    salary: "",
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const addActivity = (message: string) => {

  const time = new Date().toLocaleTimeString();

  setActivityStream((prev) => [
    `${time} - ${message}`,
    ...prev,
  ]);
};

  const getEmployees = async () => {
    const res = await axios.get("http://localhost:5000/api/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
  //
}, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.position || !formData.salary) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/employees/${editingId}`,
        formData
      );
      addActivity(`Employee updated: ${formData.name}`);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:5000/api/employees", formData);
    }
    addActivity(`Employee added: ${formData.name}`);

    setFormData({
      name: "",
      email: "",
      position: "",
      salary: "",
    });

    getEmployees();
  };

  const deleteEmployee = async (id: string) => {
    const confirmDelete = confirm("Are you sure you want to delete this employee?");
    if (!confirmDelete) return;

    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    addActivity("Employee deleted");
    getEmployees();
  };

  const editEmployee = (employee: Employee) => {
    setFormData(employee);
    setEditingId(employee._id || null);
  };

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    employee.email.toLowerCase().includes(search.toLowerCase()) ||
    employee.position.toLowerCase().includes(search.toLowerCase())
  );

  return ( 
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-blue-300">
            Employee Management
          </h1>
          <p className="text-gray-300 mt-3">
            Add, update, search and delete employees
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl mb-8">
          <h2 className="text-2xl font-semibold mb-5">
            {editingId ? "Update Employee" : "Add New Employee"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Employee Name"
              value={formData.name}
              onChange={handleChange}
              className="bg-white text-black rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Employee Email"
              value={formData.email}
              onChange={handleChange}
              className="bg-white text-black rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="text"
              name="position"
              placeholder="Position"
              value={formData.position}
              onChange={handleChange}
              className="bg-white text-black rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              value={formData.salary}
              onChange={handleChange}
              className="bg-white text-black rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            onClick={handleSubmit}
            className={`mt-5 px-6 py-3 rounded-lg font-semibold shadow-lg transition ${
              editingId
                ? "bg-green-500 hover:bg-green-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {editingId ? "Update Employee" : "Add Employee"}
          </button>
        </div>

        <div className="mb-6">
          <input
  type="text"
  placeholder="Search by name, email or position..."
  value={search}
  onChange={(e) => {
  setSearch(e.target.value);
  setHasSearched(e.target.value.trim() !== "");
  addActivity(`Search: ${e.target.value}`);
  getEmployees();
}}
  className="w-full bg-white text-black rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400"
/>
        </div>

        {hasSearched && (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5"> 
          {filteredEmployees.map((employee) => (
            <div 
              key={employee._id}
              className="bg-white/10 border border-white/20 rounded-2xl p-5 shadow-xl hover:scale-[1.02] transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-blue-300">
                    {employee.name}
                  </h2>
                  <p className="text-gray-300">{employee.email}</p>
                </div>

                <span className="bg-blue-500/30 text-blue-200 px-3 py-1 rounded-full text-sm">
                  {employee.position}
                </span>
              </div>

              <p className="mt-4 text-xl font-semibold text-green-300">
                ₹{employee.salary}
              </p>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => editEmployee(employee)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteEmployee(employee._id!)}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div> )}

       {hasSearched && filteredEmployees.length === 0 && (
  <p className="text-center text-gray-300 mt-10">
    No employees found.
  </p>
)}
      </div>
      
    </main>
  );
}