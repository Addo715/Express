let users = [
      {id: 1, name: "Addo Emmanuel", email: "emmanuel@gmail.com"}
]

//all users
const getUsers = (req,res)=>{
    res.json(users)
}

// get users by ID
const getUsersById = (req,res)=>{
       const user = users.find((u) =>u.id === parseInt(req.params.id));
    if(!user){
        res.status(404).json({message: "User not found"})
    }else{
        res.status(200).json({message: "User found"})
    }
}

const useController={
    getUsersById,
    getUsers
}

export default useController