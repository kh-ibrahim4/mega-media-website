# MEGA MEDIA – Digital Agency Website

A responsive multi-page website for a fictional digital media agency, built with plain **HTML**, **CSS** and **JavaScript** – no frameworks or build step.

**Live demo:** https://kh-ibrahim4.github.io/mega-media-website/

## Pages

| Page | Description |
|---|---|
| `index.html` | Landing page with hero and about sections |
| `services.html` | Service cards: web design, web development, digital marketing |
| `contact.html` | Contact form with client-side validation |
| `login.html` | Sign-in form |
| `register.html` | Account creation form |

## Features

- Responsive layout written in hand-coded CSS.
- Contact, login and registration forms validated in JavaScript with inline feedback messages.
- Demo authentication stored in the browser's `localStorage`: register, log in, "remember me", and a navbar that updates for the signed-in user.
- Scroll-to-top button and smooth scrolling.
- Semantic HTML with meta descriptions, `alt` text and ARIA labels.

## Tech stack

HTML5 · CSS3 · vanilla JavaScript · GitHub Pages

## Run locally

```bash
git clone https://github.com/kh-ibrahim4/mega-media-website.git
cd mega-media-website
```

Then open `index.html` in a browser. No server or dependencies are needed.

## Project structure

```
├── index.html, services.html, contact.html
├── login.html, register.html
├── style.css
├── script.js
├── images/
└── project/        # Earlier version of the site, kept for reference
```

## Notes

- Authentication is a front-end demo only. Accounts are saved in `localStorage` in the visitor's own browser and nothing is sent to a server, so it must not be used for real credentials.
- The images are large and could be compressed to improve loading time.

## Author

**Khalil I. Al-Absi** – [GitHub](https://github.com/kh-ibrahim4) · [LinkedIn](https://www.linkedin.com/in/khalil-alabsi/)
