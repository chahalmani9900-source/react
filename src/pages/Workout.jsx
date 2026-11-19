import React, { useState, useEffect } from "react";
import WorkoutCard from "../components/WorkoutCard.jsx";
import Modal from "../components/Modal.jsx";
import StatCard from "../components/StatCard.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { useAppContext } from "../context/contextApi.jsx";
import { validateNumberRange } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import { getExercises } from "../services/workoutService.js";
import { getWorkouts, addWorkout, removeWorkout, updateWorkout } from "../utils/storage.js";
import "./Workout.css";
import "../components/Input.css";
import "../components/Button.css";

function Workout() {
  const showToast = useToast();
  const [exercises, setExercises] = useState([]);
  const [workoutLog, setWorkoutLog] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);

  const [selectedExercise, setSelectedExercise] = useState("");
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(0);
  const [duration, setDuration] = useState(30);

  useEffect(() => {
    async function loadData() {
      const exData = await getExercises();
      setExercises(exData);
    }
    loadData();
    loadWorkouts();
  }, []);

  function loadWorkouts() {
    setWorkoutLog(getWorkouts());
  }

  function resetForm() {
    setSelectedExercise("");
    setSets(3);
    setReps(10);
    setWeight(0);
    setDuration(30);
    setEditingWorkout(null);
  }

  function handleAddWorkout() {
    if (!selectedExercise) {
      showToast("Please select an exercise", "error");
      return;
    }

    const exercise = exercises.find((ex) => ex.id === Number(selectedExercise));
    if (!exercise) return;

    const setsError = validateNumberRange(sets, "Sets", 1, 20);
    if (setsError) {
      showToast(setsError, "error");
      return;
    }

    const repsOrDuration = exercise.isDuration ? duration : reps;
    const repsOrDurationLabel = exercise.isDuration ? "Duration" : "Reps";
    const repsOrDurationError = validateNumberRange(repsOrDuration, repsOrDurationLabel, 1, 200);
    if (repsOrDurationError) {
      showToast(repsOrDurationError, "error");
      return;
    }

    const weightError = validateNumberRange(weight, "Weight", 0, 500);
    if (weightError) {
      showToast(weightError, "error");
      return;
    }

    const caloriesBurned = exercise.isDuration
      ? Math.round(exercise.caloriesPerSet * (duration / 30))
      : exercise.caloriesPerSet * sets;

    const workout = {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      muscleGroup: exercise.muscleGroup,
      sets: Number(sets),
      reps: exercise.isDuration ? Number(duration) : Number(reps),
      weight: Number(weight),
      isDuration: exercise.isDuration || false,
      caloriesBurned,
    };

    if (editingWorkout) {
      updateWorkout(editingWorkout.id, workout);
      showToast("Workout updated! 💪", "success");
    } else {
      addWorkout(workout);
      showToast("Workout logged! 💪", "success");
    }

    loadWorkouts();
    setShowModal(false);
    resetForm();
  }

  function handleDeleteWorkout(id) {
    removeWorkout(id);
    loadWorkouts();
    showToast("Workout deleted", "info");
  }

  function handleEditWorkout(workout) {
    setEditingWorkout(workout);
    setSelectedExercise(String(workout.exerciseId));
    setSets(workout.sets);
    setReps(workout.reps);
    setWeight(workout.weight);
    if (workout.isDuration) setDuration(workout.reps);
    setShowModal(true);
  }

  function openAddModal() {
    resetForm();
    setShowModal(true);
  }

  const today = new Date().toDateString();
  const todayWorkouts = workoutLog.filter((w) => new Date(w.date).toDateString() === today);
  const pastWorkouts = workoutLog.filter((w) => new Date(w.date).toDateString() !== today);

  const todayCalories = todayWorkouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);

  const currentExercise = exercises.find((ex) => ex.id === Number(selectedExercise));

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>💪 Workout Tracker</h1>
        <p>Log your exercises and track your progress</p>
      </div>

      <div className="stats-grid">
        <StatCard title="Today's Workouts" value={todayWorkouts.length} color="#7C3AED" />
        <StatCard title="Calories Burned" value={todayCalories} unit="kcal" color="#F472B6" />
        <StatCard title="Total Workouts" value={workoutLog.length} color="#60A5FA" />
      </div>

      <div style={{ marginBottom: "24px" }}>
        <Button variant="primary" onClick={openAddModal}>
          + Add Workout
        </Button>
      </div>

      <Card
        title="Today's Workouts"
        className="mb-20"
        action={<span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{todayCalories} kcal burned</span>}
        style={{ marginBottom: "20px" }}
      >
        {todayWorkouts.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {todayWorkouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onDelete={handleDeleteWorkout}
                onEdit={handleEditWorkout}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🏋️</div>
            <p>No workouts logged today. Start by clicking "Add Workout"!</p>
          </div>
        )}
      </Card>

      {pastWorkouts.length > 0 && (
        <Card title="Workout History">
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {pastWorkouts.slice(0, 20).map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onDelete={handleDeleteWorkout}
              />
            ))}
          </div>
        </Card>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => { setShowModal(false); resetForm(); }}
        title={editingWorkout ? "Edit Workout" : "Add Workout"}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="form-group">
            <label>Exercise</label>
            <select value={selectedExercise} onChange={(e) => setSelectedExercise(e.target.value)}>
              <option value="">Select an exercise...</option>
              {exercises.map((ex) => (
                <option key={ex.id} value={ex.id}>{ex.name} ({ex.muscleGroup})</option>
              ))}
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div className="form-group">
              <label>Sets</label>
              <input type="number" value={sets} onChange={(e) => setSets(e.target.value)} min="1" max="20" />
            </div>
            <div className="form-group">
              <label>{currentExercise?.isDuration ? "Duration (min)" : "Reps"}</label>
              <input
                type="number"
                value={currentExercise?.isDuration ? duration : reps}
                onChange={(e) => currentExercise?.isDuration ? setDuration(e.target.value) : setReps(e.target.value)}
                min="1"
                max="200"
              />
            </div>
          </div>

          {!currentExercise?.isDuration && (
            <div className="form-group">
              <label>Weight (kg) — 0 for bodyweight</label>
              <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} min="0" max="500" />
            </div>
          )}

          {currentExercise && (
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              Est. calories burned: {currentExercise.isDuration
                ? Math.round(currentExercise.caloriesPerSet * (duration / 30))
                : currentExercise.caloriesPerSet * sets} kcal
            </p>
          )}

          <button className="btn btn-primary btn-full" onClick={handleAddWorkout}>
            {editingWorkout ? "Update Workout" : "Log Workout"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Workout;
