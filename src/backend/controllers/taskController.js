
import Task from "../models/Task.js";


export const getTasks = async (req,res)=>{
    const tasks = await Task.find({user: req.user.id});
    res.json(tasks);
}

export const createTask = async(req,res)=>{
    const {title} = req.body;

    const task = await Task.create({
        title,
        user: req.user.id
    });
    res.json(task);
}

export const updateTask = async (req,res)=>{
    const  {status} = req.body;

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        {status},
        {new:true},
    )
    res.json(task);

}

export const deleteTask = async(req,res)=>{
    await Task.findByIdAndDelete(req.params.id);
    res.json({msg:"Task Deleted"});
}