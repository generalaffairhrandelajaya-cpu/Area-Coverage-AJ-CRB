# Peta Outlet Andela per Area

Peta statis (Leaflet) berisi outlet teregister (hijau) dan prospek. Data internal: **jangan publik**.

## File
- `index.html` : tampilan peta
- `data.js` : data outlet dan prospek (berisi nama pelanggan dan omzet)
- `middleware.js` : login Basic Auth (user dan password dari environment variable)

## Deploy
1. Buat repo GitHub **Private**, lalu push folder ini.
2. Vercel > Add New Project > pilih repo. Framework: Other. Build command dan output directory dikosongkan.
3. Settings > Environment Variables: isi `MAP_USER` dan `MAP_PASS`, lalu Redeploy.

## Update data
Ganti isi `data.js`, commit, push. Vercel deploy otomatis.
