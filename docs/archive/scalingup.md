# 📈 Supporting Scaling-Up Technical Document — High School LMS

**Purpose:** explain how to scale your single-school LMS into a multi-school SaaS platform using the same Django + DRF backend and React + React Native frontends. Covers frontend branding, deployment patterns, detailed comparisons of Option A (shared DB) vs Option C (separate DBs), onboarding flow, migration steps, infra recommendations and operational checklist.

---

## 1 — Executive summary

* One codebase, one repo: **serve many schools** (tenants) from a single deploy.
* Schools get isolated data, per-school branding, and feature toggles.
* Start fast with **Option A (Shared DB)** for MVP. Migrate heavy/enterprise clients to **Option C (Separate DBs)** as they grow.
* React web + React Native mobile remain **single deployments** — they load the right data and branding at runtime.

---

## 2 — Core concepts & terminology

* **Tenant / School** — a record describing a client (name, domain, features, logo).
* **Tenant resolution** — how the backend decides which school the request belongs to (subdomain, custom domain, or JWT).
* **Tenant context** — the `request.school` (or similar) object available during request processing; used to scope queries.
* **Shared DB vs Separate DBs** — two multi-tenancy strategies (pros/cons later).

---

## 3 — How a single frontend serves many schools (branding + data)

### Flow (web):

1. User visits `greenville.lms.com` (or `lms.com/login?school=greenville`).
2. React app boots, reads `window.location.hostname` and calls:

   ```
   GET /api/public/school-config/?domain=greenville.lms.com
   ```

   → Returns `{ name, logo_url, primary_color, features, subdomain, theme }`.
3. React applies theming & UI overrides (logo, colors, feature flags).
4. On login, client obtains JWT. JWT includes `school_id` or backend resolves school again using domain.
5. All subsequent API calls include Authorization header; backend middleware enforces tenant context.

### Flow (mobile):

* Single app in stores. On first-run:

  * User selects school or provides email domain.
  * App calls `/api/public/school-config/` to pull branding and features.
  * App stores `school_id` in secure storage; all API calls include `school_id` or JWT scoped to school.

**Result:** one frontend artifact but fully branded per school at runtime.

---

## 4 — Tenant resolution strategies

* **Primary (recommended):** subdomain mapping (`school.lms.com`). Backend middleware resolves `school = School.objects.get(domain=hostname)`.
* **Alternate:** custom domain (CNAME) pointing to your app + Host header lookup.
* **Fallback:** pass `school_id` in request or sign-in flow (less elegant, more risk).

---

## 5 — Database options — detailed comparison

### Option A — Shared Database (Soft multi-tenancy)

**How:** one DB; all tenant-scoped tables have `school_id` FK. Every query must filter by `school`.

**Pros**

* Fast to implement (good for MVP).
* Lower infra cost, one migration path.
* Easier to develop and debug.

**Cons**

* Data leakage risk if a query omits the `school` filter.
* Large schools can slow down entire DB.
* Backups/restores per school are more complex (need partial dumps).
* Harder to meet strict compliance/isolation requirements.

**When to use**

* Proof-of-concept, early pilots, many small schools.

**Technical notes**

* Add DB-level policies if available (Row-Level Security in Postgres) to reduce leakage risk.
* Use Django ORM patterns that enforce tenant filter centrally (middleware + QuerySet manager).

---

### Option C — Separate Database per School (Hard isolation)

**How:** one PostgreSQL database per school. Django database router directs queries to the correct DB.

**Pros**

* Strong isolation — virtually zero cross-tenant leakage risk.
* Simpler per-school backup/restore and scaling (vertical/horizontal).
* Enterprise-ready for clients who demand strict isolation.

**Cons**

* More operational complexity: DB provisioning, migrations per DB, monitoring per DB.
* Infra cost increases (many DBs).
* Slightly more complexity in code (DB router + provisioning scripts).

**When to use**

* Large schools, enterprise clients, regulatory/compliance needs.

---

## 6 — Recommendation (hybrid path)

