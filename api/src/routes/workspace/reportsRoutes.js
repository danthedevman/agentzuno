import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createChatReportsController } from '../../controllers/workspace/chatReportsController.js';
import { createReportsController } from '../../controllers/workspace/reportsController.js';
export function installReportRoutes(app, store) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:reports', { limit: 3000 }));
  const chatReports = createChatReportsController(store);
  app.get('/api/helpdesk/report-chats', routeLimit, chatReports.list);
  app.get('/api/helpdesk/report-chats/:id', routeLimit, chatReports.get);
  const controller = createReportsController(store);
  app.get('/api/helpdesk/reports/:kind', routeLimit, controller.getReportsKind);
}
