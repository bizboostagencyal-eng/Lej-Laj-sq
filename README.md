# Lej & Laj - Meny Dixhitale për Pasticeri

Nje aplikacion web për menynë dixhitale të pasticersë **Lej & Laj** me panel administrativ për drejtimin e produkteve.

## Karakteristikat

✅ **Menuja Publike** - Shfaq të gjithë produktet me foto, përshkrime dhe çime
✅ **Panel Administrativ** - Shto, ndrysho dhe fshi produktet
✅ **Ngarkimi i Fotove** - Ruaj fotot direkt në server
✅ **Kategorizimi** - Organizoj produktet sipas kategorive
✅ **Kërkimi** - Kërkimi i produkteve në panel administrativ
✅ **Database SQLite** - Ruajtja e të dhënave lokale
✅ **Responsive Design** - Funksionon në desktop dhe mobile

## Instalimi

### Kërkesa
- Node.js (v14 ose më i ri)
- npm

### Hapat e instalimit

1. Klono repository-t:
```bash
git clone https://github.com/bizboostagencyal-eng/Lej-Laj-sq.git
cd Lej-Laj-sq
```

2. Instalo paketet e nevojshme:
```bash
npm install
```

3. Fillo serverin:
```bash
npm start
```

4. Hap në shfletuesin tënd:
   - **Meny Publike**: http://localhost:3000
   - **Panel Admin**: http://localhost:3000/admin

## Përdorimi

### Meny Publike
- Shfaq të gjithë produktet
- Filtro sipas kategorive (Torta, Paste, Bukë, të tjera)
- Shfaq foton, përshkrimin dhe çmimin e secilit produkt

### Panel Administrativ
- **Shto Produkt**: Shto një produkt të ri me emër, çmim, kategori, përshkrim dhe foto
- **Ndrysho Produkt**: Ndrysho informacionin e produktit ekzistues
- **Fshi Produkt**: Fshi një produkt
- **Kërkimi**: Kërko produktet sipas emrit ose përshkrimi

## Struktura e Projektit

```
Lej-Laj-sq/
├── public/
│   ├── index.html          # Faqja e menysë publike
│   ├── admin.html          # Faqja e panelit administrativ
│   ├── styles.css          # Stile për menynë publike
│   ├── admin-styles.css    # Stile për panelin administrativ
│   ├── menu.js             # JavaScript për menynë publike
│   └── admin.js            # JavaScript për panelin administrativ
├── uploads/                # Dosja e ngarkimit të fotove
├── server.js               # Serveri kryesor Express
├── package.json            # Paketet e projektit
├── database.db             # Database SQLite
└── README.md               # Ky fajl
```

## API Endpoints

### GET `/api/products` - Merr të gjithë produktet
```bash
curl http://localhost:3000/api/products
```

### GET `/api/products/:id` - Merr një produkt sipas ID-se
```bash
curl http://localhost:3000/api/products/1
```

### POST `/api/products` - Shto një produkt të ri
```bash
curl -X POST http://localhost:3000/api/products \
  -F "name=Torta Çokollate" \
  -F "price=1500" \
  -F "category=cake" \
  -F "description=Torta e ëmbël" \
  -F "image=@path/to/image.jpg"
```

### PUT `/api/products/:id` - Ndrysho një produkt
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -F "name=Torta Çokollate Premium" \
  -F "price=2000" \
  -F "category=cake" \
  -F "description=Torta e ëmbël premium" \
  -F "image=@path/to/image.jpg"
```

### DELETE `/api/products/:id` - Fshi një produkt
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Teknologjia e Përdorur

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Database**: SQLite3
- **Ngarkimi i Fotove**: Multer

## Liçensimi

ISC License - Shih LICENSE file për më shumë detaje

## Kontakti

**Lej & Laj Pasticeri**
- Email: info@lejlaj.com
- Website: www.lejlaj.com

---

Gjeneruar me ❤️ nga Bizboost Agency
