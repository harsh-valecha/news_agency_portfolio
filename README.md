# News Agency Portfolio

A professional, clean, and responsive portfolio template designed for news agencies, journalists, and content creators to showcase their published articles, portfolios, and professional experience.

> **Important**
> 
> This is a dummy project and portfolio website template created specifically 
> to showcase web development skills. It is free and open-source, meaning 
> anyone can use, modify, or deploy this template for their own needs.


## 🚀 Tech Stack

- **Backend:** Python / Django
- **Database:** SQLite
- **Frontend:** HTML, CSS (Django Template Language)
- **Media:** Image upload support via `ImageField` (requires Pillow)
- **Testing:** Playwright, TypeScript
- **Environment:** Virtualenv

## 📁 Directory Structure

```text
.
├── core/                    # Main Django application (Views, Models, Templates, Migrations)
│   ├── migrations/           # Database migrations
│   ├── templates/            # HTML templates for the site
│   ├── models.py             # Schema: Category, NewsArticle, ContactMessage
│   ├── urls.py               # App URL routing
│   └── views.py             # Logic for page rendering
├── news_agency_portfolio/    # Django project configuration and settings
│   ├── settings.py           # Global project settings
│   └── urls.py               # Main URL routing
├── test-artifacts/           # UI screenshots for documentation
├── e2e/                     # Playwright end-to-end test suite
├── crawler.ts               # Utility to generate E2E specs from site routes
├── seed_data.py             # Script to populate the database with demo content
├── manage.py                # Django management command-line utility
├── db.sqlite3               # SQLite database file
└── package.json             # Node.js configuration for E2E tests
```

## 🛠️ Setup & Installation

### Prerequisites
- Python 3.x
- Node.js & npm (for running E2E tests)

### Installation
1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd news_agency_portfolio
   ```

2. **Set up a Python virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
    ```bash
    pip install django pillow
    npm install
    ```

4. **Prepare the database:**
    ```bash
    python manage.py migrate
    ```

5. **(Optional) Seed demo content:**
    ```bash
    python seed_data.py
    ```

### Running the Application
To start the development server:
```bash
python manage.py runserver
```
The site will be available at `http://127.0.0.1:8000`.

### Running Tests
To run the end-to-end tests using Playwright:
```bash
npm test
```

## ✨ Features

- **Home Page:** A welcoming landing page with featured content.
- **Portfolio:** A curated list of published works and articles.
- **Article Detail:** Dedicated pages for full article reading.
- **About Page:** Information about the agency/journalist.
- **Contact Page:** A functional contact form that persists submissions to the database via the `ContactMessage` model.
- **Admin Dashboard:** Full content management system via Django Admin.

## 📸 Screenshots

| Home Page | Portfolio |
|---|---|
| ![Home](test-artifacts/home.png) | ![Portfolio](test-artifacts/portfolio.png) |
| *Landing page overview* | *Articles and work listing* |

| Article Detail | About Page |
|---|---|
| ![Article Detail](test-artifacts/article_detail.png) | ![About](test-artifacts/about.png) |
| *Detailed view of a single article* | *About the agency/journalist* |

| Contact Page | Admin Dashboard |
|---|---|
| ![Contact](test-artifacts/contact.png) | ![Admin](test-artifacts/admin.png) |
| *Contact form and details* | *Backend management interface* |

## 📄 License
Licensed under MIT — see [LICENSE](LICENSE)

## ✉️ Contact
For more information or inquiries, visit [harshvalecha.vercel.app](https://harshvalecha.vercel.app)
