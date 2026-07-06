import express, { request,  response} from "express";  

import { addTodo, getTodos, getTodo, updateTodo, removeTodo } from "../data.ts";
// import { text } from "stream/consumers";

const router = express.Router(); 

 enum TODO_TYPE {
  BASIC,
  URGENT,
 }

router.post('/todos', (req,res) => {
  const text = req.body.text;

  const addedTodo = addTodo(text);

  res.json({ message: 'Todo added', todo: addedTodo })
})


router.get('/todos', (req, res) => {
  const todos = getTodos();
  res.json({todos});
})

router.get('/todos/:id', (req, res) => {
  const todo = getTodo(+req.params.id);
  res.json({ todo})
})

// we also need routes for updating and deleting Todos  
router.patch('/todos/:id', (req, res) => {
  const updatedTodo = updateTodo(+req.params.id, req.body.text);
  res.json({ message: 'Todo updated', todo: updatedTodo});
})

router.delete('/todos/:id', (req, res) => {
  removeTodo(+req.params.id);
  res.json({ message: 'Todo deleted!'});
})

export default router; 