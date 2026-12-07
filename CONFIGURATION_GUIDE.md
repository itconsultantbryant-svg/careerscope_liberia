# CareerScope implementation configuration

## What is already configured

Production is https://careerscope.site. Neon production/preview
databases, their separate JWT secrets, schema v3, the $20 USD subscription and
50 inactive AI profiles were configured during implementation. **Preserve the
existing database URLs and JWT secrets.** The templates contain no real secrets
and must not be imported blindly over the existing environment.

| Feature | Additional configuration |
| --- | --- |
| Dashboards, notifications, plans/calendars, private archives, admin management | None beyond the existing Neon/JWT setup |
| Reliable calls across restrictive networks | TURN server URLs, username and password |
| Invoice email | Resend API key and a verified sender |
| Payment instructions | Actual approved merchant/account destination details |
| Live AI conversations | Not enabled by environment configuration alone; provider integration and explicit activation still required |
| Automatic card/Mobile Money charging | Not implemented; requires a payment provider and verified webhook integration |

## 1. Environment templates

- Production: [`config/production/.env.example`](config/production/.env.example)
- Preview: [`config/preview/.env.example`](config/preview/.env.example)
- Local API: [`server/.env.example`](server/.env.example)
- Frontend: [`client/.env.example`](client/.env.example)

In **Vercel → careerscope-liberia → Settings → Environment Variables**, add the
missing variables to the appropriate environment. Mark secret values sensitive
where supported. Redeploy after changes; existing deployments do not pick up
new environment values automatically.

Only `VITE_API_URL=/api` belongs in the frontend configuration. Never prefix
database, JWT, TURN-password or mail credentials with `VITE_`. The room API
necessarily supplies TURN connection credentials to authenticated invited
members; they are **not** hidden from those participants. Never put a provider's
administrative API key in `TURN_CREDENTIAL`.

For local development, keep `PORT=5000`,
`CLIENT_URL=http://localhost:5173` and a server-only Neon/JWT configuration.
Use the isolated preview branch for tests, not the production-backed local `.env`.

## 2. TURN calling — choose one approach

### A. Existing/managed TURN service

Obtain standard WebRTC ICE-server URLs, a username and credential from your
provider. The current code accepts a **comma-separated URL string**, not a JSON
ICE-server object:

```dotenv
TURN_URL=turn:turn.example.com:3478?transport=udp,turn:turn.example.com:3478?transport=tcp,turns:turn.example.com:5349?transport=tcp
TURN_USERNAME=YOUR_ISSUED_TURN_USERNAME
TURN_CREDENTIAL=YOUR_ISSUED_TURN_PASSWORD
```

Use the provider's actual hostnames and ports, not the example values. Some
restrictive networks permit TLS only on TCP 443: use a provider supporting
`turns:YOUR_HOST:443?transport=tcp`, or configure a dedicated relay accordingly.
TCP 5349 alone does not guarantee connectivity on every restrictive network.

All three variables must be nonempty. Preview should use separate credentials
where possible. Credentials that expire require manual refresh/redeployment in
this version; there is **no automatic TURN credential generator**. A provider
offering only an API for short-lived credentials needs additional server-side
integration. For static credentials, restrict quotas, monitor egress and rotate
regularly. Never reuse application JWT/database credentials for TURN.

### B. Self-hosted coturn

Use a separate Linux VM with a public IP and a DNS record such as
`turn.your-domain.com`. Vercel Functions cannot host a TURN daemon.

1. Install a current, maintained coturn package from your OS repository.
2. Point the TURN DNS A record at the VM. Do not place it behind an HTTP-only
   reverse proxy/CDN. Add an AAAA record only if IPv6 is properly configured.
3. Obtain a trusted TLS certificate for the TURN hostname. Configure renewal
   and reload/restart coturn after renewal; ensure the service account can read
   the certificate and private key without making them world-readable.
4. Copy [`config/turn/turnserver.conf.example`](config/turn/turnserver.conf.example)
   into your service configuration, commonly `/etc/turnserver.conf`. Replace
   the hostname, public/private IPs, certificate paths, username and password.
   Generate a dedicated strong random password, for example with
   `openssl rand -hex 32`; store it in a password manager and the protected
   coturn/Vercel settings, never in Git.
5. Permit the following inbound traffic in **both** the VM firewall and cloud
   security group. Permit outbound UDP relay traffic to public peer addresses.

   | Ports | Protocol | Purpose |
   | --- | --- | --- |
   | 3478 | UDP and TCP | TURN client transport |
   | 5349 | TCP | TURN over TLS |
   | 49160–49200 | UDP | Example relay allocation range |
   | 443, if configured as the TLS listening port | TCP | Restrictive-network fallback |

   Certificate issuance/renewal may additionally require TCP 80 for HTTP-01;
   DNS-01 can avoid that requirement. Expand relay ports and quotas together
   as concurrency grows. This small range is not a large-scale hosting plan.
