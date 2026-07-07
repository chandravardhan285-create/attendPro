import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

const EmployeeDashboard = () => {
  const [records, setRecords] = useState([]);
  const [todayStatus, setTodayStatus] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const res = await api.get('/attendance/me');
    setRecords(res.data);
    // Check if checked in today
    const today = new Date().toDateString();
    const todayRecord = res.data.find(r => new Date(r.date).toDateString() === today);
    if (todayRecord) {
      setTodayStatus({
        checkedIn: !!todayRecord.checkIn,
        checkedOut: !!todayRecord.checkOut,
        record: todayRecord
      });
    } else {
      setTodayStatus({ checkedIn: false, checkedOut: false });
    }
  };

  const handleCheckIn = async () => {
    await api.post('/attendance/checkin');
    fetchRecords();
  };

  const handleCheckOut = async () => {
    await api.put('/attendance/checkout');
    fetchRecords();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Attendance</h1>
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">Today's Status</h2>
        <div className="flex items-center space-x-4">
          {todayStatus?.checkedIn ? (
            <span className="text-green-600 font-bold">Checked In at {new Date(todayStatus.record.checkIn).toLocaleTimeString()}</span>
          ) : (
            <button onClick={handleCheckIn} className="bg-blue-600 text-white px-4 py-2 rounded">Check In</button>
          )}
          {todayStatus?.checkedIn && !todayStatus?.checkedOut && (
            <button onClick={handleCheckOut} className="bg-orange-500 text-white px-4 py-2 rounded">Check Out</button>
          )}
          {todayStatus?.checkedOut && (
            <span className="text-gray-600">Checked Out at {new Date(todayStatus.record.checkOut).toLocaleTimeString()}</span>
          )}
        </div>
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Check In</th>
              <th className="px-6 py-3 text-left">Check Out</th>
              <th className="px-6 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r._id} className="border-b">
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

export default EmployeeDashboard;