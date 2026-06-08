# Deployment Guide — DigitalOcean

This guide deploys the Altfred website to **DigitalOcean App Platform** using a
Docker image hosted in the **DigitalOcean Container Registry (DOCR)**.

```
Developer machine
  └─ docker buildx build (linux/amd64)
      └─ DigitalOcean Container Registry (DOCR)
          └─ DigitalOcean App Platform
              └─ Custom domain
                  └─ HTTPS (managed, automatic)
```

All commands below use **placeholder values** — replace them with your own.

| Placeholder            | Example                  | Meaning                                |
| ---------------------- | ------------------------ | -------------------------------------- |
| `<REGISTRY_NAME>`      | `altfred`                | Your DOCR registry name (account-wide) |
| `<IMAGE_NAME>`         | `altfred-website`        | The image / repository name            |
| `<TAG>`                | `latest` or a git SHA    | Image tag                              |
| `<APP_ID>`             | `a1b2c3d4-...`           | App Platform application ID            |
| `<DOMAIN>`             | `altfred.com`            | Your custom domain                     |

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) with Buildx (Docker Desktop includes it).
- The [`doctl`](https://docs.digitalocean.com/reference/doctl/how-to/install/) CLI.
- A DigitalOcean account, authenticated:

  ```bash
  doctl auth init
  ```

> **Apple Silicon / ARM note:** App Platform runs **linux/amd64**. If you build
> on an ARM Mac, you **must** target that platform with
> `docker buildx build --platform linux/amd64 ...`, otherwise the container will
> fail to start. All build commands below already include this flag.

---

## 1. Create a Container Registry

Create the registry once per account (choose a region close to your app):

```bash
doctl registry create <REGISTRY_NAME> --subscription-tier basic --region nyc3
```

Confirm it exists:

```bash
doctl registry get
```

Your image path will be: `registry.digitalocean.com/<REGISTRY_NAME>/<IMAGE_NAME>`.

## 2. Authenticate Docker with DOCR

This writes registry credentials into your Docker config:

```bash
doctl registry login
```

## 3. Build the image

Build for `linux/amd64`, injecting your production site URL:

```bash
docker buildx build \
  --platform linux/amd64 \
  --build-arg NEXT_PUBLIC_SITE_URL=https://<DOMAIN> \
  -t <IMAGE_NAME> \
  --load .
```

`--load` makes the built image available to your local Docker so it can be
tagged and pushed.

### (Optional) Smoke-test locally

```bash
docker run --rm -p 3000:3000 -e NEXT_PUBLIC_SITE_URL=http://localhost:3000 <IMAGE_NAME>
# In another terminal:
curl -fsS http://localhost:3000/api/health   # -> {"status":"ok",...}
```

## 4. Tag the image for DOCR

```bash
docker tag <IMAGE_NAME> registry.digitalocean.com/<REGISTRY_NAME>/<IMAGE_NAME>:<TAG>
```

## 5. Push the image

```bash
docker push registry.digitalocean.com/<REGISTRY_NAME>/<IMAGE_NAME>:<TAG>
```

Verify the repository now has your tag:

```bash
doctl registry repository list-tags <IMAGE_NAME>
```

## 6. Create the App Platform application

A ready-to-use spec is provided at [`.do/app.yaml`](../.do/app.yaml). Edit it so
`image.repository` matches `<IMAGE_NAME>`, set your domain, then:

```bash
doctl apps create --spec .do/app.yaml
```

List your apps to capture the new `<APP_ID>`:

```bash
doctl apps list
```

The app listens on port **3000** and is health-checked at **`/api/health`**, both
already configured in the spec.

> Prefer the dashboard? Go to **Apps → Create App → DigitalOcean Container
> Registry**, select `<IMAGE_NAME>`, set the **HTTP port to 3000** and the
> **health check path to `/api/health`**, and add the `NEXT_PUBLIC_SITE_URL`
> environment variable.

### Updating later

Push a new image tag and either let `deploy_on_push` redeploy automatically
(enabled in the spec for `:latest`), or update explicitly:

```bash
doctl apps update <APP_ID> --spec .do/app.yaml
# or force a fresh deployment:
doctl apps create-deployment <APP_ID>
```

## 7. Connect a custom domain

The domain is declared in [`.do/app.yaml`](../.do/app.yaml). You can also add it
in the dashboard under **App → Settings → Domains**.

- **If DigitalOcean manages your DNS** (the domain's nameservers point to DO),
  App Platform creates the records automatically.
- **If DNS is managed elsewhere**, add the records your app's domain settings
  display — typically a `CNAME` for `www` and an `ALIAS`/`ANAME` (or the
  provided records) for the apex `<DOMAIN>`.

Check status:

```bash
doctl apps get <APP_ID>
```

## 8. Enable HTTPS

HTTPS is **automatic**. Once the domain's DNS resolves to the app, App Platform
provisions and renews a free **Let's Encrypt** certificate and redirects HTTP to
HTTPS. No manual configuration is required — just wait for the certificate to
finish provisioning (usually a few minutes).

---

## Troubleshooting

| Symptom                                  | Likely cause / fix                                                                 |
| ---------------------------------------- | ---------------------------------------------------------------------------------- |
| Container starts then crashes on deploy  | Image built for the wrong architecture — rebuild with `--platform linux/amd64`.    |
| CSS/images missing in the container      | Ensure you built from the repo root so the `public/` and `.next/static` COPY steps run. |
| Health checks failing                    | Confirm the HTTP port is **3000** and the health path is **`/api/health`**.         |
| Wrong canonical / OG URLs                | `NEXT_PUBLIC_SITE_URL` must be set at **build time** (it is inlined into the bundle). |
| `pnpm install` fails in build            | The `pnpm-lock.yaml` must be committed and in sync with `package.json`.             |
