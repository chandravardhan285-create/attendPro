import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import EmployeeForm from './EmployeeForm';
import { exportCSV } from '../utils/exportCSV';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState({ total: 0, present: 0, absent: 0 });
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetchEmployees();
    fetchStats();
  }, []);

  const fetchEmployees = async () => {
    const res = await api.get('/employees');
    setEmployees(res.data);
    setFiltered(res.data);
  };

  const fetchStats = async () => {
    const res = await api.get('/attendance/stats');
    setStats(res.data);
  };

  useEffect(() => {
    setFiltered(employees.filter(emp =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase())
    ));
  }, [search, employees]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this employee?')) {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    }
  };

  const handleEdit = (emp) => {
    setEditing(emp);
    setShowForm(true);
  };

  const handleExport = () => {
    const data = employees.map(e => ({
      Name: e.name,
      Email: e.email,
      Department: e.department,
      Position: e.position,
      Joined: new Date(e.createdAt).toLocaleDateString()
    }));
    exportCSV(data, 'employees');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex space-x-4">
          <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-blue-600 text-white px-4 py-2 rounded">Add Employee</button>
          <button onClick={handleExport} className="bg-green-600 text-white px-4 py-2 rounded">Export CSV</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Total Employees</h3>
          <p className="text-3xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Present Today</h3>
          <p className="text-3xl font-bold text-green-600">{stats.present}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500">Absent Today</h3>
          <p className="text-3xl font-bold text-red-600">{stats.absent}</p>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/3 border px-4 py-2 rounded mb-6"
      />

      {/* Employee Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Department</th>
              <th className="px-6 py-3 text-left">Position</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(emp => (
              <tr key={emp._id} className="border-b">
                <td className="px-6 py-4">{emp.name}</td>
                <td className="px-6 py-4">{emp.email}</td>
                <td className="px-6 py-4">{emp.department || '-'}</td>
                <td className="px-6 py-4">{emp.position || '-'}</td>
                <td className="px-6 py-4 space-x-2">
                  <button onClick={() => handleEdit(emp)} className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(emp._id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <EmployeeForm
          employee={editing}
          onClose={() => setShowForm(false)}
          onRefresh={fetchEmployees}
        />
      )}
    </div>
  );
};

export default Dashboard;