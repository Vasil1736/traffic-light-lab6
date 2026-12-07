
import { Link } from "react-router";

function NotFoundPage() {
    return (
        <div className="hero min-h-[60vh]">
            <div className="hero-content text-center">
                <div className="max-w-md">
                    <h1 className="text-6xl font-bold text-primary">
                        404
                    </h1>

                    <h2 className="text-2xl font-semibold mt-4">
                        Сторінку не знайдено
                    </h2>

                    <p className="py-4 text-base-content/70">
                        Такої сторінки не існує.
                    </p>

                    <Link to="/" className="btn btn-primary">
                        Повернутися на головну
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default NotFoundPage;
