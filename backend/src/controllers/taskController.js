const Task = require('../models/Task');
const { taskSchema } = require('../utils/validate');

exports.getTasks = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') {
      query.createdBy = req.user.id; 
    }

    const tasks = await Task.find(query)
      .populate('createdBy', 'username')   
      .sort({ createdAt: -1 });           

    res.json(tasks);
  } catch (err) {
    next(err);
  }
};


exports.createTask = async (req, res, next) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const task = new Task({ 
      ...req.body, 
      createdBy: req.user.id   
    });
    await task.save();
    const populatedTask = await Task.findById(task._id).populate('createdBy', 'username');

    res.status(201).json(populatedTask || task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'admin' && task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'admin' && task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await task.remove();
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};