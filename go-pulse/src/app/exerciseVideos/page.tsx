"use client";

import { useState } from "react";
import YouTubePlayer from "../components/YouTubePlayer";
import Link from "next/link";

export default function ExerciseVideosPage() {

    const [videoId, setVideoId] = useState<string>("M7lc1UVf-VE"); // Default videoId

    const handleVideoSelection = (selectedVideoId: string) => {
      setVideoId(selectedVideoId); // Update videoId based on selection
    };

    return (
      <main className="p-20">
        {/* Navigation Bar */}
        <nav className="bg-gray-800 text-white p-4 flex space-x-4">
            <Link href="/" className="hover:underline">
            Home
            </Link>
            <Link href="/exerciseVideos" className="hover:underline">
            Info
            </Link>
            <Link href="/about" className="hover:underline">
            About
            </Link>
        </nav>

        <h1 className="text-2xl font-bold">Exercise Videos</h1>
        <p>This is the Exercise Videos page.</p>

        {/* Video Selection Dropdown */}
        <select
            onChange={(e) => handleVideoSelection(e.target.value)}
            defaultValue={videoId}
            className="mb-6"
        >
            <option value="M7lc1UVf-VE">Video 1</option>
            <option value="dQw4w9WgXcQ">Video 2</option>
            <option value="gMgvBspQ9lk">Video 3</option>
        </select>

        <YouTubePlayer videoId={videoId} />
      </main>
    );
  }