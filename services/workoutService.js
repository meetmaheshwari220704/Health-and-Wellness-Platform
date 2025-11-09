const workouts = {
  underweight: [
    "Focus on strength training 3-4 times a week",
    "Compound lifts: squats, deadlifts, bench press",
    "Progressive overload and adequate rest",
    "Limit excessive cardio to save calories"
  ],
  normal: [
    "Mix of cardio and strength training 3-5 times a week",
    "Include flexibility: yoga or stretching sessions",
    "Moderate jogging, cycling or swimming",
    "Balanced routine to maintain fitness"
  ],
  overweight: [
    "Start with low-impact cardio: brisk walking, cycling",
    "Include HIIT sessions 2-3 times a week as fitness improves",
    "Add strength training to preserve muscle mass",
    "Increase daily activity and track progress"
  ]
}
function getWorkouts(category) {
  return workouts[category] || workouts.normal
}
module.exports = { getWorkouts }
