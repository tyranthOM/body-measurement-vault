# Body Measurement Vault

A production-quality personal body measurement vault designed to help online shoppers retrieve accurate apparel sizing measurements and avoid sizing guesswork.

---

## Architecture Overview

```text
body/
├── client/                      # React (Vite) + Tailwind CSS + Lucide
│   ├── src/
│   │   ├── components/         # BodyMap (SVG), MeasurementEditor, MeasurementList, Navbar, Footer
│   │   ├── config/             # Centralized MEASUREMENT_REGISTRY
│   │   ├── context/            # AuthContext (Google OAuth session state)
│   │   ├── pages/              # LandingPage, Dashboard, SettingsPage, PrivacyPolicy, Terms
│   │   └── utils/              # Bidirectional conversion engine & Axios API client
│   └── package.json
├── server/                      # Node.js + Express + Mongoose + Passport
│   ├── config/                 # DB, Passport, and measurement registry
│   ├── middleware/             # ensureAuthenticated session validator
│   ├── models/                 # User and Measurement (compound unique indexes)
│   ├── routes/                 # authRoutes, measurementRoutes, userRoutes
│   ├── tests/                  # Automated test suites for conversions & validation
│   ├── utils/                  # Canonical cm conversions and exact constants
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## Exact Measurement Conversion Rules

- **Canonical Database Unit:** Centimetres (`cm`).
- **Precision:** Canonical precision is permanently stored and never degraded by repeat conversions.
- **Conversion Constants:**
  - `1 in = 2.54 cm`
  - `1 ft = 30.48 cm`
  - `1 m = 100 cm`
- **Compound Height:** Supported (e.g. `5 ft 9 in = 175.26 cm`).

---

## Automated Tests

To run the automated conversion and security validation tests:

```bash
cd server
npm test
```
