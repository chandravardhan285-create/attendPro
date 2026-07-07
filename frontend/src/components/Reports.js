import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import AttendanceChart from './AttendanceChart';
import { exportCSV } from '../utils/exportCSV';

const Reports = () => {
  const [records, setRecords] = useState([]);
  const [fromDate, setFromDate] = useState(new Date(new Date().setMonth(new Date().getMonth() - 1)));
  const [toDate, setToDate] = useState(new Date());
  const [employeeFilter, setEmployeeFilter] = useState('');
  const [employees, setEmployees] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchEmployees();
    fetchReports();
  }, []);

  const fetchEmployees = async () => {
    const res = await api.get('/employees');
    setEmployees(res.data);
  };

  const fetchReports = async () => {
    const params = {};
    if (fromDate) params.from = fromDate.toISOString().split('T')[0];
    if (toDate) params.to = toDate.toISOString().split('T')[0];
    if (employeeFilter) params.employee = employeeFilter;
    const res = await api.get('/attendance/reports', { params });
    setRecords(res.data);
  };

  const handleExport = () => {
    const data = records.map(r => ({
      Employee: r.employee?.name || 'Unknown',
      Email: r.employee?.email || '',
      Date: new Date(r.date).toLocaleDateString(),
      CheckIn: r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-',
      CheckOut: r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-',
      Status: r.status
    }));
    exportCSV(data, 'attendance_report');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Attendance Reports</h1>
      <div className="bg-white p-6 rounded shadow mb-8">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">From</label>
            <DatePicker selected={fromDate} onChange={date => setFromDate(date)} className="border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">To</label>
            <DatePicker selected={toDate} onChange={date => setToDate(date)} className="border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Employee</label>
            <select value={employeeFilter} onChange={e => setEmployeeFilter(e.target.value)} className="border px-3 py-2 rounded">
              <option value="">All Employees</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.name}</option>
              ))}
            </select>
          </div>
          <button onClick={fetchReports} className="bg-blue-600 text-white px-4 py-2 rounded">Filter</button>
          <button onClick={handleExport} className="bg-green-600 text-white px-4 py-2 rounded">Export CSV</button>
        </div>
      </div>

      {/* Chart */}
      <div className="mb-8">
        <AttendanceChart records={records} />
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Employee</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Check In</th>
              <th className="px-6 py-3 text-left">Check Out</th>
              <th className="px-6 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r._id} className="border-b">
                <td className="px-6 py-4">{r.employee?.name || 'Unknown'}</td>
                <td className="px-6 py-4">{new Date(r.date).toLocaleDateString()}</td>
                <td className="px-6 py-4">{r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-'}</td>
                <td className="px-6 py-4">{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-'}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${r.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;