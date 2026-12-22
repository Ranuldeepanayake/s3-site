# Ranul Deepanayake — Portfolio

A lightweight, responsive React portfolio for presenting Ranul's cloud and DevOps engineering experience, projects, education, and public contact links. The site builds to static files for Amazon S3 and can be deployed manually through GitHub Actions using AWS OIDC.

## Purpose and scope

- **Use case:** A public, static portfolio with links to view and download a separately hosted CV.
- **Not in scope:** A backend, database, authentication, analytics, contact form, or automatic CV upload.
- **Privacy:** The page omits the residential address, phone number, and referee details in the CV. The CV working copy is excluded from Git and the build.

## Architecture and data flow

`src/data/portfolio.js` is the content source. `src/App.jsx` renders the page, `src/styles.css` provides the responsive visual system, and `src/main.jsx` starts the browser app and registers lifecycle diagnostics. Vite compiles the React app and copies public assets into `dist/`. The deployment workflow uploads those static assets to the configured S3 bucket.

The CV is intentionally independent of the app build. Place the final PDF in the S3 bucket root as `cv.pdf`; both the view and download links point to `/cv.pdf`. The deployment workflow does not delete bucket objects, so deploying the site will not remove the PDF.

## Stack and prerequisites

- Node.js 24 (see `.nvmrc` and the package engine requirement) and npm
- React 19
- Vite 6
- An AWS S3 bucket for hosting; GitHub Actions and an AWS IAM OIDC role for automated deployment

No Dockerfile or Compose setup is provided: the production artifact is static content, and the intended runtime is S3 (optionally behind CloudFront). `.dockerignore` is maintained to keep secrets, local CV files, generated output, and machine-local files out of any future container build context.

## Local development and checks

Run these commands from the repository root in PowerShell, Command Prompt, or a POSIX shell:

```sh
npm ci
npm run dev
```

Run the unit tests and create/preview a production build:

```sh
npm test
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Do not open `dist/index.html` directly from File Explorer: that uses the browser's `file://` protocol, but the generated HTML loads its JavaScript and CSS from root-relative `/assets/...` URLs. Those URLs need to be served over HTTP and will not resolve correctly from a local file.

To inspect the production build locally, run `npm run preview` from the repository root and open the local HTTP URL Vite prints (by default, `http://localhost:4173`). For development with live reload, use `npm run dev` instead (by default, `http://localhost:5173`). Production files in `dist/` are intended to be served by a web server such as Amazon S3, not opened as local files.

The current project has no separate formatter or linter configured.

## Content and CV updates

- Update portfolio text and lists in `src/data/portfolio.js`.
- Update presentation and responsive behavior in `src/App.jsx` and `src/styles.css`.
- Keep the working CV in `cv/`; files there other than `cv/README.md` are ignored by Git and excluded from the Docker context.
- Upload the final CV to the bucket root as `cv.pdf`. Verify that the object is reachable through the chosen website/CloudFront origin.

## Manual GitHub Actions deployment

The **Deploy to S3** workflow is triggered from **Actions → Deploy to S3 → Run workflow**. It checks out the selected branch, runs `npm ci` and `npm run build`, obtains short-lived AWS credentials through GitHub's OIDC identity token, and uploads `dist/`. It does not use or require long-lived AWS access keys.

### AWS setup

1. Configure the S3 bucket for your chosen hosting model. CloudFront with Origin Access Control is recommended to keep the bucket private.
2. In AWS IAM, add the GitHub OIDC provider `https://token.actions.githubusercontent.com` with audience `sts.amazonaws.com`.
3. Create an IAM role whose trust policy restricts the repository and `develop` branch. Replace `YOUR_AWS_ACCOUNT_ID` and `YOUR_GITHUB_OWNER`:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Principal": {
           "Federated": "arn:aws:iam::YOUR_AWS_ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
         },
         "Action": "sts:AssumeRoleWithWebIdentity",
         "Condition": {
           "StringEquals": {
             "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
             "token.actions.githubusercontent.com:sub": "repo:YOUR_GITHUB_OWNER/s3-site:ref:refs/heads/develop"
           }
         }
       }
     ]
   }
   ```

4. Attach a least-privilege S3 policy scoped to the target bucket. Replace `YOUR_BUCKET_NAME`:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": "s3:ListBucket",
         "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME"
       },
       {
         "Effect": "Allow",
         "Action": "s3:PutObject",
         "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
       }
     ]
   }
   ```

