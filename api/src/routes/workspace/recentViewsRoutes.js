import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createRecentViewsController } from '../../controllers/workspace/recentViewsController.js';
export function installRecentViewRoutes(app, store, helpdesk) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:recent-views', { limit: 3000 }));
  const controller = createRecentViewsController(store, helpdesk);
  app.post('/api/helpdesk/recent-views', routeLimit, controller.postRecentViews);
  app.get('/api/helpdesk/recent-views', routeLimit, controller.getRecentViews);
}
