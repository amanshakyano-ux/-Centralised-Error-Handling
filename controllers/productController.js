 const getProducts = (req,res)=>{
      res.send("Fetching all products ")
 }

 const postProductById = (req,res)=>{
    const id = parseInt(req.params.id)
    res.send(`Fetching product with ID: ${id}`)
}

const post2ProductById = (req,res)=>{
    res.send("A new product created")
}
const post3ProductById = (req,res)=>{
    const id = parseInt(req.params.id)
    res.send(`A new product created by Id:${id}`)
}

 module.exports = {
    getProducts,
    postProductById,
    post2ProductById,
    post3ProductById
 }