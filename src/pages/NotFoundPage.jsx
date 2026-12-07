
import { Link } from "react-router";

function NotFoundPage() {
    return (
        <div>
            <h1>404 — Сторінку не знайдено</h1>
            <p>Такої сторінки не існує.</p>
            <Link to="/">Повернутися на головну</Link>
        </div>
    );
}

export default NotFoundPage;
