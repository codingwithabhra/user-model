const express = require("express");
const app = express();
app.use(express.json());

const cors = require("cors");
const corsOption = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
};

app.use(cors(corsOption));

const { initialisedatabase } = require("./db/db.connect");
const UserDatas = require("./model/user.models");
initialisedatabase();

// to create new data
async function createNewUser(newData){
    try {
        const newUser = new UserDatas(newData);
        const saveUser = await newUser.save();
        return saveUser; 
    } catch (error) {
        throw error;
    };
};

app.get("/", (req, res) => {
    res.send("Welcome to USER MODEL");
});

app.post("/users", async(req, res) => {
    try {
        const createnewUser = await createNewUser(req.body);
        res.status(201).json({message: "User created successfully", data: createnewUser});
    } catch (error) {
        console.log("The error is - ", error);
        res.status(500).json({error: "Failed to create user"});
    };
});

// to get all the data
async function getAllUser(){
    try {
        const allUsers = await UserDatas.find();
        return allUsers;
    } catch (error) {
        throw error;
    };
};

app.get("/users", async (req, res) => {
    try {
        const allUsers = await getAllUser();
        if(allUsers.length !== 0){
            res.json(allUsers);
        } else {
            res.status(404).json({message: "No user found"});
        };
    } catch (error) {
        console.log("The error is - ", error);
        res.status(500).json({ error: "Failed to fetch users from database" });
    }
});

const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Server is running on PORT ${PORT}`);
});