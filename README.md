# BOOOK — Social Book Discovery & Personal Libraries

BOOOK is a curated digital reading community where every book has one central identity and every reader builds a living personal library.

## Repository Structure

```text
Book/
├── frontend/          # React 19 + TypeScript + Vite + Tailwind CSS application
├── docs/              # Architecture, design system, component guide, and API plan
├── .gitignore
└── README.md
```

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Verification

```bash
cd frontend
npm run typecheck    # Strict TypeScript check (tsc -b)
npm run build        # Production Vite bundle
```

## Documentation

- [Frontend Overview](docs/FRONTEND_README.md)
- [Frontend Architecture](docs/FRONTEND_ARCHITECTURE.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Component Guide](docs/COMPONENT_GUIDE.md)
- [API Integration Plan](docs/API_INTEGRATION_PLAN.md)
