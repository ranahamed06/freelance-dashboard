import './header.css';
import { Chart as ChartJS } from 'chart.js/auto';
import { Bar, Doughnut } from 'react-chartjs-2';
import './Overview.css';
import sourceData from "./sourceData.json";
import { Link } from 'react-router-dom';
import { DoughnutChart } from './DoughnutChart';

export function Overview() {
    return (
        <>
            <header>
                <p>Dashboard</p>
            </header>
            <main className="homepage">
                <aside>
                    <Link to="/" className="option">Dashboard</Link>
                    <Link to="/projects" className="option">Projects</Link>
                </aside>
                <section className='main-grid'>
                    <section className="summary-cards">
                        <div className='card'>
                            <DoughnutChart value={90} />
                            <p>Total Projects</p>
                        </div>
                        <div className='card'>
                            <DoughnutChart value={80} />
                            <p>Earnings</p>
                        </div>
                        <div className='card'>
                            <DoughnutChart value={23} />
                            <p>Tasks Due</p>
                        </div>
                    </section>

                    <section className="chart-container">
                        <div className="chart-box">
                            <Bar
                                data={{
                                    labels: sourceData.map((data) => data.label),
                                    datasets: [
                                        {
                                            label: "Count",
                                            data: sourceData.map((data) => data.value),
                                            backgroundColor: [
                                                "rgba(155, 93, 229, 0.8)",
                                                "rgba(241, 91, 181, 0.8)",
                                                "rgba(255, 255, 255, 0.8)"
                                            ]
                                        }
                                    ]
                                }}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                }}
                            />
                        </div>
                    </section>

                    <section className="separator">
                        <div>Recent Activities</div>
                    </section>
                    <section className="recents">
                        <table>
                            <tr>
                                <th>Name</th>
                                <th>Project</th>
                                <th>Feedback (/5)</th>
                            </tr>
                            <tr>
                                <td>User 1</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 2</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 3</td>
                                <td>To-do list</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9733;</td>
                            </tr>
                        </table>
                    </section>
                </section>
            </main>
        </>
    );
}