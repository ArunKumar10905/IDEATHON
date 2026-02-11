"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import IdeaForm from "../../components/IdeaForm";
import { toast } from "react-toastify";
import { Plus, Edit, Trash2, X, Download } from "lucide-react";

const API_URL = "http://localhost:5000/api";

export default function Dashboard() {
    const { user, loading: authLoading, getToken } = useAuth();
    const [ideas, setIdeas] = useState([]);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [editingIdea, setEditingIdea] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/login");
        } else if (user) {
            fetchIdeas();
        }
    }, [user, authLoading, router]);

    const fetchIdeas = async () => {
        try {
            const { data } = await axios.get(`${API_URL}/ideas`);
            setIdeas(data);
        } catch (error) {
            toast.error("Failed to fetch ideas");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this idea?")) return;
        try {
            const token = await getToken();
            await axios.delete(`${API_URL}/ideas/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Idea deleted");
            fetchIdeas();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete idea");
        }
    };

    const handleEdit = (idea) => {
        setEditingIdea(idea);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingIdea(null);
        setIsModalOpen(true);
    };

    const handleSuccess = () => {
        setIsModalOpen(false);
        setEditingIdea(null);
        fetchIdeas();
    };

    // Export ideas to CSV
    const handleExportCSV = () => {
        if (ideas.length === 0) {
            toast.info("No ideas to export");
            return;
        }
        const headers = ["Title", "Description", "Category", "Difficulty", "Tech Stack", "Created At"];
        const csvRows = [
            headers.join(","),
            ...ideas.map((idea) =>
                [
                    `"${idea.title.replace(/"/g, '""')}"`,
                    `"${idea.description.replace(/"/g, '""')}"`,
                    idea.category,
                    idea.difficulty,
                    `"${(idea.techStack || []).join("; ")}"`,
                    new Date(idea.createdAt).toLocaleDateString(),
                ].join(",")
            ),
        ];
        const csvString = csvRows.join("\n");
        const blob = new Blob([csvString], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ideas_export.csv";
        a.click();
        URL.revokeObjectURL(url);
        toast.success("Ideas exported to CSV!");
    };

    if (authLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!user) return null; // Redirect handled in useEffect

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                <div className="flex gap-3">
                    <button
                        onClick={handleExportCSV}
                        className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-md hover:shadow-lg"
                    >
                        <Download size={18} />
                        <span>Export CSV</span>
                    </button>
                    <button
                        onClick={handleAdd}
                        className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-md hover:shadow-lg"
                    >
                        <Plus size={20} />
                        <span>Add New Idea</span>
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-sm font-semibold">
                            <tr>
                                <th className="px-6 py-4">Title</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Difficulty</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                        <div className="flex justify-center">
                                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
                                        </div>
                                    </td>
                                </tr>
                            ) : ideas.length > 0 ? (
                                ideas.map((idea) => (
                                    <tr key={idea._id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-medium text-gray-800">{idea.title}</td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs font-semibold">
                                                {idea.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 rounded text-xs font-semibold ${idea.difficulty === "Easy"
                                                        ? "bg-green-100 text-green-700"
                                                        : idea.difficulty === "Medium"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {idea.difficulty}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-3">
                                            <button
                                                onClick={() => handleEdit(idea)}
                                                className="text-blue-500 hover:text-blue-700 transition inline-flex"
                                                title="Edit"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(idea._id)}
                                                className="text-red-500 hover:text-red-700 transition inline-flex"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                        No ideas found. Start by adding one!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-scale-up">
                        <button
                            onClick={() => {
                                setIsModalOpen(false);
                                setEditingIdea(null);
                            }}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition z-10"
                        >
                            <X size={24} />
                        </button>
                        <div className="p-1">
                            <IdeaForm
                                initialData={editingIdea}
                                onSuccess={handleSuccess}
                                onCancel={() => {
                                    setIsModalOpen(false);
                                    setEditingIdea(null);
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
