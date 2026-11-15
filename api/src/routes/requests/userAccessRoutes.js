import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createUserAccessController } from '../../controllers/requests/userAccessController.js';
export function installUserAccessRoutes(app, store) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:user-access', { limit: 3000 }));
  const controller = createUserAccessController(store);
  app.get('/api/helpdesk/user-access', routeLimit, controller.list);
  app.get('/api/helpdesk/user-access/:id', routeLimit, controller.get);
  app.patch('/api/helpdesk/user-access/:id', routeLimit, controller.change);
}
