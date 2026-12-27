# React & Vue Micro-Frontends

A demonstration of multiple independently deployable frontend applications working together as one application.

## Live Demo

View the deployed application:

- **Microfrontend:** [Demo Live URL](https://d340nvfzug7t3q.cloudfront.net)

![Project demo](./assets/demo.gif)

## Table of Contents

- [React \& Vue Micro-Frontends](#react--vue-micro-frontends)
  - [Live Demo](#live-demo)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Micro-frontends](#micro-frontends)
  - [Architecture](#architecture)
  - [Getting Started](#getting-started)
  - [Demo Account](#demo-account)
  - [Deployment](#deployment)
  - [How It Works](#how-it-works)

## Overview

This project demonstrates a micro-frontend architecture using React and Vue. A container application acts as the host and shell, while authentication, dashboard, and marketing features are delivered as separate micro-frontends.



## Micro-frontends

| Package     | Framework | Responsibility                                                      |
| ----------- | --------- | ------------------------------------------------------------------- |
| `container` | React     | Host or shell application; loads and integrates the micro-frontends |
| `auth`      | React     | Authentication and login functionality                              |
| `marketing` | React     | Marketing pages and public-facing content                           |
| `dashboard` | Vue       | Dashboard and Vue-based application features                        |

## Architecture

The repository is organized as an independent package monorepo:

- **Container** provides the main layout and shared application shell.
- **Auth** manages authentication for the application.
- **Marketing** provides React-based marketing pages.
- **Dashboard** provides a Vue-based dashboard experience.
- Each micro-frontend can be developed and deployed independently.
- The container integrates the remote applications at runtime.

## Getting Started

1. Install dependencies from the repository root:

   ```bash
   npm install
   ```

2. Start all development applications:

   ```bash
   npm run dev
   ```

3. Open the container application's URL displayed in the terminal.

## Demo Account

```text
Email: demo@example.com
Password: demo@2627
```

## Deployment

The project is deployed with:

- **GitHub Actions** for CI/CD pipelines
- **AWS S3** for hosting the built application assets
- **Amazon CloudFront** for global delivery and HTTPS

Each micro-frontend builds independently and publishes its output to S3. GitHub Actions automates building and deployment, while CloudFront distributes the application.

## How It Works

The React container shell loads the React and Vue micro-frontends using runtime integration. The applications share routing and common UI flow while remaining independently built and maintained.