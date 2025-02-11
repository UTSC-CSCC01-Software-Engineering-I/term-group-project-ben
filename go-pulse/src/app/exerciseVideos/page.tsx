"use client";

import { useEffect, useState } from "react";
import YouTubePlayer from "../components/YouTubePlayer";
import NavBar from "../components/NavBar";
import ExerciseSelector from "../components/ExerciseSelector";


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
            <NavBar />

            <h1 className="text-2xl font-bold">Exercise Videos</h1>
            <p>This is the Exercise Videos page.</p>

            {/* Video Selection Dropdown */}
            {exercises.length > 0 ? (
                <>
                    <ExerciseSelector 
                        exercises={exercises} 
                        selectedVideoId={videoId} 
                        onSelect={setVideoId} 
                    />

                    {/* Render YouTube Player only if exercises exist */}
                    <YouTubePlayer videoId={videoId} />
                </>
            ) : (
                <p>Loading exercises...</p>
            )}
        </main>
    );
}