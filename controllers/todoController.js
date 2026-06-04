import todoModel from "../model/todoModel.js";

//Create todo
const createTodoController = async (req, res) => {
  try {
    const { title, description, createdBy } = req.body;

    if (!title || !description) {
      return res.status(500).send({
        success: false,
        message: "Please provide title and description",
      });
    }

    const todo = new todoModel({
      title,
      description,
      createdBy,
    });

    const result = await todo.save();
    res.status(201).send({
      success: true,
      message: "your task has been created",
      result,
    });
  } catch (error) {
    console.log("Error in create todo controller", error);
    return res.status(500).send({
      success: false,
      message: "Error in creating todo api",
      error,
    });
  }
};

// Get todo
const getTodoController = async (req, res) => {
  try {
    //Get userid
    const { userId } = req.params;
    if (!userId) {
      return res.status(404).send({
        success: false,
        message: "No user found with this id",
      });
    }

    //find task
    const todos = await todoModel.find({ createdBy: userId });
    if (!todos) {
      return res.status(404).send({
        success: false,
        message: "You've No Todo's",
      });
    }

    res.status(200).send({
      success: true,
      message: "Your Todos",
      todos,
    });
  } catch (error) {
    console.log("Error in get todo controller", error);
    res.status(500).send({
      success: false,
      message: "Error in Get Todo API",
      error,
    });
  }
};

//delete API
const deleteTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "No todo found with this id",
      });
    }
    // Find id
    const todo = await todoModel.findByIdAndDelete({ _id: id });
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: "No task found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Your task has been deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in delete todo API",
    });
  }
};

//Update todo
const updateTodoController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).send({
        success: false,
        message: "Please provide todo id",
      });
    }

    const data = req.body;
    //Update operation
    const todo = await todoModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnOriginal: false }
    );
    res.status(200).send({
      success: true,
      message: "Your task has been updated",
      todo,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in updating todo",
      error,
    });
  }
};

export {
  createTodoController,
  getTodoController,
  deleteTodoController,
  updateTodoController,
};
