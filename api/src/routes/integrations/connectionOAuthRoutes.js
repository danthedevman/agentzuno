import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions, createRateLimiter } from '../../middleware/rateLimits.js';

import { createConnectionOAuthController } from '../../controllers/integrations/connectionOAuthController.js';
export function installConnectionOAuthRoutes(app, store, service, fetcher = fetch) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:connection-o-auth', { limit: 3000 }),
  );
  const controller = createConnectionOAuthController(store, service, fetcher);
  app.use(
    '/api/connections/oauth/start',
    routeLimit,
    createRateLimiter(app, 'connectionOAuthRoutes', {
      windowMs: 60000,
      limit: 20,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: 'Too many attempts. Try again in a minute.' },
    }),
  );
  app.post('/api/connections/oauth/start', routeLimit, controller.postConnectionsOauthStart);
  app.get('/api/connections/oauth/callback', routeLimit, controller.getConnectionsOauthCallback);
}
