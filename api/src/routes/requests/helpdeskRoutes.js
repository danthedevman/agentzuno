import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import { installUserAccessRoutes } from './userAccessRoutes.js';
import { installMentionRoutes } from './mentionsRoutes.js';

import { installGlobalSearch } from '../workspace/globalSearchRoutes.js';

import { installRequestTaskRoutes } from './requestTasksRoutes.js';
import { installRequestAttachmentRoutes } from './requestAttachmentsRoutes.js';
import { installDemoRoutes } from '../demo/demoModeRoutes.js';

import { installMyWorkRoutes } from '../workspace/myWorkRoutes.js';

import { installBulkDeletionRoutes } from '../records/bulkDeletionRoutes.js';
import { installSmtpRoutes } from '../channels/smtpSettingsRoutes.js';
import { installGroupRoutes } from '../identity/groupsRoutes.js';

import { installChatAttachmentRoutes } from '../chat/chatAttachmentsRoutes.js';

import { installRecentViewRoutes } from '../workspace/recentViewsRoutes.js';

import { createHelpdeskController } from '../../controllers/requests/helpdeskController.js';
export function installHelpdeskRoutes(app, store, service) {
  const routeLimit = rateLimit(createRateLimitOptions(app, 'routes:helpdesk', { limit: 3000 }));
  const controller = createHelpdeskController(store, service);
  app.use('/api/helpdesk', controller.useApiHelpdesk);
  app.get('/api/helpdesk/ai-status', routeLimit, controller.getAiStatus);
  installMyWorkRoutes(app, store);
  installUserAccessRoutes(app, store);
  installRequestAttachmentRoutes(app, store, service);
  installRequestTaskRoutes(app, store);
  installGlobalSearch(app, store, service);
  installDemoRoutes(app, store, service);
  installBulkDeletionRoutes(app, store);
  installChatAttachmentRoutes(app, store);
  installRecentViewRoutes(app, store, service);
  installGroupRoutes(app, store);
  installSmtpRoutes(app, store);
  app.get('/api/helpdesk/support/conversations', routeLimit, controller.getSupportConversations);
  app.post('/api/helpdesk/support/conversations', routeLimit, controller.postSupportConversations);
  app.post(
    '/api/helpdesk/support/conversations/:id/form',
    routeLimit,
    controller.postSupportConversationsIdForm,
  );
  app.post(
    '/api/helpdesk/support/conversations/:id/ticket',
    routeLimit,
    controller.postSupportConversationsIdTicket,
  );
  app.get(
    '/api/helpdesk/support/conversations/:id',
    routeLimit,
    controller.getSupportConversationsId,
  );
  app.post(
    '/api/helpdesk/support/conversations/:id/messages',
    routeLimit,
    controller.postSupportConversationsIdMessages,
  );
  app.post(
    '/api/helpdesk/support/conversations/:id/actions',
    routeLimit,
    controller.postSupportConversationsIdActions,
  );
  app.get('/api/helpdesk/chat-settings', routeLimit, controller.getChatSettings);
  app.put('/api/helpdesk/chat-settings', routeLimit, controller.putChatSettings);
  app.get('/api/helpdesk/settings', routeLimit, controller.getSettings);
  app.put('/api/helpdesk/settings', routeLimit, controller.putSettings);
  app.post('/api/helpdesk/requests/:id/review', routeLimit, controller.postRequestsIdReview);
  installMentionRoutes(app, store, service);
  app.get('/api/helpdesk/inbox', routeLimit, controller.getInbox);
  app.put('/api/helpdesk/inbox/:id', routeLimit, controller.putInboxId);
  app.get('/api/helpdesk/requests', routeLimit, controller.getRequests);
  app.post('/api/helpdesk/requests', routeLimit, controller.postRequests);
  app.get('/api/helpdesk/requests/:id/approvals', routeLimit, controller.getRequestsIdApprovals);
  app.get('/api/helpdesk/requests/:id', routeLimit, controller.getRequestsId);
  app.patch('/api/helpdesk/requests/:id', routeLimit, controller.patchRequestsId);
  for (const [path, action] of [
    ['assign-self', 'assign-self'],
    ['messages', 'message'],
    ['comments', 'message'],
    ['work-notes', 'work-note'],
    ['approvals', 'approval'],
    ['approval-decisions', 'decision'],
  ]) {
    app.post(
      `/api/helpdesk/requests/:id/${path}`,
      routeLimit,
      controller.postRequestsIdPath(path, action),
    );
  }
  app.get(
    '/api/helpdesk/requests/:id/drafts/:chatId',
    routeLimit,
    controller.getRequestsIdDraftsChatId,
  );
  app.post('/api/helpdesk/requests/:id/drafts', routeLimit, controller.postRequestsIdDrafts);
}
