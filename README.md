# News Agency Portfolio

A professional, dynamic portfolio template designed for news agencies, journalists, and content creators to showcase their published work and editorial expertise.

> **Important**
> 
> This is a dummy project and portfolio website template created specifically 
> to showcase web development skills. It is free and open-source, meaning 
> anyone can use, modify, or deploy this template for their own needs.

## 🚀 Tech Stack

- **Backend:** Python 3.x, Django
- **Database:** SQLite
- **Frontend:** Django Templates, HTML5, CSS3
- **Testing:** Playwright, TypeScript, Node.js

## 📂 Directory Structure

```text
.
├── core/                       # Main application logic
│   ├── templates/              # HTML templates for the website
│   ├── models.py               # Database schemas (NewsArticle, Category)
│   ├── views.py                # Page logic and routing
│   └── urls.py                 # App-specific URL configurations
├── news_agency_portfolio/      # Django project configuration
│   ├── settings.py             # Project settings and middleware
│   └── urls.py                 # Root URL routing
├── e2e/                        # End-to-end test suite
├── test-artifacts/             # Project screenshots and visual assets
├── venv/                       # Python virtual environment
├── manage.py                   # Django management utility
├── package.json                # Node.js dependencies and test scripts
├── playwright.config.ts        # Playwright testing configuration
└── seed_data.py                # Script to populate initial database content
```

## 🛠️ Setup & Installation

### Prerequisites
- Python 3.8+
- Node.js & npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd news_agency_portfolio
   ```

2. **Backend Setup**
   ```bash
   # Create and activate virtual environment
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`

   # Install dependencies
   pip install django

   # Run migrations
   python manage.py migrate

   # (Optional) Populate database with sample data
   python manage.py shell -c "from seed_data import seed_db; seed_db()"
   ```

3. **Testing Setup**
   ```bash
   # Install Node dependencies
   npm install

   # Install Playwright browsers
   npx playwright install
   ```

### Running the Project

**Start the Django development server:**
```bash
python manage.py runserver
```
The site will be available at `http://127.0.0.1:8000`.

**Run:**
- Server: `python manage.py runserver`
- E2E Tests: `npx playwright test`

**Features:**
- Article Management: Category-based news articles with images.
- Contact Form: Users can send messages via the contact page (saved to `ContactMessage` model).
- E2E Testing: Automated tests using Playwright, integrated with GitHub Actions. E2E Tests:**
```bash
npx playwright test
```

## ✨ Features

- **Dynamic Home Page**: Showcases a curated list of featured articles to highlight top stories.
- **Categorized Portfolio**: A comprehensive archive of all articles, filterable by news category.
- **Article Detail Views**: Dedicated pages for each story with clean typography and full content display.
- **About Page**: Professional section to detail the agency's mission and history.
- **Contact Page**: Integrated communication point for inquiries.
- **Admin Dashboard**: Full Django administrative interface for managing articles and categories without touching code.

## 📸 Screenshots

| Home Page | Portfolio |
| :--- | :--- |
| ![Home Page](test-artifacts/home.png) | ![Portfolio](test-artifacts/portfolio.png) |
| *Main landing page featuring top stories* | *Categorized archive of all published work* |

| Article Detail | About Page | Contact Page |
| :--- | :--- | :--- |
| ![Article Detail](test-artifacts/article_detail.png) | ![About Page](test-artifacts/about.png) | ![Contact Page](test-artifacts/contact.png) |
| *Full view of a single news article* | *Agency biography and mission statement* | *Get in touch for inquiries* |

---

**Licensed under MIT — see [LICENSE](LICENSE)**

**Contact:** [Harsh Valecha](https://harshvalecha.vercel.app)
