const getUser = (req,res)=>{
     res.send("Fetching all users.")
}

const postUser = (req,res)=>{
     res.send("Adding a new user.")
}

const postUserById = (req,res)=>{
    const id = parseInt(req.params.id)
    const role = req.query.role 
     res.send(`Fetching user with ID: ${id}  and role:${role}`)
}

module.exports = {
    getUser,
    postUser,
    postUserById
}