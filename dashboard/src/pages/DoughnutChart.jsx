import { Doughnut } from 'react-chartjs-2';

export function DoughnutChart({ value }) {
  const data = {
    datasets: [
      {
        data: [value, 100 - value],
        backgroundColor: ['#f15bb5', '#333'],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false }
    }
  };

  return (
    <div style={{ width: '60px', height: '60px' }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}
