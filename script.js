// VARIABEL GLOBAL
let map;
let markers = {}; 

// DATABASE FASKES DEPOK DISINI BUAT UBAH DATABASE ATAU NAMBAH
// CARA NAMBAH DATA:
// 1. Buka Google Maps
// 2. Cari lokasi RS/Klinik
// 3. Klik kanan > koordinat akan muncul (contoh: -6.3729538, 106.8289475)
// 4. Copy koordinat tersebut ke lat dan lng
const fasilitasKesehatan = [
    // --- RUMAH SAKIT ---
    { nama: "RSUI (Universitas Indonesia)", lat: -6.3729538, lng: 106.8289475, desc: "Lingkungan Kampus UI, Pondok Cina", tipe: "Rumah Sakit" },
    { nama: "RS Bunda Margonda", lat: -6.3654022, lng: 106.834655, desc: "Jl. Margonda Raya No. 28", tipe: "Rumah Sakit" },
    { nama: "RS Hermina Depok", lat: -6.3994449, lng: 106.8253027, desc: "Jl. Siliwangi No. 50, Pancoran Mas", tipe: "Rumah Sakit" },
    { nama: "RS Sentra Medika Cisalak", lat: -6.3908062, lng: 106.8654632, desc: "Jl. Raya Bogor KM 33", tipe: "Rumah Sakit" },
    { nama: "RSUD KiSA (Sawangan)", lat: -6.4037005, lng: 106.7584868, desc: "Jl. Raya Muchtar No. 99, Sawangan", tipe: "Rumah Sakit" },
    { nama: "RS Mitra Keluarga Depok", lat: -6.3943073, lng: 106.8240042, desc: "Jl. Margonda Raya (Dekat Walikota)", tipe: "Rumah Sakit" },
    { nama: "RS Puri Cinere", lat: -6.321864, lng: 106.7827699, desc: "Jl. Maribaya No. 1, Cinere", tipe: "Rumah Sakit" },
    { nama: "RS Bhayangkara Brimob", lat: -6.3548214, lng: 106.8493159, desc: "Jl. Komjen Pol. M. Jasin, Kelapa Dua", tipe: "Rumah Sakit" },
    { nama: "RS Citra Arafiq", lat: -6.3729065, lng: 106.8438401, desc: "Jl. H. Nadih No. 53, Bakti Jaya", tipe: "Rumah Sakit" },
    { nama: "Alia Hospital Depok", lat: -6.405029749151802, lng: 106.81906767741835, desc: "Pancoran Mas, Depok", tipe: "Rumah Sakit" },
    { nama: "RS Graha Permata Ibu", lat: -6.370574425509087, lng: 106.81379393578166, desc: "Depok", tipe: "Rumah Sakit" },
    
    // --- KLINIK ---
    { nama: "Klinik Prodia Margonda", lat: -6.3787921, lng: 106.8311196, desc: "Jl. Margonda No. 283 (Laboratorium)", tipe: "Klinik" },
    { nama: "Klinik Kimia Farma Margonda", lat: -6.375489, lng: 106.832472, desc: "Jl. Margonda No. 326 (24 Jam)", tipe: "Klinik" },
    { nama: "Klinik Mata JEC @ Cinere", lat: -6.3289307, lng: 106.7848461, desc: "Jl. Cinere Raya No. 19", tipe: "Klinik" },
    { nama: "Klinik Satelit UI Makara", lat: -6.361219, lng: 106.8225653, desc: "Dalam Kampus UI (Dekat Asrama)", tipe: "Klinik" },
    { nama: "Klinik Bahar Medika", lat: -6.3994968, lng: 106.815809, desc: "Jl. Dewi Sartika No. 48", tipe: "Klinik" },
    { nama: "Klinik Ismail Merdeka", lat: -6.398619855990461, lng: 106.79149807259003, desc: "Sawangan, Depok", tipe: "Klinik" },
    { nama: "Klinik Citama Cabang Pitara", lat: -6.402953914913023, lng: 106.80596025303204, desc: "Pitara, Pancoran Mas, Depok", tipe: "Klinik" },
    
    // --- KLINIK GIGI ---
    { nama: "SBDental Depok", lat: -6.379798928387818, lng: 106.80965270783565, desc: "Klinik Gigi Spesialis", tipe: "Klinik Gigi" },
    { nama: "Klinik My Dentist", lat: -6.3880422406822825, lng: 106.81473243647484, desc: "Layanan Gigi Lengkap", tipe: "Klinik Gigi" },
    { nama: "With Smile Dental", lat: -6.373089157685577, lng: 106.83472984921897, desc: "Perawatan Gigi & Ortodonti", tipe: "Klinik Gigi" },
    { nama: "Klinik Gigi Depok - FDC Margonda", lat: -6.373600381400358, lng: 106.83235073580569, desc: "Jl. Margonda Raya", tipe: "Klinik Gigi" },
    { nama: "Dammesa Margonda", lat: -6.377714043115908, lng: 106.83141121079498, desc: "Klinik Gigi Modern", tipe: "Klinik Gigi" },
    { nama: "Axel Dental Depok Margonda", lat: -6.377487939181905, lng: 106.8314019245945, desc: "Jl. Margonda - Dental Care", tipe: "Klinik Gigi" },
    
    // --- KULINER: BUBUR AYAM ---
    { nama: "Bubur Ayam Sinar Garut", lat: -6.363904454594267, lng: 106.83344341853038, desc: "Bogasari H Agus Syifa Margonda", tipe: "Bubur Ayam" },
    { nama: "Bubur Ayam SP Pondok Cina", lat: -6.369520685392775, lng: 106.83383687474954, desc: "Pondok Cina, Depok", tipe: "Bubur Ayam" },
    { nama: "Bubur Ayam Pemalang", lat: -6.375588718486738, lng: 106.82963916514323, desc: "Margonda Raya", tipe: "Bubur Ayam" },
    { nama: "Bubur Ayam Berkah SP Group", lat: -6.3779809041106565, lng: 106.8347175131285, desc: "Sahroji, Depok", tipe: "Bubur Ayam" },
    { nama: "Bubur Ayam SP - PakDe Joko", lat: -6.377368272270248, lng: 106.83357268323587, desc: "Margonda Raya", tipe: "Bubur Ayam" },
    { nama: "Bubur Ayam Kabita", lat: -6.370334782999748, lng: 106.81310797393516, desc: "Depok", tipe: "Bubur Ayam" }
];

