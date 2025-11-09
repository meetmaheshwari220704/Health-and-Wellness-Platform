const store = []
function add(record) {
  store.push(Object.assign({ time: new Date().toISOString() }, record))
}
function get(name) {
  return store.filter(r => r.name === name)
}
module.exports = { add, get }
