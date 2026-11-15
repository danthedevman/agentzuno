import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions, createRateLimiter } from '../../middleware/rateLimits.js';

import { createSmtpSettingsController } from '../../controllers/channels/smtpSettingsController.js';
export function installSmtpRoutes(app, store) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:smtp-settings', { limit: 3000 }),
  );
  const controller = createSmtpSettingsController(store);
  app.use(
    '/api/helpdesk/smtp/test',
    routeLimit,
    createRateLimiter(app, 'smtpSettingsRoutes', {
      windowMs: 60000,
      limit: 10,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: 'Too many attempts. Try again in a minute.' },
    }),
  );
  app.get('/api/helpdesk/smtp', routeLimit, controller.getSmtp);
  app.put('/api/helpdesk/smtp', routeLimit, controller.putSmtp);
  app.post('/api/helpdesk/smtp/test', routeLimit, controller.postSmtpTest);
}
