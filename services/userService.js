function computeBMI(heightCm, weightKg) {
  const h = Number(heightCm) / 100
  const bmi = +(Number(weightKg) / (h * h)).toFixed(2)
  const category = bmi < 18.5 ? 'underweight' : (bmi < 25 ? 'normal' : 'overweight')
  return { bmi, category }
}
module.exports = { computeBMI }
