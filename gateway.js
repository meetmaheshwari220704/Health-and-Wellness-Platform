const express = require('express')
const path = require('path')
const user = require('./services/userService')
const nutrition = require('./services/nutritionService')
const workout = require('./services/workoutService')
const progress = require('./services/progressService')
const app = express()
app.use(express.json())
app.use('/', express.static(path.join(__dirname, 'frontend')))
app.post('/api/plan', (req, res) => {
  const { name, height, weight } = req.body
  if (!height || !weight) return res.status(400).json({ error: 'height and weight required' })
  const bmiObj = user.computeBMI(height, weight)
  progress.add({ name: name || 'Guest', bmi: bmiObj.bmi, category: bmiObj.category })
  const diet = nutrition.getDiet(bmiObj.category)
  const workouts = workout.getWorkouts(bmiObj.category)
  res.json({ name: name || 'Guest', height, weight, bmi: bmiObj.bmi, category: bmiObj.category, diet, workouts })
})
app.get('/api/diet/:category', (req, res) => {
  res.json({ category: req.params.category, diet: nutrition.getDiet(req.params.category) })
})
app.get('/api/workout/:category', (req, res) => {
  res.json({ category: req.params.category, workouts: workout.getWorkouts(req.params.category) })
})
app.post('/api/progress', (req, res) => {
  const { name, bmi } = req.body
  if (!name || bmi === undefined) return res.status(400).json({ error: 'name and bmi required' })
  progress.add({ name, bmi, category: bmi < 18.5 ? 'underweight' : (bmi < 25 ? 'normal' : 'overweight') })
  res.json({ message: 'saved' })
})
app.get('/api/progress/:name', (req, res) => {
  res.json(progress.get(req.params.name))
})
app.listen(8080)
