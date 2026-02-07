import { Router } from 'express';
import { getByProject, create, update, deleteTask } from '../controllers/taskController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/project/:projectId', getByProject);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', deleteTask);

export default router;
