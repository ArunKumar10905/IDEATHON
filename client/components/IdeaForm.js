"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api";

const IdeaForm = ({ initialData, onSuccess, onCancel }) => {
    const { getToken } = useAuth();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Other",
        difficulty: "Medium",
        techStack: "",
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || "",
                description: initialData.description || "",
                category: initialData.category || "Other",
                difficulty: initialData.difficulty || "Medium",
                techStack: Array.isArray(initialData.techStack) ? initialData.techStack.join(", ") : "",
            });
        } else {
            setFormData({
                title: "",
                description: "",
                category: "Other",
                difficulty: "Medium",
                techStack: "",
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.description.trim()) {
            toast.error("Title and Description are required");
            return;
        }

        setLoading(true);

        const dataToSend = {
            title: formData.title.trim(),
            description: formData.description.trim(),
            category: formData.category,
            difficulty: formData.difficulty,
            techStack: formData.techStack
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
        };

        try {
            const token = await getToken();
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            };

            if (initialData) {
                await axios.put(
                    `${API_URL}/ideas/${initialData._id}`,
                    dataToSend,
                    config
                );
                toast.success("Idea Updated Successfully!");
            } else {
                await axios.post(`${API_URL}/ideas`, dataToSend, config);
                toast.success("Idea Created Successfully!");
            }
            onSuccess();
        } catch (error) {
            console.error("Form submit error:", error);
            toast.error(error.response?.data?.message || "Operation Failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
                {initialData ? "Edit Idea" : "Add New Idea"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Title *</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Enter idea title"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Description *</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        rows="4"
                        placeholder="Describe the idea in detail"
                        required
                    ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                            {["Healthcare", "Education", "Environment", "Finance", "Other"].map(
                                (cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                )
                            )}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Difficulty</label>
                        <select
                            name="difficulty"
                            value={formData.difficulty}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                            {["Easy", "Medium", "Hard"].map((diff) => (
                                <option key={diff} value={diff}>
                                    {diff}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Tech Stack (comma separated)
                    </label>
                    <input
                        type="text"
                        name="techStack"
                        value={formData.techStack}
                        onChange={handleChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="React, Node.js, MongoDB"
                    />
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white mr-2"></div>
                                Saving...
                            </>
                        ) : initialData ? (
                            "Update Idea"
                        ) : (
                            "Create Idea"
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default IdeaForm;