1. **Start with Option A** for rapid onboarding & validation.
2. Implement tenant-safe coding practices (middleware + managers + tests).
3. Provide automation to **migrate a tenant from Option A → Option C** (scripted DB dump/restore + routing).
4. For large/enterprise tenants, create their own DB and move them (Option C).

This hybrid gives you speed to market + upgrade path for bigger clients.

---

## 7 — Implementation details & code snippets

### Tenant model (core)

```python
# accounts/models.py
class School(models.Model):
    name = models.CharField(max_length=200)
    domain = models.CharField(max_length=255, unique=True)  # subdomain or domain
    logo = models.ImageField(upload_to='school_logos/', null=True, blank=True)
    features = models.JSONField(default=dict)
    db_name = models.CharField(max_length=200, null=True, blank=True)  # for Option C
```

### Tenant middleware (resolve school by host)

```python
# accounts/middleware.py
from django.http import Http404
from .models import School

class TenantMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        host = request.get_host().split(':')[0]
        # assume subdomain.domain.tld -> subdomain is first token
        subdomain = host.split('.')[0]
        try:
            school = School.objects.get(domain__iexact=host)
        except School.DoesNotExist:
            raise Http404("School not found")
        request.school = school
        return self.get_response(request)
```

### DB router (Option C)

```python
# accounts/db_router.py
def get_school_db():
    # logic reading from request context or threadlocal
    # return 'default' or 'school_db_<id>'
    pass

class SchoolRouter:
    def db_for_read(self, model, **hints):
        return get_school_db()

    def db_for_write(self, model, **hints):
        return get_school_db()

    def allow_migrate(self, db, app_label, model_name=None, **hints):
        # migrations logic
        return True
```

### Tenant-aware QuerySet pattern (Option A safety)

```python
class TenantQuerySet(models.QuerySet):
    def for_request(self, request):
        return self.filter(school=request.school)

# usage: Assignment.objects.for_request(request).filter(...)
```

---

## 8 — Onboarding flow: “Create New School” (automated)

1. Admin fills a form: `school_name, subdomain, contact email, initial admin user`.
2. Backend creates `School` record in main DB.
3. If **Option A**:

   * Create initial grade/subject templates and seed data in shared DB.
   * Provision a default admin user tied to `school`.
4. If **Option C** (enterprise or chosen):

   * Provision a new PostgreSQL DB (cloud API or automation).
   * Run migrations on new DB.
   * Seed base data (grades, terms, roles).
   * Store `db_name` on School.
