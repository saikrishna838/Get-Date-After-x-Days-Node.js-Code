const addDays = require('date-fns/addDays')

const getDateAfterXDaYS = days => {
  const newDate = addDays(new Date(2020, 7, 22), days)
  return `${newDate.getdate()}-${
    newDate.getMonth() + 1
  }-${newDate.getFullYear()}`
}

module.exports = getDateAfterXDaYS
