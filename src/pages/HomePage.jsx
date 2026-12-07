
import { Link } from "react-router";

function HomePage() {
    return (
        <div className="flex justify-center py-8">
            <div className="card bg-base-100 shadow-sm w-full max-w-2xl">
                <div className="card-body items-center text-center">
                    <h1 className="card-title text-3xl">
                        Інтерактивний світлофор
                    </h1>

                    <p className="text-base-content/70">
                        Це навчальний застосунок інтерактивного світлофора.
                        Використовуйте меню для переходу до світлофора
                        та перегляду статистики.
                    </p>

                    <div className="card-actions justify-center mt-4">
                        <Link to="/traffic-light" className="btn btn-primary">
                            Відкрити світлофор
                        </Link>

                        <Link to="/stats" className="btn btn-outline">
                            Переглянути статистику
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
