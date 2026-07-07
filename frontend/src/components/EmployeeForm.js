import { useState, useEffect } from 'react';
import api from '../api';

const EmployeeForm = ({ employee, onClose, onRefresh }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    position: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        password: '',
        department: employee.department || '',
        position: employee.position || ''
      });
    }
  }, [employee]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (employee) {
        // Update
        await api.put(`/employees/${employee._id}`, formData);
      } else {
        // Create
        await api.post('/employees', formData);
      }
      onRefresh();
      onClose();
    } catch (err) {
      setError(err.response?.data?.msg || 'Error saving employee');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{employee ? 'Edit Employee' : 'Add Employee'}</h2>
        {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1">Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border px-3 py-2 rounded" required />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border px-3 py-2 rounded" required />
          </div>
          {!employee && (
            <div className="mb-4">
              <label className="block mb-1">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full border px-3 py-2 rounded" required />
            </div>
          )}
          <div className="mb-4">
            <label className="block mb-1">Department</label>
            <input type="text" name="department" value={formData.department} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Position</label>
            <input type="text" name="position" value={formData.position} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
          </div>
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;