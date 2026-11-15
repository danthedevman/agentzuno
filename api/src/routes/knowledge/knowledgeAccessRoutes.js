import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions, createRateLimiter } from '../../middleware/rateLimits.js';

import { createKnowledgeAccessController } from '../../controllers/knowledge/knowledgeAccessController.js';
export function installKnowledgeAccessRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:knowledge-access', { limit: 3000 }),
  );
  const controller = createKnowledgeAccessController(store);
  app.use(
    ['/api/helpdesk/knowledge-center', '/api/helpdesk/knowledge-directory'],
    routeLimit,
    createRateLimiter(app, 'knowledgeAccessRoutes', {
      windowMs: 60000,
      limit: 120,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: 'Too many attempts. Try again in a minute.' },
    }),
  );
  app.get(
    '/api/helpdesk/knowledge-permissions/:kind/:id',
    routeLimit,
    controller.getKnowledgePermissionsKindId,
  );
  app.put(
    '/api/helpdesk/knowledge-permissions/:kind/:id',
    routeLimit,
    controller.putKnowledgePermissionsKindId,
  );
  app.post('/api/helpdesk/knowledge-folders/:kind/:id/delete', routeLimit, controller.deleteFolder);
  app.get('/api/helpdesk/knowledge-center', routeLimit, controller.getKnowledgeCenter);
  app.get('/api/helpdesk/knowledge-directory', routeLimit, controller.getKnowledgeDirectory);
}
