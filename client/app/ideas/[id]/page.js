"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { ArrowLeft, Calendar, Tag, BarChart2 } from "lucide-react";
import { format } from "date-fns";
import { toast } from "react-toastify";

export default function IdeaDetails() {
    const { id } = useParams();
    const router = useRouter();
    const [idea, setIdea] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchIdea();
    }, [id]);

    const fetchIdea = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/ideas/${id}`); // Ensure backend is running
            // If deployed, use env variable
            setIdea(data);
        } catch (error) {
            toast.error("Idea not found");
            router.push("/");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-64 text-gray-500">Loading details...</div>;
    if (!idea) return <div className="text-center py-20 text-gray-500">Idea not found.</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <button
                onClick={() => router.back()}
                className="flex items-center text-gray-600 hover:text-blue-600 mb-6 transition font-medium"
            >
                <ArrowLeft className="mr-2" size={20} />
                Back to Ideas
            </button>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="p-8 md:p-12">
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                            <Tag size={14} className="mr-1" />
                            {idea.category}
                        </span>
                        <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${idea.difficulty === "Easy"
                                    ? "bg-green-100 text-green-700"
                                    : idea.difficulty === "Medium"
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-red-100 text-red-700"
                                }`}
                        >
                            <BarChart2 size={14} className="mr-1" />
                            {idea.difficulty}
                        </span>
                        <span className="text-gray-400 text-sm flex items-center ml-auto">
                            <Calendar size={14} className="mr-1" />
                            {format(new Date(idea.createdAt), "MMMM dd, yyyy")}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                        {idea.title}
                    </h1>

                    <div className="prose prose-lg max-w-none text-gray-600 mb-8 leading-relaxed">
                        {idea.description.split('\n').map((paragraph, idx) => (
                            paragraph ? <p key={idx} className="mb-4">{paragraph}</p> : <br key={idx} />
                        ))}
                    </div>

                    {idea.techStack && idea.techStack.length > 0 && (
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">Recommended Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {idea.techStack.map((tech, index) => (
                                    <span
                                        key={index}
                                        className="bg-white border border-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium shadow-sm"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
