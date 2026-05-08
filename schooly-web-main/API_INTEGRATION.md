# API Integration Guide - Academic Curator ERP

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080` | Spring Boot base URL |
| `VITE_USE_MOCK_API` | `true` | `true` enables MSW handlers |
| `VITE_APP_ENV` | `development` | Enables dev logs in API client |
| `VITE_ENABLE_DASHBOARD_API` | `true` | Dashboard module API toggle |
| `VITE_ENABLE_SCHOOLS_API` | `true` | Schools module API toggle |
| `VITE_ENABLE_CLASSES_API` | `true` | Classes module API toggle |
| `VITE_ENABLE_STUDENTS_API` | `true` | Students module API toggle |
| `VITE_ENABLE_STAFF_API` | `true` | Staff module API toggle |
| `VITE_ENABLE_FEE_INVOICES_API` | `true` | Fee invoices module API toggle |
| `VITE_ENABLE_PAYMENTS_API` | `true` | Payments module API toggle |
| `VITE_ENABLE_ATTENDANCE_API` | `true` | Attendance module API toggle |

## How to switch mock/live

Use mock backend:

```bash
VITE_USE_MOCK_API=true
```

Use live backend:

```bash
VITE_USE_MOCK_API=false
VITE_API_BASE_URL=http://your-host:8080
```

Then restart Vite.

## Vercel deployment

For this project, production should not call the HTTP load balancer directly from the browser because Vercel serves the app over HTTPS and the browser will block mixed-content requests. Instead:

```bash
VITE_USE_MOCK_API=false
VITE_API_BASE_URL=
```

And proxy API traffic through `vercel.json`:

- `/api/*` -> `http://school-erp-alb-1730301265.us-east-1.elb.amazonaws.com/api/*`
- all other routes -> `/index.html`

That keeps frontend requests same-origin on Vercel and avoids browser mixed-content/CORS issues.

## Module Status (Mock / Live / UI Fallback)

| Module | Mock | Live | Fallback | Notes |
|---|---|---|---|---|
| Dashboard | Yes | Yes | Yes (flag) | Hook-based data + legacy-compatible fallback |
| Schools | Yes | Yes | Service-only | CRUD service available |
| Classes | Yes | Yes | Service-only | CRUD service available |
| Students | Yes | Yes | Partial | Directory list wired, create/update/delete services ready |
| Staff | Yes | Yes | Yes (flag) | Directory wired to hook with fallback |
| Fee Invoices | Yes | Yes | Yes (flag) | Fee collection/management wired with fallback |
| Payments | Yes | Yes | Yes (flag) | Payment create wired in fee collection flow |
| Attendance | Yes | Yes | Yes (flag) | Daily attendance list + submit wired |

## Endpoint Map

### Dashboard
- `GET /api/dashboard/kpis?schoolId={id}`
- `GET /api/dashboard/chart/collection-vs-expenses?schoolId={id}&year={yyyy}`
- `GET /api/dashboard/activity-feed?size={n}`

### Schools
- `GET /api/schools`
- `GET /api/schools/{id}`
- `POST /api/schools`
- `PUT /api/schools/{id}`
- `DELETE /api/schools/{id}`

### Classes
- `GET /api/classes?schoolId={id}`
- `GET /api/classes/{id}?schoolId={id}`
- `POST /api/classes`
- `PUT /api/classes/{id}?schoolId={id}`
- `DELETE /api/classes/{id}?schoolId={id}`

### Students
- `GET /api/students?schoolId={id}&classId={id?}`
- `GET /api/students/{id}?schoolId={id}`
- `POST /api/students`
- `PUT /api/students/{id}?schoolId={id}`
- `DELETE /api/students/{id}?schoolId={id}`

### Staff
- `GET /api/staff?schoolId={id}`
- `GET /api/staff/{id}?schoolId={id}`
- `POST /api/staff`
- `PUT /api/staff/{id}?schoolId={id}`
- `DELETE /api/staff/{id}?schoolId={id}`

### Fee Invoices
- `GET /api/fee-invoices?schoolId={id}&studentId={id?}`
- `GET /api/fee-invoices/{id}?schoolId={id}`
- `POST /api/fee-invoices`
- `PUT /api/fee-invoices/{id}?schoolId={id}`
- `DELETE /api/fee-invoices/{id}?schoolId={id}`

### Payments
- `GET /api/payments?schoolId={id}&invoiceId={id?}`
- `POST /api/payments`

### Attendance
- `GET /api/attendance?schoolId={id}&studentId={id?}`
- `POST /api/attendance`

## Migration Notes (Incremental)

### Dashboard
- Old static KPI/chart/feed data moved into fallback layer.
- New hooks enabled by `VITE_ENABLE_DASHBOARD_API`.
- Compatibility maintained with same card/feed visual contract.

### Staff
- Old static directory data moved into fallback layer.
- Added API list/stats integration with filter/search debounce.

### Fees and Payments
- Old fee records/invoice lists moved into fallback layer.
- Fee collection screen now uses invoice list + payment create mutation.

### Attendance
- Daily attendance now reads API list and submits bulk records.
- Existing local mark/toggle interaction preserved as UI compatibility state.

## Known Backend Gaps and Temporary Adapters

| Gap | Adapter |
|---|---|
| Student backend fields vary (`admissionNo` vs `admissionNumber`) | Zod schema accepts both aliases |
| Class identifiers vary (`classId` vs `classGroupId`) | Student schema + mapper normalize both |
| Not all screen-level CRUD forms are fully wired yet | Services are ready; remaining UI forms can migrate module-by-module |
