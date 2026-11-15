import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createMentionsController } from '../../controllers/requests/mentionsController.js';
export function installMentionRoutes(app, store, service) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:mentions', { limit: 3000 }));
  const controller = createMentionsController(store, service);
  app.get(
    '/api/helpdesk/requests/:id/mention-options',
    routeLimit,
    controller.getRequestsIdMentionOptions,
  );
  app.get('/api/helpdesk/inbox/unread', routeLimit, controller.getInboxUnread);
  app.post('/api/helpdesk/inbox/viewed', routeLimit, controller.postInboxViewed);
}
