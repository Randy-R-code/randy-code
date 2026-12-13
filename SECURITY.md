# Security Policy

## Supported Versions

Only the latest commit on `main`, which is what runs on
[randy-code.dev](https://randy-code.dev), is supported.

## Reporting a Vulnerability

**Please do not open a public issue for a security vulnerability.**

Report it privately using GitHub's
[private vulnerability reporting](https://github.com/Randy-R-code/randy-code/security/advisories/new)
for this repository. If that's not available, use the contact form on
[randy-code.dev/contact](https://randy-code.dev/contact) and say that it is a
security report, without putting the details in the message.

Please include:

- A description of the issue and its potential impact
- Steps to reproduce it
- The affected page, route or commit

You should expect an initial response within a few days. Once a fix is
available, it will be released and the report disclosed with credit to you
(unless you'd prefer to stay anonymous).

## Scope

This is a portfolio with no user accounts and no database. The tools that
fetch or relay requests are the sensitive part. Relevant reports are things
like:

- A bypass of the outbound request protections used by InfraLens, MetaLens and
  API Studio (access to private or internal addresses, redirect handling, DNS
  rebinding)
- A way to read other visitors' data in API Studio webhooks
- A way around the rate limiting on the contact form and the tools
- A leak of secrets or personal data through the site, its headers or its
  responses
- A dependency with a known vulnerability that is actually reachable in
  production

Out of scope: findings that need physical access to a device, social
engineering, denial of service through sheer volume, and reports about
third-party services (Vercel, Resend, Upstash) that belong to those providers.

Please only test against your own targets and your own webhook URLs, and do
not run automated scans at volume against randy-code.dev.