// --- ICONS (Biru & Hijau) ---
const blueIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const greenIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const orangeIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function initMap() {
    // Pusat Peta: Depok
    const depokCenter = [-6.3855, 106.8307];

    map = L.map('map', { zoomControl: false }).setView(depokCenter, 13);
    L.control.zoom({ position: 'topleft' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '� OpenStreetMap'
    }).addTo(map);
    // Tambahkan Legend
    const legend = L.control({ position: 'bottomleft' });
    legend.onAdd = function(map) {
        const div = L.DomUtil.create('div', 'legend');
        div.innerHTML = `
            <h4><i class="fa-solid fa-map-pin"></i> Keterangan</h4>
            <div class="legend-item">
                <i class="fa-solid fa-location-dot" style="color:#0ea5e9;"></i>
                <span>Rumah Sakit</span>
            </div>
            <div class="legend-item">
                <i class="fa-solid fa-location-dot" style="color:#10b981;"></i>
                <span>Klinik</span>
            </div>
            <div class="legend-item">
                <i class="fa-solid fa-location-dot" style="color:#f97316;"></i>
                <span>Klinik Gigi</span>
            </div>
            <div class="legend-item">
                <i class="fa-solid fa-location-dot" style="color:#ef4444;"></i>
                <span>Bubur Ayam</span>
            </div>
        `;
        return div;
    };
    legend.addTo(map);

    fasilitasKesehatan.forEach(faskes => {
        let selectedIcon, colorTheme;
        
        if (faskes.tipe === "Rumah Sakit") {
            selectedIcon = blueIcon;
            colorTheme = "#0ea5e9";
        } else if (faskes.tipe === "Klinik Gigi") {
            selectedIcon = orangeIcon;
            colorTheme = "#f97316";
        } else if (faskes.tipe === "Bubur Ayam") {
            selectedIcon = redIcon;
            colorTheme = "#ef4444";
        } else {
            selectedIcon = greenIcon;
            colorTheme = "#10b981";
        }

        const marker = L.marker([faskes.lat, faskes.lng], { icon: selectedIcon }).addTo(map);
        
        // --- LINK DIRECT RUTE ---
        
        const gmapsLink = `https://www.google.com/maps/dir/?api=1&destination=${faskes.lat},${faskes.lng}`;

        const popupContent = `
            <div style="text-align:center; min-width:200px; padding:5px;">
                <b style="color:${colorTheme}; font-size:10px; text-transform:uppercase;">${faskes.tipe}</b>
                <h3 style="color:#333; font-size:15px; margin:5px 0 5px; font-weight:700;">${faskes.nama}</h3>
                <p style="font-size:12px; margin:0 0 12px 0; color:#666;">${faskes.desc}</p>
                
                <a href="${gmapsLink}" 
                   target="_blank" 
                   style="display:block; width:100%; background:${colorTheme}; color:white; text-decoration:none; padding:10px; border-radius:6px; font-size:12px; font-weight:600; box-shadow:0 3px 5px rgba(0,0,0,0.1);">
                   <i class="fa-solid fa-location-arrow"></i> Rute Sekarang
                </a>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        markers[faskes.nama] = marker;
    });
}

function searchLocation() {
    const input = document.getElementById('search-input').value.toLowerCase();
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '';

    if (input.length === 0) {
        resultsContainer.style.display = 'none';
        return;
    }

    const filtered = fasilitasKesehatan.filter(faskes => 
        faskes.nama.toLowerCase().includes(input) || 
        faskes.tipe.toLowerCase().includes(input)
    );

    if (filtered.length > 0) {
        resultsContainer.style.display = 'block';
        filtered.forEach(faskes => {
            const li = document.createElement('li');
            let iconClass, colorStyle;
            
            if (faskes.tipe === "Rumah Sakit") {
                iconClass = "fa-hospital";
                colorStyle = "color:#0ea5e9";
            } else if (faskes.tipe === "Klinik Gigi") {
                iconClass = "fa-tooth";
                colorStyle = "color:#f97316";
            } else if (faskes.tipe === "Bubur Ayam") {
                iconClass = "fa-bowl-rice";
                colorStyle = "color:#ef4444";
            } else {
                iconClass = "fa-user-doctor";
                colorStyle = "color:#10b981";
            }

            li.innerHTML = `<i class="fa-solid ${iconClass}" style="margin-right:10px; ${colorStyle}"></i> ${faskes.nama}`;
            li.onclick = () => { goToLocation(faskes.nama, faskes.lat, faskes.lng); };
            resultsContainer.appendChild(li);
        });
    } else {
        resultsContainer.style.display = 'none';
    }
}

function goToLocation(name, lat, lng) {
    document.getElementById('search-results').style.display = 'none';
    document.getElementById('search-input').value = name;
    
    map.flyTo([lat, lng], 17, { animate: true, duration: 1.5 });
    setTimeout(() => { if (markers[name]) markers[name].openPopup(); }, 1600);
}

function showPage(pageId) {
    document.getElementById('home').classList.remove('active');
    document.getElementById('map-page').classList.remove('active');
    if (pageId === 'home') document.getElementById('home').classList.add('active');
    else if (pageId === 'map') {
        document.getElementById('map-page').classList.add('active');
        if (!map) initMap();
        else setTimeout(() => { map.invalidateSize(); }, 100);
    }
}