# Security Policy

## Supported status

BURGBERI is an early-stage project. There is currently no formal release support policy or guaranteed response time for security reports.

## Reporting a vulnerability

Please do not publish exploitable vulnerabilities, credentials, personal data, or sensitive configuration in a public issue.

Use GitHub's private vulnerability reporting feature for this repository if it is enabled. Otherwise, contact the maintainer through the GitHub profile and request a private channel before sharing technical details.

When reporting, include:

- A concise description of the affected component.
- Steps to reproduce in a local or test environment.
- Potential impact and any relevant logs with secrets and personal data removed.
- A suggested mitigation, if known.

Please allow the maintainer a reasonable opportunity to investigate and prepare a fix before public disclosure.

## Deployment security checklist

Before exposing an instance to the internet:

- Set a unique, high-entropy `SESSION_SECRET`.
- Set a non-default administrator username and password before the first start.
- Use HTTPS and set `SESSION_COOKIE_SECURE=true`.
- Replace the default in-memory Express session store with a persistent production session store.
- Restrict access to administrative routes and infrastructure.
- Review upload file type, size, and storage policies.
- Protect database backups and uploaded files.
- Review database restore behavior before allowing operational use.
- Keep Node.js dependencies patched and review dependency advisories.
- Ensure logs do not contain passwords, tokens, session IDs, or personal customer information.

This checklist is guidance, not a security certification or guarantee that the application is safe for production use.
