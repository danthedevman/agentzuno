import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createMyWorkController } from '../../controllers/workspace/myWorkController.js';
export function installMyWorkRoutes(app, store) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:my-work', { limit: 3000 }));
  const controller = createMyWorkController(store);
  app.get('/api/helpdesk/my-work', routeLimit, controller.getMyWork);
  app.get('/api/helpdesk/my-team', routeLimit, controller.getMyTeam);
}
