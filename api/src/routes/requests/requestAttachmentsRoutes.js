import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { createRequestAttachmentsController } from '../../controllers/requests/requestAttachmentsController.js';
export function installRequestAttachmentRoutes(app, store, service) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:request-attachments', { limit: 3000 }),
  );
  const controller = createRequestAttachmentsController(store, service);
  app.get(
    '/api/helpdesk/request-attachments/:requestId',
    routeLimit,
    controller.getRequestAttachmentsRequestId,
  );
  app.post(
    '/api/helpdesk/request-attachments/:requestId',
    routeLimit,
    controller.postRequestAttachmentsRequestId,
  );
  app.get(
    '/api/helpdesk/request-attachments/:requestId/:fileId',
    routeLimit,
    controller.getRequestAttachmentsRequestIdFileId,
  );
}
