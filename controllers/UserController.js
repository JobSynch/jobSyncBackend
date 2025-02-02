const UserModel = require("../models/UserModel");

module.exports.addUser = async (req, res) => {
    const data = req.body;
    UserModel
        .create({ uid: data["uid"], username: data["username"], email: data["email"] })
        .then((data) => {
            console.log("Added Successfully...")
            console.log(data)
            res.send(data)
        })
        .catch((err) => console.log(err));
}
