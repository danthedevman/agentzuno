import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createRequestTasksController } from '../../controllers/requests/requestTasksController.js';
export function installRequestTaskRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:request-tasks', { limit: 3000 }),
  );
  const controller = createRequestTasksController(store);
  app.get('/api/helpdesk/tasks', routeLimit, controller.getTasks);
  app.get('/api/helpdesk/tasks/:taskId', routeLimit, controller.getTasksTaskId);
  app.get('/api/helpdesk/tasks/:taskId/assignees', routeLimit, controller.getTasksTaskIdAssignees);
  app.put('/api/helpdesk/tasks/:taskId', routeLimit, controller.putTasksTaskId);
  app.get('/api/helpdesk/requests/:id/tasks', routeLimit, controller.getRequestsIdTasks);
  app.post('/api/helpdesk/requests/:id/tasks', routeLimit, controller.postRequestsIdTasks);
  app.put(
    '/api/helpdesk/requests/:id/tasks/:taskId',
    routeLimit,
    controller.putRequestsIdTasksTaskId,
  );
}
