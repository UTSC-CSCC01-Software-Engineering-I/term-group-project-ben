import ExerciseData from "@/app/models/ExerciseData";


interface Props {
  className?: string;
  data: ExerciseData;
}

export default function ExerciseBottomSheet({ className, data }: Props) {
  return (
    <div className={className ?? ''}>
      
    </div>    
  );
}
