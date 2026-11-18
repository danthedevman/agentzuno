# AgentZuno

AgentZuno is a free, open source conversational AI help desk. It brings employee support, guided requests, executable workflows, shared knowledge, and governance together in a platform teams can host themselves.

> **Public alpha testing:** Help test AgentZuno in a disposable workspace with fictional data. Some integrations still need live, end-to-end validation. [See what to test and how to share results](CONTRIBUTING.md#help-test).

## Why I built this

Seeing more AI product marketing on LinkedIn from platforms like Salesforce, Jira, ServiceNow, and Serval got me thinking: with the same AI tools available to anyone, what could one engineer build?

I wanted to see how quickly I could build an AI help desk using Codex and what I’ve learned from working with enterprise platforms. I also enjoy building marketing sites and iterating on the right way to communicate and market a product, so this project gave me a chance to do both. I used Codex through my personal subscription, with $100 in extra credits. I’m sharing the code so anyone can try it, judge it, learn from it, and make it their own.

AgentZuno is self-hosted and uses MongoDB or PostgreSQL, plus Redis. AI providers, hosting, and third-party services may incur costs. Integration support varies; see [current capabilities and limits](docs/integrations.md).

## Preview

Screenshots use fictional development records.

![Support chat with its submitted request and details panel](public/help/readme-request-chat-dark.png)

![Workflow builder with its request form and routing steps](public/help/readme-workflow-builder-dark.png)

![IT Service Desk knowledge with device, access, and security guides](public/help/readme-knowledge-dark.png)

![Chat Activity cards with fictional IT-team conversations](public/help/readme-chat-activity-dark.png)

![Workflow audit record with a completed data-record action and related events](public/help/readme-workflow-audit-dark.png)

## Get started

See [installation and development](docs/getting-started.md) for the complete setup and [deployment and local account recovery](docs/deployment.md) for operational guidance. After creating `.env` from `.env.example` and setting a private credential encryption key:

```sh
docker compose up --build -d
```

Open [localhost:3000](http://localhost:3000) and follow the setup wizard. For hosted deployments, see the [Render setup guide](docs/deployment.md#deploy-on-render).

## Learn more

The running application includes user and administrator guides at `/docs`.

- [Installation and development](docs/getting-started.md)
- [Deployment, backups, and recovery](docs/deployment.md)
- [Roles and everyday use](docs/roles-and-features.md)
- [Architecture and workflow execution](docs/architecture.md)
- [Connections and identity](docs/integrations.md)
- [Security and current limits](docs/security.md)
- [Workflow SDK](api/sdk/workflows/README.md)

## Contributing

Testing, documentation fixes, and focused pull requests are welcome. Start with the [contributor guide](CONTRIBUTING.md). Report suspected vulnerabilities privately using [SECURITY.md](SECURITY.md).

## License

[Apache License 2.0](LICENSE). Third-party dependencies retain their respective licenses.
