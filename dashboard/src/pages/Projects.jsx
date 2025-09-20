import './header.css';
import './Overview.css';
import './Projects.css';
import { Link } from 'react-router-dom';

export function Projects() {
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
                    <section class="separator">
                        <div>Projects</div>
                    </section>
                    <section className="recents">
                        <table>
                            <tr>
                                <th>Name</th>
                                <th>Project</th>
                                <th>Feedback</th>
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
                            <tr>
                                <td>User 4</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 5</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 6</td>
                                <td>To-do list</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9733;</td>
                            </tr>
                            <tr>
                                <td>User 7</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 8</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 9</td>
                                <td>To-do list</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9733;</td>
                            </tr>
                            <tr>
                                <td>User 10</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 11</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 12</td>
                                <td>To-do list</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9733;</td>
                            </tr>
                            <tr>
                                <td>User 13</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 14</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 15</td>
                                <td>To-do list</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9733;</td>
                            </tr>
                            <tr>
                                <td>User 16</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 17</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 18</td>
                                <td>To-do list</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9733;</td>
                            </tr>
                            <tr>
                                <td>User 19</td>
                                <td>Cafe website</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 20</td>
                                <td>Blog</td>
                                <td>&#9733;&#9733;&#9733;&#9733;&#9734;</td>
                            </tr>
                            <tr>
                                <td>User 21</td>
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
