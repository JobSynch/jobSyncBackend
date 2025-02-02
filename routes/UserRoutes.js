const { Router } = require("express");
const { getTodo, saveTodo, deleteTodo, updateTodo } = require("../controllers/TodoController");
const { addUser } = require("../controllers/UserController");

const router = Router();

router.post("/add", addUser);

module.exports = router;     