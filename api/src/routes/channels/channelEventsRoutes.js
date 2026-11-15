import { rateLimit } from 'express-rate-limit';
import { createRateLimitOptions } from '../../middleware/rateLimits.js';
import express from 'express';
import { createChannelEventsController } from '../../controllers/channels/channelEventsController.js';
export function installChannelEventRoutes(app, integrations, slack, teams) {
  const routeLimit = rateLimit(
    createRateLimitOptions(app, 'routes:channel-events', { limit: 3000 }),
  );
  const controller = createChannelEventsController(integrations, slack, teams);
  app.post(
    '/api/helpdesk/channels/teams/events/:workspaceId',
    routeLimit,
    express.json({ limit: '128kb' }),
    controller.receiveTeams,
  );
  app.post(
    '/api/helpdesk/channels/slack/interactions/:workspaceId',
    routeLimit,
    express.raw({ type: 'application/x-www-form-urlencoded', limit: '128kb' }),
    controller.interactSlack,
  );
  app.post(
    ['/api/helpdesk/channels/slack/events', '/api/helpdesk/channels/slack/events/:workspaceId'],
    routeLimit,
    express.raw({ type: 'application/json', limit: '128kb' }),
    controller.receiveSlack,
  );
}
