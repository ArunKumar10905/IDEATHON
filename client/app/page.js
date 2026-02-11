"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import IdeaCard from "../components/IdeaCard";
import { Search, Filter } from "lucide-react";
import { toast } from "react-toastify";

export default function Home() {
  const [ideas, setIdeas] = useState([]);
  const [filteredIdeas, setFilteredIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");

  const categories = ["All", "Healthcare", "Education", "Environment", "Finance", "Other"];
  const difficulties = ["All", "Easy", "Medium", "Hard"];

  useEffect(() => {
    fetchIdeas();
  }, []);

  useEffect(() => {
    filterIdeas();
  }, [searchTerm, filterCategory, filterDifficulty, ideas]);

  const fetchIdeas = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/ideas");
      setIdeas(data);
      setFilteredIdeas(data);
    } catch (error) {
      toast.error("Failed to load ideas");
    } finally {
      setLoading(false);
    }
  };

  const filterIdeas = () => {
    let result = ideas;

    if (searchTerm) {
      result = result.filter(
        (idea) =>
          idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          idea.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterCategory !== "All") {
      result = result.filter((idea) => idea.category === filterCategory);
    }

    if (filterDifficulty !== "All") {
      result = result.filter((idea) => idea.difficulty === filterDifficulty);
    }

    setFilteredIdeas(result);
  };

  return (
    <div className="space-y-8">
      <header className="text-center py-10 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-3xl shadow-xl">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-fade-in-down">
          Ideathon Idea Bank
        </h1>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
          Explore innovative project ideas to kickstart your Hackathon journey.
        </p>
      </header>

      {/* Search & Filters */}
      <div className="bg-white p-6 rounded-2xl shadow-md space-y-4 md:space-y-0 md:flex md:items-center md:space-x-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for ideas..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <select
            className="px-4 py-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 font-medium"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="px-4 py-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 font-medium"
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
          >
            {difficulties.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Ideas Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredIdeas.map((idea) => (
            <IdeaCard key={idea._id} idea={idea} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">No ideas found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
