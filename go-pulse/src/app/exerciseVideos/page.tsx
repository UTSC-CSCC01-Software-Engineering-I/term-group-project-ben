"use client";

import { useEffect, useState } from "react";
import YouTubePlayer from "../components/YouTubePlayer";
import Link from "next/link";

export default function ExerciseVideosPage() {

    const [videoId, setVideoId] = useState<string>("M7lc1UVf-VE"); // Default videoId
    const [exercises, setExercises] = useState<{ id: number; name: string; youtube_url: string }[]>([]); // Store exercises

    const handleVideoSelection = (selectedVideoId: string) => {
      setVideoId(selectedVideoId); // Update videoId based on selection
    };

    useEffect(() => {
      async function fetchExercises() {
          try {
              const response = await fetch("/api/exercises");
              const data = await response.json();

              if (response.ok) {
                  setExercises(data); // Store retrieved exercises
                  if (data.length > 0) {
                      //console.log(data[0].youtube_url);
                      setVideoId(data[0].youtube_url); // Set default video to first exercise
                  }
              } else {
                  console.error("Failed to fetch exercises");
              }
          } catch (error) {
              console.error("Error fetching exercises:", error);
          }
      }

      fetchExercises();
  }, []);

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
      {exercises.length > 0 ? (
          <select
              onChange={(e) => handleVideoSelection(e.target.value)}
              value={videoId}
              className="mb-6"
          >
              {exercises.map((exercise) => (
                  <option key={exercise.id} value={exercise.youtube_url}>
                      {exercise.name}
                  </option>
              ))}
          </select>
      ) : (
          <p>Loading exercises...</p>
      )}

      <YouTubePlayer videoId={videoId} />
  </main>
);
  }