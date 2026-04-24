# 🖤 Django Portfolio — Dark & Minimal

A clean, dark, single-page portfolio built with Django, HTML, CSS, and vanilla JS.

---

## 🚀 Quick Start

### 1. Clone / unzip the project
```bash
cd portfolio
```

### 2. Create a virtual environment & install dependencies
```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Run migrations
```bash
python manage.py migrate
```

### 4. Create a superuser (for the admin panel)
```bash
python manage.py createsuperuser
```

### 5. Run the dev server
```bash
python manage.py runserver
```

Visit → **http://127.0.0.1:8000**  
Admin → **http://127.0.0.1:8000/admin**

---

## 🛠 Customising Your Info

Open `portfolio/views.py` and edit the `owner` dict in the `index` view:

```python
'owner': {
    'name': 'Your Name',
    'title': 'Software Developer',
    'tagline': 'I build clean, performant software.',
    'bio': 'Your bio here...',
    'email': 'hello@yourname.dev',
    'github': 'https://github.com/yourusername',
    'linkedin': 'https://linkedin.com/in/yourusername',
    'twitter': 'https://twitter.com/yourusername',
    'resume_url': '/static/resume.pdf',
}
```

---

## 📦 Adding Projects & Skills

Use the Django admin panel at `/admin` to add:

- **Projects** — title, description, category, tech stack, GitHub/live URL, featured flag
- **Skills** — name, category (Languages / Frameworks / Tools / Databases)
- **Contact Messages** — auto-saved when visitors submit the contact form

---

## 📁 Project Structure

```
portfolio/
├── config/                  # Django settings & URL config
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── portfolio/               # Main app
│   ├── models.py            # Project, Skill, ContactMessage
│   ├── views.py             # index + contact views
│   ├── forms.py             # ContactForm
│   ├── urls.py
│   └── admin.py
├── static/
│   ├── css/style.css        # All styles (dark minimal theme)
│   └── js/main.js           # Cursor, animations, filter, form
├── templates/
│   └── portfolio/index.html # Single-page template
├── manage.py
└── requirements.txt
```

---

## ✨ Features

- **Dark minimal design** with acid-green `#c8ff00` accent
- **Custom cursor** with smooth lag ring
- **Typing effect** on hero tagline
- **Glitch effect** on hero name hover
- **Project filter** — filter by Web / API / Tools without page reload
- **AJAX contact form** — no page refresh, inline error display
- **Scroll reveal** — elements fade in as you scroll
- **Responsive** — works on mobile with hamburger menu
- **Django admin** — manage all content from `/admin`

---

## 🚢 Deployment (quick notes)

1. Set `DEBUG = False` and update `SECRET_KEY` in `settings.py`
2. Set `ALLOWED_HOSTS` to your domain
3. Run `python manage.py collectstatic`
4. Use **gunicorn** + **nginx** or deploy to Railway / Render / Heroku

```bash
pip install gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```
