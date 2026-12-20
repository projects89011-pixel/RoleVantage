# RoleVantage
Frontend-only integrated prototype, 15 pages. Extract the ZIP, open the folder in VS Code and serve index.html using Live Server or `python -m http.server 8000` from the project folder. Open localhost:8000 in a browser. No npm installation or backend needed. Static hosting is supported.

All records are stored in IndexedDB; theme in localStorage. Export a JSON backup before clearing browser data. No secure authentication, independent reviewer identity, cloud sync or automated PDF parsing. Company criteria and question content are manually entered. Sample question bank is intentionally small. Readiness weights are proposed, not validated. ATS is simple keyword matching. Do not publish private backups.

Testing: JavaScript syntax and local file references checked; browser interaction, accessibility and client acceptance testing remain required. This is a functional starter implementation, not a production-certified release.

## Temporary student accounts
Open index.html through VS Code Live Server or GitHub Pages (HTTPS). Register with sample data and a unique demo password of at least eight characters. Logout to switch accounts. Each account has its own IndexedDB state; sessionStorage holds the tab login. Settings exports/restores only the current student's data (not credentials). Old single-user data remains untouched; export it using the old version and import into the desired account. Browser storage is not secure authentication or cloud storage. Do not use real student records. Simultaneous registration in multiple tabs is not supported. GitHub hosts code only.