5. Add these GitHub Actions **variables** under **Settings → Secrets and variables → Actions → Variables**:
   - `AWS_REGION` — the bucket's AWS region, for example `us-east-1`
   - `AWS_ROLE_TO_ASSUME` — the IAM role ARN
   - `S3_BUCKET` — the bucket name
6. Trigger the workflow on `develop`. Review the workflow run and verify the site and `/cv.pdf` through the public site URL.

The workflow gives `index.html` no-cache headers and long-lived immutable cache headers to other assets. It intentionally does not use `aws s3 sync --delete`, so unrelated objects and `cv.pdf` remain in the bucket. For a public S3 website, the bucket and organization policies must allow public reads; prefer CloudFront with a private bucket where possible.

### Rollback

Enable S3 bucket versioning before production use. To roll back, restore the previous version of `index.html` and any assets it references using S3 version history, or rebuild and deploy a known-good revision with **Run workflow**. Because assets are content-hashed and deployment does not delete objects, older bundles remain available. Confirm that the restored page and its assets load after rollback.

## Logging and troubleshooting

The browser uses the centralized logger in `src/lib/logger.js`. It writes one JSON record per event with an ISO-8601 UTC timestamp, severity, service and module names, event, message, and structured metadata. Startup records cover safe configuration, render start, and readiness; uncaught errors, rejected promises, and page-hide lifecycle events are recorded where the browser permits. Static hosting has no application server, provider connections, or server-side shutdown lifecycle.

Sensitive metadata keys (such as tokens, credentials, cookies, passwords, and API keys) are redacted centrally; bearer credentials, common secret assignments, and URL userinfo are also removed from strings. Startup diagnostics use an allow-list and do not read credentials. View records in the browser developer console. The logger tests cover record shape, startup diagnostics, nested redaction, and error context.

| Symptom | Check |
| --- | --- |
| Workflow cannot assume the role | Verify the OIDC provider audience, repository/branch subject in the role trust policy, workflow `id-token: write` permission, and `AWS_ROLE_TO_ASSUME`. |
| S3 upload is denied | Confirm `AWS_REGION`, `S3_BUCKET`, and the role's `s3:ListBucket` and `s3:PutObject` permissions. |
| Site is stale after deployment | Check the `index.html` no-cache response headers and invalidate the CloudFront distribution if one is used. |
| CV link returns 404 | Upload the PDF to the bucket root with the exact key `cv.pdf` and verify the origin's read policy. |
| Local build fails | Confirm Node.js 24, run `npm ci`, then inspect the first Vite diagnostic. |

Never put AWS credentials, tokens, or private CV details in application logs or GitHub Actions variables. The workflow's role ARN, region, and bucket name are configuration, not credentials.

## Limitations and maintenance

- This is a static, browser-rendered site; it has no server-side validation, dynamic content, or form handling.
- The CV link works only after `cv.pdf` is uploaded separately to the hosting bucket.
- The portfolio content is a curated summary of the CV and should be reviewed before public release, especially role dates and social profile URLs.
- Keep the Node version, npm lockfile, deployment trust policy, and this README aligned when changing the build or hosting setup.

## Project structure

```text
.agent/session-summary.md  Agent handoff and validation checkpoint
.dockerignore              Local/private files excluded from Docker build contexts
.github/workflows/deploy.yml
                           Manual OIDC-based S3 deployment
cv/                        Local-only CV working copy; PDF files are ignored
src/App.jsx                Portfolio page
src/data/portfolio.js      CV-derived site content
src/lib/logger.js          Structured and redacted browser logger
src/main.jsx               Browser startup and lifecycle diagnostics
src/styles.css             Responsive portfolio styles
tests/                      Logger and portfolio data tests
```
