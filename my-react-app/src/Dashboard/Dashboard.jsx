import { Link, Outlet, useLocation } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    const location = useLocation();

    // Danh sách bài tập - bạn có thể thêm bài mới vào đây
    const exercises = [
        { id: 'star-rating', title: 'Bài 1: Star Rating' },
        { id: 'modal-popup', title: 'Bài 2: Modal Popup System' },
        { id: 'exercise-3', title: 'Bài 3: Updating...' },
        { id: 'exercise-4', title: 'Bài 4: Updating...' },
    ];

    return (
        <div className="dashboard-container">
            {/* Sidebar chứa các nút elip */}
            <aside className="sidebar">
                <h2 className="sidebar-title">My Projects</h2>
                <nav>
                    {exercises.map((item) => (
                        <Link
                            key={item.id}
                            to={`/${item.id}`}
                            className={`menu-item ${
                                location.pathname === '/' + item.id ? 'active' : ''
                            }`}
                        >
                            {item.title}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Vùng Content - Nơi render StarRating hoặc các bài khác */}
            <main className="content-area">
                <Outlet />
            </main>
        </div>
    );
};

export default Dashboard;