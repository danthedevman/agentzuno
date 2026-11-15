import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createDemoModeController } from '../../controllers/demo/demoModeController.js';
export function installDemoRoutes(app, store, service) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:demo-mode', { limit: 3000 }));
  const controller = createDemoModeController(store, service);
  app.get('/api/helpdesk/demo/settings', routeLimit, controller.getDemoSettings);
  app.get('/api/helpdesk/demo/removal-preview', routeLimit, controller.getDemoRemovalPreview);
  app.put('/api/helpdesk/demo/settings', routeLimit, controller.putDemoSettings);
}
