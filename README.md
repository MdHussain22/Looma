# Looma

Free personal monitoring scripts for Google Apps Script. Run npm test for offline simulations, npm start for the Node server (Node 22+). Use npm install before npm start. Configure DATABASE_URL with the read-only Neon role for production. Settings refresh on demand every five minutes. A failed refresh retains the last valid settings or falls back to 30 minutes. Regenerate and reinstall existing scripts to apply schedule changes. Render health check is /healthz. Do not store Google credentials here.

Each user creates one Apps Script project per agent. Review the generated code, run install and authorize it. Verify the execution and trigger. Run stopLooma to remove its trigger. Check the script timezone before using date settings. The Google account owns the project, results and email delivery. No automatic connection is made to Google by the website.

Checks run approximately every 15 or 30 minutes, subject to Google quotas. Inbox and follow-up matches are heuristic. Web changes compare static page text, including incidental changes. Check Apps Script executions for errors. Do not rely on these checks for critical deadlines.
