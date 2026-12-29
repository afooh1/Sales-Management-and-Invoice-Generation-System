# TechTrove — Sales Management and Invoice Generation System

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Node.js](https://img.shields.io/badge/Node.js-runtime-339933)
![Express](https://img.shields.io/badge/Express-4.x-000000)
![MongoDB](https://img.shields.io/badge/MongoDB-database-47A248)
[![TechTrove CI](https://github.com/afooh1/Sales-Management-and-Invoice-Generation-System/actions/workflows/ci.yml/badge.svg)](https://github.com/afooh1/Sales-Management-and-Invoice-Generation-System/actions/workflows/ci.yml)

A database-backed sales and inventory management web application for an electronics shop. TechTrove brings customer records, product inventory, sales transactions, loyalty points, downloadable invoices and reports together in one server-rendered interface.

The project is intended as a learning and development foundation for retail management workflows. It is not currently intended for production use or for processing real customer data without additional security and reliability work.

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Using the application](#using-the-application)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Data models](#data-models)
- [Known limitations and roadmap](#known-limitations-and-roadmap)
- [Contributing](#contributing)
- [License](#license)

## Features

| Module | Functionality |
| --- | --- |
| Dashboard | Customer, product and sales counts; sum of recorded sale totals; recent sales and low-stock products (fewer than 10 units). |
| Customer management | Add, list, edit and delete customers, including contact information, address and loyalty points. |
| Product management | Maintain electronic product listings, brand, model, category, specifications, price, stock quantity and description. |
| Sales management | Record single- or multi-product sales, calculate subtotals and totals from product prices, record payment method and sale status, and view sales history. |
| Inventory updates | Deduct quantities when a sale is created and restore them when a sale is deleted. |
| Customer loyalty | Award 10 points for each complete $100 of a sale total; reverse awarded points when the sale is deleted. |
| Sales invoices | Download a PDF containing sale reference, date, status, customer details, line items, totals and payment method. |
| Reports | Download customer and product inventory PDFs. The inventory report includes total item count, inventory value, low-stock and out-of-stock counts. |

Sale editing currently changes only the date, payment method and status; existing line items are intentionally not editable. Payment methods are recorded as data, not processed by a payment gateway.

## Technology stack

- **Node.js and Express 4.x** — application runtime, routing and server logic.
- **MongoDB and Mongoose 8.x** — database persistence and schema-defined models.
- **EJS 3.x** — server-rendered page templates.
- **HTML, CSS and JavaScript** — browser interface.
- **PDFKit** — PDF generation in the report controller.
- **Nodemon** — development server with automatic restarts.

The application follows an MVC-style separation: Express routes invoke controllers, controllers use Mongoose models, and views render the results with EJS.

## Getting started

### Prerequisites

- Git
- A supported Node.js LTS release with npm (Node.js 22 or 24 recommended; not a verified project requirement)
- A local MongoDB instance or a MongoDB Atlas database you own and are authorized to use
- A terminal and web browser

### 1. Clone the repository

```bash
git clone https://github.com/afooh1/Sales-Management-and-Invoice-Generation-System.git
cd Sales-Management-and-Invoice-Generation-System
```

### 2. Install dependencies

```bash
npm install
npm install pdfkit body-parser
```

`pdfkit` and `body-parser` are imported directly by the application but are not declared as direct dependencies in the current package manifest. The second command adds them to your local copy. Once the manifest and lockfile have been corrected upstream, dependency installation can be done reproducibly with `npm ci`.

### 3. Configure a safe database connection (required before running)

The current source requires a configuration correction: replace the hardcoded connection string in `index.js` with an environment variable. Never use credentials embedded in repository history, and never commit database credentials.

In your local `index.js`, replace the existing `mongoose.connect(...)` connection setup with:

```js
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is required");
}

mongoose
  .connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
```

For local development, start MongoDB separately and set your connection variable in the terminal:

```bash
export MONGODB_URI='mongodb://127.0.0.1:27017/techtrove_dev'
export PORT=4000
```

For Atlas, use a new connection URI from your own Atlas account, with a least-privilege database user and an appropriately restricted network access list. The `PORT` variable is already supported by the existing application; `MONGODB_URI` requires the source change above.

### 4. Start the development server

```bash
npm start
```

Open **http://localhost:4000** in your browser. The configured npm start script launches `nodemon index.js`.

Alternatively, after setting the environment variables:

```bash
node index.js
```

The application does not require an external payment service. Create demo customers and products through the forms to populate a fresh development database. Only use fictitious customer data.

### Troubleshooting

| Symptom | Check |
| --- | --- |
| Cannot find module `pdfkit` or `body-parser` | Install the missing direct dependencies described above. |
| Database connection fails | Verify that MongoDB is running, the URI is valid, and access is authorized. For Atlas, check database user permissions and network access. |
| Dashboard displays zero totals | Check the database connection and create sample records. The existing dashboard uses zero totals as its fallback when data retrieval fails. |
| Port already in use | Set another port, for example `export PORT=4001`, and restart. |
| PDF fails to download | Confirm the application can write to `public/reports/` and that the related records still exist. |

## Using the application

1. **Dashboard:** Open `/` to review summary counts, recorded sales totals, recent transactions and products with low stock.
2. **Customers:** Open `/customers`, add a customer with a unique customer ID and contact details, and edit or remove records as needed.
3. **Products:** Open `/products`, add a product with a unique product ID, name, brand, model, category, price and available stock. Add optional processor, RAM, storage and description details.
4. **Record a sale:** Open `/sales/add`, select a customer, enter a unique sale ID, select one or more in-stock products and their quantities, and choose a payment method and status. The server calculates amounts using the stored product prices and updates stock and loyalty points.
5. **Review sales:** Open `/sales` to view the transaction history, update supported sale fields or delete a sale. Deleting a sale also attempts to restore its stock and reverse its earned loyalty points.
6. **Download documents:** Use the PDF routes below to download customer reports, inventory reports and individual invoices.

Use a disposable database for development. The current implementation does not fully protect inventory from invalid quantities, concurrent sales, failed multi-step writes or references to deleted customers/products.

## Routes

The application primarily serves HTML pages and form submissions rather than a standalone JSON REST API. Delete endpoints return JSON; PDF endpoints return downloadable files.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Dashboard |
| GET | `/customers` | List customers |
| GET / POST | `/customers/add` | Show form / create customer |
| GET / POST | `/customers/edit/:id` | Show form / update customer |
| DELETE | `/customers/:id` | Delete customer |
| GET | `/products` | List products |
| GET / POST | `/products/add` | Show form / create product |
| GET / POST | `/products/edit/:id` | Show form / update product |
| DELETE | `/products/:id` | Delete product |
| GET | `/sales` | List sales |
| GET / POST | `/sales/add` | Show form / create sale |
| GET / POST | `/sales/edit/:id` | Show form / update sale date, status and payment method |
| DELETE | `/sales/:id` | Delete sale and reverse inventory/loyalty changes |
| GET | `/pdf/customers` | Download customer report |
| GET | `/pdf/products` | Download inventory report |
| GET | `/pdf/invoice/:id` | Download individual invoice |

In routes containing `:id`, supply the MongoDB document `_id`, not the human-readable customer, product or sale ID.

## Project structure

```text
Sales-Management-and-Invoice-Generation-System/
├── controllers/
│   ├── customer.controller.js
│   ├── product.controller.js
│   ├── sale.controller.js
│   └── pdf.controller.js
├── models/
│   ├── customer.model.js
│   ├── product.model.js
│   └── sale.model.js
├── routes/
│   ├── customer.routes.js
│   ├── product.routes.js
│   ├── sale.routes.js
│   └── pdf.routes.js
├── views/                 # EJS pages and templates
├── public/                # Static assets and generated PDF reports (at runtime)
├── utils/                 # Utility code
├── Invoices/              # Existing invoice artifacts
├── index.js               # Express entry point and dashboard
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

PDF routes create files temporarily in `public/reports/`, respond with downloads, then attempt to delete the generated files. The existing `Invoices/` folder is not the runtime output location used by these controllers.

## Data models

| Model | Main fields |
| --- | --- |
| Customer | Unique `customerID`, name, email, phone, address, loyalty points, registration date and timestamps. |
| Product | Unique `productID`, name, brand, model, category, processor, RAM, storage, price, stock, description and timestamps. |
| Sale | Unique `saleID`, customer reference, line items (product reference, quantity, unit price and subtotal), total amount, payment method, sale date, status and timestamps. |

Supported product categories: Laptop, Desktop, Tablet, Monitor, Accessories and Components.

Supported payment methods: Cash, Credit Card, Debit Card, Bank Transfer and PayPal.

Supported sale statuses: Pending, Completed and Cancelled. These are currently recorded labels; changing status does not reverse or reapply stock or loyalty points.

## Known limitations and roadmap

Contributions are welcome in the following areas:

- [ ] Secure database configuration and removal of credentials from source and repository history.
- [ ] Declare all runtime dependencies and align npm package metadata with the MIT license and project name.
- [ ] Add authentication, authorization, CSRF protection and request validation before any public deployment.
- [ ] Validate inventory availability, quantities, IDs and all sale inputs before modifying records; make sale creation and deletion atomic with MongoDB transactions where supported.
- [ ] Define status transitions and preserve historical invoices when customer or product records change or are deleted.
- [ ] Stream PDFs directly to authorized users rather than storing customer reports in a publicly served directory; improve pagination and replace template footer placeholders.
- [ ] Use explicit sorting/limiting for recent sales and correct revenue reporting according to payment status.
- [ ] Add automated tests for calculations, loyalty, stock consistency, CRUD, reports and failure cases.
- [ ] Add a `.gitignore`, sanitized environment example, CI workflow and reproducible demo dataset.
- [ ] Improve accessibility, responsive layouts and customization of shop details.

The current `npm test` script is a placeholder that exits unsuccessfully; automated tests have not yet been configured. Do not use this application with production or sensitive data until the relevant limitations are resolved.

## Contributing

Bug reports, documentation updates, tests and focused improvements are welcome. To propose a change:

1. Open an [issue](https://github.com/afooh1/Sales-Management-and-Invoice-Generation-System/issues) describing the problem or improvement.
2. Fork the repository and create a descriptive feature branch.
3. Make the change, test it with synthetic data and document any setup changes.
4. Open a pull request explaining what changed, why it matters and how it was tested.

Never include secrets, personal data or generated invoices containing real customer information in issues, commits or pull requests. If you discover a vulnerability, avoid publishing credentials or exploit details in a public issue.

## License

This repository is distributed under the [MIT License](LICENSE), copyright © 2026 Tunde Afolabi. The original license notice must be preserved when redistributing copies or substantial portions of the software. The npm package metadata currently lists ISC and should be aligned with the repository's MIT license.

**Maintainer:** [Tunde Afolabi (@afooh1)](https://github.com/afooh1)
