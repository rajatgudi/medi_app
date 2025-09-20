🔹 Roles

customer → browse, cart, checkout, upload prescriptions, track delivery, feedback
vendor (owner) → manage stock, accept orders, approve prescriptions (if pharmacist)
rider → manage deliveries, update delivery status
admin → vendor onboarding, medicine approvals, reports, audit, payouts

🔹 Services + Routes + Roles

1️⃣ Auth Service
| Method | Route                   | Description                        | Roles             |
| ------ | ----------------------- | ---------------------------------- | ----------------- |
| `POST` | `/auth/register`        | Register user (default = customer) | Public            |
| `POST` | `/auth/login`           | Login with email/password          | Public            |
| `GET`  | `/auth/google`          | Google OAuth redirect              | Public            |
| `GET`  | `/auth/google/callback` | OAuth callback → issue JWT         | Public            |
| `POST` | `/auth/refresh`         | Refresh access token               | All authenticated |
| `POST` | `/auth/logout`          | Logout (invalidate refresh token)  | All authenticated |
| `GET`  | `/auth/me`              | Get current profile                | All authenticated |

2️⃣ Catalog Service
| Method | Route                       | Description                                    | Roles             |
| ------ | --------------------------- | ---------------------------------------------- | ----------------- |
| `GET`  | `/medicines`                | Search medicines (q, brand, prescription flag) | All authenticated |
| `GET`  | `/pharmacies`               | Search pharmacies                              | All authenticated |
| `GET`  | `/medicines/:id`            | Medicine details                               | All authenticated |
| `GET`  | `/pharmacy/:id`             | Pharmacy details                               | All authenticated |
| `GET`  | `/pharmacies/:id/medicines` | List stock per pharmacy                        | All authenticated |
| `POST` | `/medicines`                | Add new medicine (approval needed)             | Vendor            |
| `POST` | `/pharmacy`                 | Add new pharmacy (approval needed)             | Admin only        |
| `PUT`  | `/medicines/:id`            | Update medicine (approval needed)              | Vendor            |
| `PUT`  | `/pharmacy/:id`             | Update pharmacy (approval needed)              | Vendor            |
| `PUT`  | `/pharmacy/:id/approve`     | Approve controlled pharmacy  (type)            | Admin only        |
| `PUT`  | `/medicines/:id/approve`    | Approve controlled medicine  (type)            | Admin only        |
|`DELETE`| `/medicines/:id`            | Delete medicine (approval needed)              | Vendor            |
|`DELETE`| `/pharmacy/:id`             | Delete pharmacy (approval needed)              | Vendor            |

3️⃣ Cart Service
| Method   | Route                    | Description                | Roles    |
| -------- | ------------------------ | -------------------------- | -------- |
| `POST`   | `/cart`                  | Create cart (per pharmacy) | Customer |
| `GET`    | `/cart/:userId`          | Get active cart            | Customer |
| `POST`   | `/cart/:cartId/items`    | Add medicine to cart       | Customer |
| `PUT`    | `/cart/items/:itemId`    | Update quantity            | Customer |
| `DELETE` | `/cart/items/:itemId`    | Remove item                | Customer |
| `POST`   | `/cart/:cartId/checkout` | Convert cart → order       | Customer |

4️⃣ Inventory Service
| Method | Route                                        | Description                | Roles                        |
| ------ | -------------------------------------------- | -------------------------- | ---------------------------- |
| `GET`  | `/pharmacies/:pharmacyId/stocks/:medicineId` | Get stock info             | Vendor (own pharmacy), Admin |
| `POST` | `/inventory/reserve`                         | Reserve stock for order    | Customer (via order flow)    |
| `POST` | `/inventory/commit`                          | Commit stock after payment | System (internal)            |
| `POST` | `/inventory/release`                         | Release reservation        | System (internal)            |
| `POST` | `/pharmacy/:id/stocks`                       | Add/update stock           | Vendor (owner), Admin        |

5️⃣ Prescription Service
| Method | Route                        | Description                     | Roles                                        |
| ------ | ---------------------------- | ------------------------------- | -------------------------------------------- |
| `POST` | `/prescriptions`             | Upload prescription (image/PDF) | Customer                                     |
| `GET`  | `/prescriptions/:id`         | View prescription               | Customer (own), Vendor (linked order), Admin |
| `POST` | `/prescriptions/:id/approve` | Approve prescription            | Vendor (pharmacist), Admin                   |
| `POST` | `/prescriptions/:id/reject`  | Reject prescription             | Vendor (pharmacist), Admin                   |

6️⃣ Order Service
| Method | Route                  | Description                        | Roles                                    |
| ------ | ---------------------- | ---------------------------------- | ---------------------------------------- |
| `POST` | `/orders`              | Create order (cart → order\_items) | Customer                                 |
| `GET`  | `/orders/:id`          | Get order details                  | Customer (own), Vendor (assigned), Admin |
| `PUT`  | `/orders/:id/cancel`   | Cancel order                       | Customer (own), Admin                    |
| `POST` | `/orders/:id/accept`   | Accept order                       | Vendor (owner)                           |
| `POST` | `/orders/:id/pack`     | Mark as packed                     | Vendor (owner)                           |
| `POST` | `/orders/:id/complete` | Mark as complete                   | Vendor (owner), Admin                    |

7️⃣ Logistics Service
| Method | Route                    | Description                                     | Roles                 |
| ------ | ------------------------ | ----------------------------------------------- | --------------------- |
| `POST` | `/deliveries`            | Create delivery task from order                 | Vendor (owner), Admin |
| `PUT`  | `/deliveries/:id/status` | Update delivery (out\_for\_delivery, delivered) | Rider                 |
| `GET`  | `/riders/:id/tasks`      | Get rider tasks                                 | Rider                 |
| `GET`  | `/orders/:id/delivery`   | Track delivery                                  | Customer (own), Admin |

8️⃣ Admin Service
| Method | Route                | Description         | Roles |
| ------ | -------------------- | ------------------- | ----- |
| `POST` | `/vendors`           | Onboard new vendor  | Admin |
| `GET`  | `/vendors`           | List vendors        | Admin |
| `POST` | `/riders`            | Add rider           | Admin |
| `GET`  | `/reports/sales`     | Sales reports       | Admin |
| `GET`  | `/reports/inventory` | Inventory reports   | Admin |
| `GET`  | `/audit/logs`        | Security/audit logs | Admin |

✅ With this setup:

Every service has clear RBAC rules.
JWT includes role → middleware checks it.
Routes are protected so only the right persona can access them.