6. Start/enable the OS coturn service, inspect its logs and validate relay
   allocation with the supplied credentials. Service names/enablement files
   vary by distribution; check the installed package's instructions.
7. Set matching `TURN_URL`, `TURN_USERNAME`, `TURN_CREDENTIAL` in Vercel and
   redeploy. For TCP 443 on a dedicated VM, change `tls-listening-port` to 443,
   update firewall rules/URLs and configure the OS service's low-port binding
   permissions. Do not simply change the URL without changing the listener.

The example uses standard long-term username/password authentication because
that is what the current application consumes. It deliberately does not enable
coturn `use-auth-secret`. Converting to automatically minted expiring HMAC
credentials is a separate application enhancement.

## 3. Invoice email — optional

1. Create a Resend project and verify a domain you control, including the DNS
   records Resend requires. An arbitrary Gmail address is not a verified sender.
2. Create a send-email API key with appropriate permissions.
3. Set the server-side values:

   ```dotenv
   RESEND_API_KEY=YOUR_RESEND_API_KEY
   EMAIL_FROM="CareerScope <billing@your-verified-domain.com>"
   ```

4. Redeploy. Create/send a **preview invoice** only to an approved test mailbox,
   then confirm delivery and the PDF attachment. Do not create synthetic
   financial records in production. Without these values, PDF downloads still
   work and administrators can send invoices manually.

## 4. Payment instructions

Keep:

```dotenv
SUBSCRIPTION_AMOUNT_MINOR=2000
SUBSCRIPTION_CURRENCY=USD
COMPANY_NAME=CareerScope
COMPANY_ADDRESS=Sinkor, Monrovia, Liberia
```

Set `PAYMENT_INSTRUCTIONS` to your approved destination details, such as the
merchant name, bank/mobile-money account reference, contact channel and request
to submit the external transaction reference. Do not include credentials, PINs,
OTPs or card details. Keep preview instructions explicitly marked **TEST ONLY**.

These variables configure a manual payment ledger, **not** a charging gateway.
Do not add payment-provider keys expecting automatic charges to start.

## 5. AI counselors — activation remains deferred

The 50 profiles and their career mappings already exist. Admins can manage
career mappings, assignments and levels at `/admin/users`; the directory is at
`/admin/ai-counselors`. The application intentionally rejects activation and
live conversation requests in configure-later mode.

There is no supported `AI_ENABLED=true`, `OPENAI_API_KEY` or model environment
switch in this release. To activate later, first approve a provider/model,
budget, student/minor privacy policy and data-retention policy. The subsequent
integration must add secure server-side provider access, authorization,
moderation/safety behavior, usage limits, timeouts and explicit admin activation.
Do not enter provider secrets into profile fields or deploy invented AI replies.

## 6. Browser/device requirements

- Serve production over HTTPS; microphone/camera/screen capture need permission.
- Browser/device support determines screen capture and audio-output selection.
- Captions are optional browser speech recognition of the user's microphone,
  require consent, and may send audio to the browser vendor. They are not a
  complete meeting transcript and need no server transcription API key.
- Rooms allow at most six explicitly invited members. A copied link does not
  grant account membership. TURN does not replace these access checks.
- TURN is a relay, not a recorder or SFU. Monitor bandwidth/costs and test a
  six-person session on the devices/networks you expect to support.

## 7. Verification and rollout

The production schema migration has already been applied. For a new isolated
preview database, generate the baseline first and apply the migration explicitly:

```sh
npm run build:server
# Run from server/ with the preview environment file:
node --env-file=.env.neon-test.local db/migrate.js --apply
```

From the repository root, validate on the isolated preview branch:

```sh
npm run build
npm test --prefix server
npm run test:client-forms
npm run test:postgres --prefix server
npm run test:features --prefix server
npx vercel deploy --yes
```

Test a counselor-hosted call between two different networks. Inspect
`chrome://webrtc-internals` in Chrome: a successful selected candidate pair with
a **relay** candidate demonstrates TURN use; merely seeing the warning disappear
does not. Also test UDP-blocked/TLS fallback, screen sharing, mute, reconnect,
six-member capacity and archive access. Browser fake-device tests alone do not
prove restrictive-network connectivity.

After preview validation, deploy production and run read-only verification:

```sh
npx vercel deploy --prod --yes
node server/scripts/verify-deployment.js https://careerscope.site production
```

Keep real credentials in Vercel, a password manager or ignored local environment
files. Do not edit these example files to contain live secrets. This generated
configuration package does not provision a VM/provider, change environment
values, send invoices, activate AI or redeploy the application by itself.
