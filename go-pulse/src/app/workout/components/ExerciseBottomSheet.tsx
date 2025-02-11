'use client';

import ExerciseData from '@/app/models/ExerciseData';
import { faHeart } from '@fortawesome/free-regular-svg-icons/faHeart';
import { faHeart as faSolidHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';

interface Props {
  className?: string;
  data: ExerciseData;
}

export default function ExerciseBottomSheet({ className, data }: Props) {
  const [isLiked, setIsLiked] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(`${data.mins ?? 0}m 0s`);

  const onLikedButtonClicked = () => {
    setIsLiked(!isLiked);
  };

  useEffect(() => {
    const startTimedExercise = () => {
      const start = Date.now();
      const minsInMillis = (data.mins ?? 0) * 60 * 1000;

      const timerId = setInterval(() => {
        const elapsedMillis = Date.now() - start;
        if (elapsedMillis >= minsInMillis) {
          clearInterval(timerId);
          setTimeRemaining(`0m 0s`);
          return timerId;
        }

        const timeLeft = new Date(minsInMillis - elapsedMillis);
        const minsLeft = timeLeft.getMinutes();
        const secsLeft = timeLeft.getSeconds();
        setTimeRemaining(`${minsLeft}m ${secsLeft}s`);
      }, 1000);

      return timerId;
    };

    if (data.exerciseType === 'Timed') {
      const timerId = startTimedExercise();
      return () => {
        clearInterval(timerId);
      };
    }
  }, [data.exerciseType, data.mins]);

  return (
    <div
      className={`${className ?? ''} flex p-5 flex-col rounded-3xl bg-gray-100`}
    >
      <h1 className="text-xl flex-initial">{data.exerciseName}</h1>
      <div className="flex-auto flex flex-col gap-2 items-center justify-center">
        <p className="text-sm text-center">Time Remaining:</p>
        <p className="text-4xl text-center">{timeRemaining}</p>
      </div>
      <p className="flex-auto text-justify text-sm h-fit">
        {data.exerciseDescription}
      </p>
      <div className="flex flex-row justify-between items-stretch py-10 w-full gap-5 px-2">
        <button
          className="px-2 border-gray-200 border bg-white rounded-md w-fit h-fit"
          onClick={onLikedButtonClicked}
        >
          <div className="w-5 h-5 my-3 mx-7">
            <FontAwesomeIcon
              icon={isLiked ? faSolidHeart : faHeart}
              color={isLiked ? 'red' : 'gray'}
              fixedWidth
            />
          </div>
        </button>
        <div className="flex-initial flex gap-0 min-w-48 w-full max-w-64">
          <button className="bg-green-600 rounded-l-md h-full w-full max-w-32 border border-r-2 border-green-800 text-white hover:bg-green-700 transition-colors">
            Pause
          </button>
          <button className="bg-green-600 rounded-r-md h-full w-full max-w-32 border border-green-700 text-white hover:bg-green-700 transition-colors">
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