5. Create DNS records / CNAME (if using custom domains) — automate via DNS provider API.
6. Generate SSL certs (Let's Encrypt or managed provider).
7. Email the admin with login link: `https://subdomain.lms.com`.

**Automation tools**: Terraform (infra), Ansible (provision), realistic is to start with scripts calling AWS RDS or DigitalOcean DB APIs.

---

## 9 — Migration path: Option A → Option C

1. Lock tenant (read-only mode) or perform maintenance window.
2. Dump tenant data from shared DB:

   * Use `pg_dump` filtered by tables & `WHERE school_id = X`, or export via custom scripts.
3. Create new PostgreSQL DB for the tenant.
4. Run migrations on new DB.
5. Import data into new DB with proper ID mapping.
6. Update `School.db_name` to point to new DB.
7. Update DB router or DNS so future requests route to tenant DB.
8. Run a smoke test and bring tenant back online.

**Note:** build tooling to assist (avoid manual SQL). Consider using dedicated ETL scripts in Python (manage.pk etc).

---

## 10 — Frontend specifics (how branding & feature toggles are applied)

* **School config endpoint (public)**: `/api/public/school-config/?domain=greenville.lms.com` returns:

  ```json
  {
    "id": 12,
    "name": "Greenville High",
    "logo": "https://cdn.lms.com/logos/gv.png",
    "theme": { "primary": "#0055aa", "accent": "#ffd200" },
    "features": { "fees": true, "extracurricular": false }
  }
  ```
* React reads config and stores in a Context provider; components read `ThemeContext` and `FeaturesContext`.
* Do not hard-code school assets in build — always fetch at runtime.

---

## 11 — Infrastructure & deployment recommendations

* **Backend**: containerize (Docker); run on Kubernetes / Docker Compose during early stages; host DB on managed Postgres (AWS RDS, DigitalOcean Managed DB).
* **Frontend**: host React static files on Netlify / Vercel / S3 + CloudFront. Use a single deployment; DNS wildcards `*.lms.com` to point to frontend.
* **Mobile**: single Expo/React Native app; uses same API.
* **SSL**: wildcard cert for `*.lms.com` or automated per-domain LetsEncrypt via ACME.
* **CI/CD**: GitHub Actions — run tests, build docker images, deploy to staging/production.
* **Secrets**: HashiCorp Vault / or envs in your provider.
* **Monitoring**: Sentry for errors; Prometheus + Grafana for metrics.
* **Backups**: automated per-DB snapshots. For Option C, backups are per-tenant.

---

## 12 — Security & compliance

* Enforce tenant context in ORM queries and serializers.
* Consider Postgres Row Level Security (RLS) for Option A to strengthen isolation.
* Audit logs for cross-tenant administrative actions.
* Encrypt sensitive data (e.g., student PII) at rest and in transit.
* Follow local regulations (POPIA in South Africa) for student data.

---

## 13 — Cost considerations

* Option A: lower infra cost initially (one DB), lower ops overhead.
* Option C: higher per-tenant cost; charge enterprise clients extra for dedicated DBs.
* Provide pricing models aligned with this: e.g., basic shared-tier vs dedicated enterprise tier.

---

## 14 — Feature toggles & per-school customization

* `School.features` JSON controls what to show in UI and what APIs to enable.
* For per-school UI overrides beyond theming, support a `custom_css` or `branding_assets` bucket.
* For code-level differences, use feature flags (LaunchDarkly or homemade).

---

## 15 — Operational playbook (checklist)

**Before onboarding a tenant**

* [ ] School record created
* [ ] DNS & SSL prepared
* [ ] DB (shared or new) provisioned & migrated
* [ ] Admin user created and email sent
* [ ] Backup policy assigned

**For scaling**

* [ ] Automate DB provisioning + migration scripts
* [ ] Build admin console for tenant management (view usage, move to dedicated DB)
* [ ] Implement monitoring per tenant (alerts for heavy usage)

---

## 16 — Developer safety patterns (prevent data leakage)

* Centralize tenant resolution in middleware — never rely on client-sent `school_id` for security-critical scoping.
* Add a `BaseModel` that auto-adds `school` FK for tenant-scoped models.
* Add tests that assert any queryset for tenant-scoped models includes `.filter(school=...)`.
* Use database constraints or Row Level Security where possible.

---

## 17 — Example endpoints (tenant-aware)

* `GET /api/assignments/` — returns assignments for `request.school` (and for the logged-in student/role).
* `POST /api/schools/` — create tenant (internal/admin-only).
* `GET /api/public/school-config/?domain=...` — public branding & features.

---

## 18 — Timeline & next steps (practical)

**Week 0–2**: implement `School` model, TenantMiddleware, `school-config` endpoint, frontend runtime branding. Switch existing features to use `request.school`.
**Week 3–6**: harden tenant filtering (QuerySet managers), implement onboarding UI for creating a school (manual provisioning for Option C for now), add feature flags.
**Month 2–3**: implement automated DB provisioning for dedicated tenants (Option C path), write migration scripts Option A → C.
**Month 3–6**: build admin console, mobile app polish, monitoring & SSO, pilot with 2–3 schools.

---

## 19 — Appendix: Migration checklist (Option A → Option C)

* [ ] Freeze writes (maintenance window) for tenant
* [ ] Export tenant data (custom exports)
* [ ] Provision new DB and run migrations
* [ ] Import data, fix FKs and sequences
* [ ] Update `School.db_name` and router mapping
* [ ] Smoke tests
* [ ] Open tenant
