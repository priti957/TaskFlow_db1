import express from 'express';
import { 
    getTasks, 
    createTask, 
    searchTasks, 
    getPaginatedTasks 
} from './taskController.js';

const router = express.Router();

// Search route (Example: /api/tasks/search?q=milk)
router.get('/search', searchTasks); 

// Pagination route (Example: /api/tasks/page?page=2&limit=5)
router.get('/page', getPaginatedTasks); 

// Regular routes
router.get('/', getTasks);
router.post('/', createTask);

export default router;