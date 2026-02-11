import Link from "next/link";
import { format } from "date-fns";

const IdeaCard = ({ idea }) => {
    const { title, description, category, difficulty, createdAt, _id } = idea;

    const difficultyColor = {
        Easy: "bg-green-100 text-green-800",
        Medium: "bg-yellow-100 text-yellow-800",
        Hard: "bg-red-100 text-red-800",
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-transform transform hover:-translate-y-1 hover:scale-105 duration-300 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColor[difficulty]} transition-colors`}>
                    {difficulty}
                </span>
                <span className="text-gray-400 text-xs">
                    {format(new Date(createdAt), "MMM dd, yyyy")}
                </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2 truncate group-hover:text-blue-600 transition-colors">
                {title}
            </h3>
            <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                {description}
            </p>
            <div className="flex justify-between items-center mt-auto">
                <span className="text-sm font-medium text-blue-500 bg-blue-50 px-3 py-1 rounded-md">
                    {category}
                </span>
                <Link
                    href={`/ideas/${_id}`}
                    className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-md hover:shadow-lg"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default IdeaCard;
