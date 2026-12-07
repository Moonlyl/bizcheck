# BizCheck — landing de analiză a ideilor de business

Site unde clientul lasă o cerere (nume, telefon, comentariu), cererea se salvează în **Supabase**, proprietarul primește imediat mesaj în **Telegram** și lucrează cu cererile într-un **admin-panel** închis cu parolă.

| Pagină | Ce face |
|---|---|
| `/` | Landing în română + formular de cerere (cu validare) |
| `/ru` | Aceeași pagină în rusă (comutator RO / RU în meniu) |
| `/admin/login` | Intrare în admin |
| `/admin` | Lista cererilor (cele noi sus), filtru după status |
| `/admin/<id>` | Cererea deschisă + schimbarea statusului |

Textele ambelor limbi sunt în `lib/i18n.ts`. Adresa (str. Alba Iulia 75) și telefonul sunt în `lib/contact.ts`: **pune acolo numărul tău real**.

Statusuri: **Nouă** (`new`), **În lucru** (`in_progress`), **Închisă** (`closed`).

## Securitate

- Toate cheile sunt în variabile de mediu (`.env.local` local, Settings → Environment Variables pe Vercel). În cod și pe GitHub nu există chei.
- Tabelul `leads` are RLS pornit fără politici: cu cheia publică nu se poate citi nimic. Serverul folosește `service_role` key, care nu ajunge niciodată în browser.
- Admin-ul: parolă din `ADMIN_PASSWORD`, sesiune într-un cookie `httpOnly` semnat cu `ADMIN_SESSION_SECRET`. Fiecare pagină și acțiune din admin verifică sesiunea pe server.

---

## Pași de configurare

### 1. Supabase
1. [supabase.com](https://supabase.com) → **New project**.
2. **SQL Editor** → New query → lipește conținutul din `supabase/schema.sql` → **Run**.
3. **Project Settings → API**: copiază `Project URL` → `SUPABASE_URL` și cheia `service_role` (secret) → `SUPABASE_SERVICE_ROLE_KEY`.

### 2. Bot Telegram
1. În Telegram scrie lui **@BotFather** → `/newbot` → primești token-ul → `TELEGRAM_BOT_TOKEN`.
2. Scrie-i botului tău orice mesaj (de ex. `/start`).
3. Deschide în browser `https://api.telegram.org/bot<TOKEN>/getUpdates` și găsește `"chat":{"id": ...}` → `TELEGRAM_CHAT_ID`.

### 3. Local
```bash
cp .env.example .env.local   # completează valorile
npm install
npm run dev                  # http://localhost:3000
```
Pentru `ADMIN_SESSION_SECRET` poți genera un șir aleator: `openssl rand -base64 32`.

### 4. GitHub + Vercel
1. Creează un repo pe GitHub și urcă proiectul (`git push`). Verifică că `.env.local` **nu** e în repo.
2. [vercel.com](https://vercel.com) → **Add New → Project** → importă repo-ul.
3. Înainte de Deploy: **Environment Variables** → adaugă toate cele 6 variabile din `.env.example`.
4. **Deploy**. După orice schimbare a variabilelor → Deployments → **Redeploy**.

### 5. Verificare (pentru temă)
- Site-ul se deschide pe link-ul public și arată bine pe telefon.
- Formular gol → apar erori.
- Trimiți o cerere de test → apare în Supabase (Table Editor → `leads`), în Telegram și în `/admin` (numele și ora coincid).
- În modul incognito `/admin` te trimite la login.
- Căutare pe GitHub după `service_role`, token-ul botului etc. → nu găsește nimic.
