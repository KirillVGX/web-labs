import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const tasksConn = mongoose.createConnection(
    'mongodb://localhost:27017/tasks_db'
);
const contactsConn = mongoose.createConnection(
    'mongodb://localhost:27017/contacts_db'
);

const TaskSchema = new mongoose.Schema({
    text: String,
    done: Boolean,
    deleted: Boolean,
});

const ContactSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    website: String,
    message: String,
});

const Task = tasksConn.model('Task', TaskSchema);
const Contact = contactsConn.model('Contact', ContactSchema);

app.get('/tasks', async (req, res) => {
    const tasks = await Task.find().sort({ _id: -1 });
    res.json(tasks);
});

app.post('/tasks', async (req, res) => {
    const task = new Task({ ...req.body, deleted: false });
    await task.save();
    res.json(task);
});

app.patch('/tasks/:id', async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(task);
});

app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

app.get('/contacts', async (req, res) => {
    const contacts = await Contact.find().sort({ _id: -1 });
    res.json(contacts);
});

app.post('/contacts', async (req, res) => {
    const contact = new Contact(req.body);
    await contact.save();
    res.json(contact);
});

app.listen(4000, () => console.log('Server started on http://localhost:4000'));
