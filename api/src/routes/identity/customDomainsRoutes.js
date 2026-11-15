import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions, createRateLimiter } from '../../middleware/rateLimits.js';

import { createCustomDomainsController } from '../../controllers/identity/customDomainsController.js';
export function installCustomDomainRoutes(app, service) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:custom-domains', { limit: 3000 }),
  );
  const controller = createCustomDomainsController(service);
  app.use(
    '/api/helpdesk/domain',
    routeLimit,
    createRateLimiter(app, 'customDomainsRoutes', {
      windowMs: 60000,
      limit: 30,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { error: 'Too many attempts. Try again in a minute.' },
    }),
  );
  app.get('/api/helpdesk/domain', routeLimit, controller.getDomain);
  app.put('/api/helpdesk/domain', routeLimit, controller.putDomain);
  app.post('/api/helpdesk/domain/verify', routeLimit, controller.postDomainVerify);
  app.put('/api/helpdesk/domain/enabled', routeLimit, controller.putDomainEnabled);
  app.delete('/api/helpdesk/domain', routeLimit, controller.deleteDomain);
}
