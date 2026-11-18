# Security Policy & Hardening Guidelines

## Supported Versions

| Version | Supported | Notes |
| :--- | :--- | :--- |
| `1.0.x` | Yes | Current production release |
| `< 1.0.0` | No | Legacy versions |

---

## 🛡️ Security Controls & Mitigations

### 1. Content Security Policy (CSP)
The application enforces a strict Content Security Policy via HTTP headers in `nginx.conf`:

```http
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https://rickandmortyapi.com; connect-src 'self' https://rickandmortyapi.com;
```

### 2. HTTP Security Headers
- `X-Frame-Options: SAMEORIGIN` - Prevents clickjacking attacks.
- `X-Content-Type-Options: nosniff` - Prevents MIME-type sniffing.
- `Referrer-Policy: strict-origin-when-cross-origin` - Protects sensitive path parameters across cross-origin requests.
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` - Restricts browser capabilities not utilized by the app.

### 3. Client-Side Sanitization
- LocalStorage parsing safely handles malformed JSON without crashing the application through `StorageError` handling in `storage.utils.ts`.
- React automatically escapes rendered strings in JSX, preventing Cross-Site Scripting (XSS).
- Safe type validation on external API payloads.

### 4. Container Hardening
- The production Docker image uses `alpine-slim` with a minimal attack surface.
- Hardened Nginx configuration removes unnecessary server tokens and information disclosure headers.
- Container health checks verify application availability every 30 seconds.

---

## 📬 Reporting Vulnerabilities

If you discover a security vulnerability within this repository, please do not disclose it publicly via an issue. Instead, report it privately to the maintainers with:
1. Detailed description of the vulnerability
2. Steps or proof-of-concept to reproduce
3. Potential impact assessment
