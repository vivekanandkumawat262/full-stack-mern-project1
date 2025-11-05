const  { getGoals, createGoals, putGoals, deleteGoals } = require('../controllers/goalController')
const express = require('express')

const router = express.Router()

router.route('/').get(getGoals).post(createGoals)
router.route('/:id').put(putGoals).delete(deleteGoals)


module.exports = router   