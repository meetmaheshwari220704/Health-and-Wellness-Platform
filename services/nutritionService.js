const diets = {
  underweight: [
    "Increase calorie intake with nutrient-dense foods",
    "Include healthy fats: avocados, nuts, seeds",
    "Consume protein-rich meals: eggs, dairy, legumes",
    "Have smoothies and shakes between meals"
  ],
  normal: [
    "Maintain a balanced diet with carbs, proteins, fats",
    "Eat plenty of vegetables and fruits",
    "Stay hydrated and avoid excessive processed foods",
    "Keep portion control and regular meal times"
  ],
  overweight: [
    "Reduce added sugars and fried foods",
    "Increase fiber: vegetables, whole grains, legumes",
    "Prefer lean proteins and controlled portions",
    "Drink plenty of water and avoid sugary drinks"
  ]
}
function getDiet(category) {
  return diets[category] || diets.normal
}
module.exports = { getDiet }