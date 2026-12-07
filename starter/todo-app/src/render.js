//const { overdue } = require('./filters');
//function renderTitle(tasks, now) {
  //const n = overdue(tasks).length
  //return `Việc của nhóm · ${n} quá hạn`;
//}
//module.exports = { renderTitle };
const { overdue } = require('./filters');

function renderTitle(tasks, now) {
  const count = overdue(tasks, now).length;
  return `Việc của nhóm · ${count} quá hạn`;
}

module.exports = { renderTitle };