# Roxem webbplats

Next.js 16-webbplats för Roxem. Se `README.md` och `docs/` för detaljer.

## Versionshantering och driftsättning

- **GitHub-repo:** https://github.com/hlindholmer-creator/roxem-website (branch `main`)
- **Vercel-projekt:** `hlindholmer-5940s-projects/roxem-website`, kopplat till repot via Git-integrationen
- Allt arbete i projektet versionshanteras i det repot. Inga andra repon eller Vercel-projekt.
- Arbetsflöde: committa direkt till `main` och pusha. **Varje push till `main` blir en
  produktionsdeploy** i Vercel, och alla versioner sparas i Vercels Deployments-lista.
- Kör `npm run check` (typecheck + lint + build) innan push. I sandlådor som blockerar
  lokala portar: `npx next build --webpack`.
- Checka aldrig in `.env`-filer eller hemligheter. Miljövariabler sätts i Vercel, se
  `docs/DEPLOYMENT.md` §2.
