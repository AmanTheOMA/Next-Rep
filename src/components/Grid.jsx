import React, { useState, useEffect } from "react";
import { workoutProgram as training_plan } from "../utils/index";
import WorkoutCard from "./WorkoutCard";

export default function Grid() {
  const [savedWorkouts, setSavedWorkouts] = useState(null);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const completedWorkouts = Object.keys(savedWorkouts || {}).filter((val) => {
    const entry = savedWorkouts[val];
    return entry.isComplete;
  });

  function HandleSave(index, data) {
    //save to the locsal storage
    const newObj = {
      ...savedWorkouts,
      [index]: {
        ...data,
        isComplete: !!data.isComplete || !!savedWorkouts?.[index]?.isComplete,
      },
    };
    setSavedWorkouts(newObj);
    localStorage.setItem("nextrep", JSON.stringify(newObj));
    setSelectedWorkout(null);
  }

  function HandleComplete(index, data) {
    //complete a workout and allow for the next one to open
    const newObj = {
      ...data,
    };

    newObj.isComplete = true;
    HandleSave(index, newObj);
  }

  useEffect(() => {
    if (!localStorage) {
      return;
    }
    let savedData = {};
    if (localStorage.getItem("nextrep")) {
      savedData = JSON.parse(localStorage.getItem("nextrep"));
    }
    setSavedWorkouts(savedData);
  }, []);

  return (
    <div className="training-plan-grid">
      {Object.keys(training_plan).map((workout, workoutIndex) => {
        const isLocked =
          workoutIndex === 0
            ? false
            : !completedWorkouts.includes(`${workoutIndex - 1}`);
        const type =
          workoutIndex % 3 === 0
            ? "push"
            : workoutIndex % 3 === 1
            ? "pull"
            : "leg";

        const trainingPlan = training_plan[workoutIndex];
        const dayNum =
          workoutIndex < 9 ? "0" + (workoutIndex + 1) : workoutIndex + 1;

        const icon =
          workoutIndex % 3 === 0 ? (
            <i className="fa-solid fa-dumbbell"></i>
          ) : workoutIndex % 3 === 1 ? (
            <i className="fa-solid fa-weight-hanging"></i>
          ) : (
            <i className="fa-solid fa-bolt"></i>
          );

        if (workoutIndex === selectedWorkout) {
          return (
            <WorkoutCard
              key={workoutIndex}
              workoutIndex={workoutIndex}
              trainingPlan={trainingPlan}
              type={type}
              dayNum={dayNum}
              icon={icon}
              handleComplete={HandleComplete}
              handleSave={HandleSave}
              savedWeights={savedWorkouts?.[workoutIndex]?.weights}
            />
          );
        }

        return (
          <button
            onClick={() => {
              if (isLocked) {
                return;
              }
              setSelectedWorkout(workoutIndex);
            }}
            className={"card plan-card " + (isLocked ? "inactive" : "")}
            key={workoutIndex}
          >
            <div className="plan-card-header">
              <p>Day {dayNum}</p>
            </div>
            {isLocked ? <i className="fa-solid fa-lock"></i> : icon}

            <div className="plan-card-header">
              <h4>
                <b>{type} </b>
              </h4>
            </div>
          </button>
        );
      })}
    </div>
  );
}
