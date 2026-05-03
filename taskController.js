import Task from './Task.js';

// Helper: Handle database errors 
const handleDBError = (res, error) => {
    if (error.name === 'ValidationError') { 
        return res.status(400).json({ error: error.message }); 
    }
    res.status(500).json({ error: 'Database operation failed' });
};

// 1. Get all tasks [cite: 109]
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: 1 }).lean(); 
        res.status(200).json(tasks);
    } catch (error) {
        handleDBError(res, error);
    }
};

// 2. Create new task [cite: 116]
export const createTask = async (req, res) => {
    try {
        const task = new Task({ text: req.body.text }); 
        const savedTask = await task.save();
        res.status(201).json(savedTask);
    } catch (error) {
        handleDBError(res, error);
    }
};

// 3. Update task [cite: 125]
export const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { 
                text: req.body.text, 
                completed: req.body.completed 
            },
            { new: true, runValidators: true } // Validations check karein 
        );
        if (!task) return res.status(404).json({ error: 'Task not found' }); 
        res.status(200).json(task);
    } catch (error) {
        handleDBError(res, error);
    }
};

// 4. Delete task [cite: 141]
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id); 
        if (!task) return res.status(404).json({ error: 'Task not found' });
        res.status(204).end(); 
    } catch (error) {
        handleDBError(res, error);
    }
};
// 5. Text Search: Task ke text ke basis par search karne ke liye
export const searchTasks = async (req, res) => {
    try {
        const results = await Task.find(
            { $text: { $search: req.query.q } }, // 'q' query parameter se search karega 
            { score: { $meta: 'textScore' } }    // Relevance score calculate karega [cite: 156]
        ).sort({ score: { $meta: 'textScore' } }); // Best match ko pehle dikhayega [cite: 157]
        
        res.status(200).json(results);
    } catch (error) {
        handleDBError(res, error); 
    }
};

// 6. Pagination: Data ko pages mein divide karke load karne ke liye
export const getPaginatedTasks = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1; 
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit; 

        // Ek saath data aur total count nikalne ke liye Promise.all ka use [cite: 168]
        const [tasks, count] = await Promise.all([
            Task.find().skip(skip).limit(limit), // Data skip aur limit karein [cite: 169]
            Task.countDocuments() // Total records count karein [cite: 169]
        ]);

        res.status(200).json({
            tasks,
            totalPages: Math.ceil(count / limit), 
            currentPage: page 
        });
    } catch (error) {
        handleDBError(res, error); 
    }
};