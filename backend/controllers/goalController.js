const asyncHandler = require('express-async-handler')

const getGoals = asyncHandler(async (req, res) =>{ 
        res.status(200).json({message: 'Get goalss'})
})

const createGoals = asyncHandler(async (req, res) =>{
        if (!req.body.text){
            res.status(400)
            throw new Error("Please fill required field")
        }
        // console.log(req.text)
        console.log(req.body.text)
        // console.log(req.body.name)
        console.log(req.body)
        res.status(200).json({message: 'Create goalss'})
})

const putGoals = asyncHandler(async (req, res) =>{
        res.status(200).json({message: `Update  goalss ${req.params.id}`})
})

const deleteGoals = asyncHandler(async(req, res) =>{
        res.status(200).json({message: `Delete goals ${req.params.id}`})
})

module.exports={
    getGoals,
    createGoals,
    putGoals,
    deleteGoals,
}