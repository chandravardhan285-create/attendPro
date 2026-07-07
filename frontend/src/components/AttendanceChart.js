import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AttendanceChart = ({ records }) => {
  // Group by date
  const dateMap = {};
  records.forEach(r => {
    const date = new Date(r.date).toLocaleDateString();
    if (!dateMap[date]) {
      dateMap[date] = { present: 0, absent: 0 };
    }
    if (r.status === 'present') dateMap[date].present++;
    else dateMap[date].absent++;
  });

  const dates = Object.keys(dateMap);
  const presentData = dates.map(d => dateMap[d].present);
  const absentData = dates.map(d => dateMap[d].absent);

  const data = {
    labels: dates,
    datasets: [
      {
        label: 'Present',
        data: presentData,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
      {
        label: 'Absent',
        data: absentData,
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Attendance Overview' }
    }
  };

  return <Bar data={data} options={options} />;
};

export default AttendanceChart;