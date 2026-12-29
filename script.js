/* ==========================================
   CONGO MOTORS V2
   CATALOGUE AUTOMOBILE + ANALYTICS
========================================== */


/* ==========================================
   1. CONFIGURATION
========================================== */

const WHATSAPP_NUMBER = "242067933469";


/* ==========================================
   1B. CONGO MOTORS ANALYTICS
========================================== */

const ANALYTICS_URL =
    "https://congo-motors-manager.yocaroinito.workers.dev/track";

let analyticsAllowed =
    localStorage.getItem("cm_analytics_consent") === "accepted";

let analyticsSession = sessionStorage.getItem("cm_session_id");

if (!analyticsSession) {
    analyticsSession = window.crypto?.randomUUID
        ? crypto.randomUUID()
        : "cm-" + Date.now() + "-" + Math.random().toString(36).slice(2);

    sessionStorage.setItem("cm_session_id", analyticsSession);
}


// Envoyer un événement au Worker
function trackEvent(eventType, vehicleName = null) {

    if (!analyticsAllowed) return;

    const allowedEvents = [
        "page_view",
        "vehicle_view",
        "whatsapp_click"
    ];

    if (!allowedEvents.includes(eventType)) return;

    fetch(ANALYTICS_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            event_type: eventType,
            page: window.location.pathname,
            vehicle_name: vehicleName,
            session_id: analyticsSession
        }),
        keepalive: true
    }).catch(error => {
        console.error("Erreur Analytics :", error);
    });
}


// Demander le consentement du visiteur
function showAnalyticsConsent() {

    const savedConsent = localStorage.getItem("cm_analytics_consent");

    if (savedConsent === "accepted") {
        analyticsAllowed = true;
        trackEvent("page_view");
        return;
    }

    if (savedConsent === "refused") {
        analyticsAllowed = false;
        return;
    }

    const banner = document.createElement("div");

    banner.id = "cm-analytics-consent";

    banner.style.cssText = `
        position:fixed;
        bottom:15px;
        left:15px;
        right:15px;
        z-index:99999;
        background:#171717;
        color:white;
        padding:20px;
        border:1px solid #b89548;
        border-radius:10px;
        font-family:Arial,sans-serif;
        box-shadow:0 5px 25px rgba(0,0,0,.3);
        max-width:600px;
        margin:0 auto;
    `;

    banner.innerHTML = `
        <strong>Votre confidentialité compte</strong>

        <p style="font-size:13px;line-height:1.6">
            Congo Motors souhaite mesurer anonymement
            les visites et les consultations de véhicules
            afin d'améliorer son catalogue.
            Aucun nom ni numéro de téléphone n'est collecté
            par ce suivi.
        </p>

        <button id="cm-accept"
            type="button"
            style="padding:10px 15px;margin-right:8px;
            background:#b89548;color:#111;border:0;
            border-radius:5px;cursor:pointer">
            Accepter
        </button>

        <button id="cm-refuse"
            type="button"
            style="padding:10px 15px;background:#333;
            color:white;border:0;border-radius:5px;
            cursor:pointer">
            Refuser
        </button>
    `;

    document.body.appendChild(banner);

    document.getElementById("cm-accept").onclick = () => {
        localStorage.setItem("cm_analytics_consent", "accepted");
        analyticsAllowed = true;
        banner.remove();
        trackEvent("page_view");
    };

    document.getElementById("cm-refuse").onclick = () => {
        localStorage.setItem("cm_analytics_consent", "refused");
        analyticsAllowed = false;
        banner.remove();
    };
}


// Compter les clics WhatsApp
document.addEventListener("click", event => {

    if (!(event.target instanceof Element)) return;

    const whatsappLink = event.target.closest(
        'a[href*="wa.me/"]'
    );

    if (!whatsappLink) return;

    const vehicleCard = whatsappLink.closest(".vehicle-card");

    let vehicleName = null;

    if (vehicleCard) {
        const title = vehicleCard.querySelector("h3");
        vehicleName = title ? title.textContent.trim() : null;
    }

    if (!vehicleName && selectedVehicle) {
        vehicleName =
            selectedVehicle.brand + " " + selectedVehicle.model;
    }

    trackEvent("whatsapp_click", vehicleName);
});


/* ==========================================
   2. LISTE DES MARQUES
========================================== */

const brands = [
    "Toyota", "Suzuki", "Kia", "Hyundai", "Lexus",
    "Nissan", "Mercedes-Benz", "BMW", "Land Rover",
    "Jetour", "Changan", "Mitsubishi", "Jeep", "GAC"
];


/* ==========================================
   3. LISTE DES VÉHICULES
========================================== */

const vehicles = [

    {
        id: 1,
        brand: "Jetour",
        model: "T1 4x4",
        year: 2025,
        price: 18000000,
        condition: "Occasion",
        mileage: 1662,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "2.0L",
        trim: "Full Options",
        seats: null,
        color: "Noir",
        suspension: "Neuve, impeccable",
        negotiable: false,
        location: "Pointe-Noire",
        image: "images/jetour-t1.jpeg",
        description: "Jetour T1 4x4 Full Options de 2025. Véhicule en excellent état avec seulement 1 662 km au compteur. Motorisation essence 2.0L, boîte automatique et transmission intégrale 4x4. Suspension impeccable, peinture noire et climatisation très performante.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par votre Jetour T1 4x4 2025 à 18 000 000 FCFA."
    },

    {
        id: 2,
        brand: "Jetour",
        model: "T2 4x4 Kit Defender",
        year: 2025,
        price: 19000000,
        condition: "Occasion",
        mileage: 7202,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "2.0L",
        trim: "Kit Defender",
        seats: null,
        color: "Noir",
        suspension: "Neuve, impeccable",
        negotiable: false,
        location: "Pointe-Noire",
        image: "images/jetour-t2.jpeg",
        description: "Jetour T2 4x4 Kit Defender de 2025. Un SUV au look robuste avec 7 202 km au compteur. Motorisation essence 2.0L, boîte automatique, transmission intégrale 4x4, suspension impeccable, peinture noire et climatisation très performante.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par votre Jetour T2 4x4 Kit Defender 2025 à 19 000 000 FCFA."
    },

    {
        id: 3,
        brand: "Jetour",
        model: "X70 Plus",
        year: 2025,
        price: 15000000,
        condition: "Occasion",
        mileage: 5000,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x2",
        engine: "1.5L",
        trim: "Full Options",
        seats: null,
        color: "Blanc",
        suspension: "Neuve, impeccable",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/jetour-x70.jpeg",
        description: "Jetour X70 Plus Full Options de 2025. Véhicule de 5 000 km, motorisation essence 1.5L, boîte automatique et transmission 4x2. Peinture blanche, suspension impeccable et climatisation très performante. Prix négociable.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par votre Jetour X70 Plus 2025 à 15 000 000 FCFA."
    },

    {
        id: 4,
        brand: "Toyota",
        model: "Land Cruiser 250 Prado",
        year: 2025,
        price: 55000000,
        condition: "Neuf",
        mileage: 0,
        fuel: "Diesel",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "2.8L Diesel",
        trim: "TX",
        seats: null,
        color: "Noir",
        suspension: "Neuve",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-prado-250.jpeg",
        description: "Toyota Land Cruiser 250 Prado TX de 2025. 0 km, moteur diesel 2.8L, boîte automatique et transmission 4x4. Peinture noire et suspension neuve.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Toyota Land Cruiser 250 Prado 2025 à 55 000 000 FCFA."
    },

    {
        id: 5,
        brand: "Mercedes-Benz",
        model: "GLC 350e",
        year: 2017,
        price: 22000000,
        condition: "Occasion",
        mileage: 43000,
        fuel: "Hybride essence-électrique",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "2.0L + moteur électrique",
        trim: "EQ Power",
        seats: null,
        color: "Blanc",
        suspension: "D'origine, neuve",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/mercedes-glc-350e.jpeg",
        description: "Mercedes-Benz GLC 350e EQ Power de 2017. 43 000 km, motorisation hybride essence-électrique, boîte automatique et transmission 4x4.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par la Mercedes GLC 350e 2017 à 22 000 000 FCFA."
    },

    {
        id: 6,
        brand: "Toyota",
        model: "Hilux Revo",
        year: 2023,
        price: 31000000,
        condition: "Neuf",
        mileage: 0,
        fuel: "Diesel",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "5L",
        trim: "Revo",
        seats: null,
        color: "Argenté",
        suspension: "Neuve",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-hilux-revo.jpeg",
        description: "Toyota Hilux Revo 2023. 0 km, boîte automatique, transmission 4x4, motorisation diesel et peinture argentée.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Toyota Hilux Revo 2023 à 31 000 000 FCFA."
    },

    {
        id: 7,
        brand: "Toyota",
        model: "Land Cruiser 300 GXR",
        year: 2022,
        price: 60000000,
        condition: "Occasion",
        mileage: 17983,
        fuel: "Diesel",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "Non précisée",
        trim: "GXR",
        seats: null,
        color: "Blanc",
        suspension: "Neuve d'origine, impeccable",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-land-cruiser-300.jpeg",
        description: "Toyota Land Cruiser 300 GXR de 2022. 17 983 km, motorisation diesel, boîte automatique et transmission intégrale 4x4.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Toyota Land Cruiser 300 GXR 2022 à 60 000 000 FCFA."
    },

    {
        id: 8,
        brand: "Hyundai",
        model: "Tucson",
        year: 2014,
        price: 5500000,
        condition: "Occasion",
        mileage: 81000,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "D'origine 16V",
        trim: "Limited",
        seats: 5,
        color: "Argenté",
        suspension: "Excellente",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/hyundai-tucson.jpeg",
        description: "Hyundai Tucson Limited de 2014. 81 000 km, moteur essence 16V, boîte automatique, transmission 4x4 et configuration 5 places.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Hyundai Tucson Limited 2014 à 5 500 000 FCFA."
    },

    {
        id: 9,
        brand: "Toyota",
        model: "RAV4 Série 2",
        year: 2006,
        price: 4900000,
        condition: "Occasion",
        mileage: null,
        fuel: "Essence",
        transmission: "Manuelle",
        drivetrain: "4x4",
        engine: "VVT-I",
        trim: "Bien équipée",
        seats: null,
        color: "Rouge",
        suspension: "Excellente",
        negotiable: false,
        location: "Pointe-Noire",
        image: "images/toyota-rav4.jpeg",
        description: "Toyota RAV4 Série 2 de 2006. Motorisation essence VVT-I, boîte manuelle et transmission 4x4. Vente urgente, prix non négociable.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Toyota RAV4 Série 2 de 2006 à 4 900 000 FCFA."
    },

    {
        id: 10,
        brand: "Lexus",
        model: "RX300 ZZ",
        year: null,
        price: 5500000,
        condition: "Occasion",
        mileage: null,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "Non précisée",
        trim: "Full Options",
        seats: null,
        color: "Noir",
        suspension: "Excellente",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/lexus-rx300.jpeg",
        description: "Lexus RX300 ZZ Full Options. Motorisation essence, boîte automatique, transmission 4x4 et peinture noire.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Lexus RX300 ZZ à 5 500 000 FCFA."
    },

    {
        id: 11,
        brand: "Jetour",
        model: "Dashing",
        year: 2024,
        price: 13500000,
        condition: "Occasion",
        mileage: 8722,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "Propulsion",
        engine: "1.5T",
        trim: "Full Options",
        seats: null,
        color: "Blanc",
        suspension: "Neuve",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/jetour-dashing.jpeg",
        description: "Jetour Dashing Full Options de 2024. 8 722 km, moteur essence 1.5T, boîte automatique et propulsion.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Jetour Dashing 2024 à 13 500 000 FCFA."
    },

    {
        id: 12,
        brand: "Toyota",
        model: "Land Cruiser 200 VX.R V8",
        year: null,
        price: 17500000,
        condition: "Occasion",
        mileage: null,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "V8",
        trim: "VX.R",
        seats: null,
        color: "Noir",
        suspension: "Neuve",
        negotiable: true,
        location: "Brazzaville",
        image: "images/toyota-land-cruiser-200.jpeg",
        description: "Toyota Land Cruiser 200 VX.R V8. Motorisation essence V8, boîte automatique, transmission 4x4 et peinture noire. Disponible à Brazzaville.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Toyota Land Cruiser 200 VX.R V8 à 17 500 000 FCFA."
    },

    {
        id: 13,
        brand: "Toyota",
        model: "Land Cruiser 300 VX.R+",
        year: 2026,
        price: 95000000,
        condition: "Neuf",
        mileage: 0,
        fuel: "Diesel",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "Non renseignée",
        trim: "VX.R+",
        seats: 7,
        color: "Argenté",
        suspension: "Excellente",
        airConditioning: "Très performante",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-lc300-vxr-plus.jpeg",
        description: "Toyota Land Cruiser 300 VX.R+ de 2026. 0 km, 7 places, boîte automatique, transmission intégrale 4x4 et motorisation diesel. Suspension excellente et peinture argentée.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Toyota Land Cruiser 300 VX.R+ 2026 à 95 000 000 FCFA."
    },

    {
        id: 14,
        brand: "Changan",
        model: "Uni-K",
        year: 2025,
        price: 25000000,
        condition: "Occasion",
        mileage: 49869,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "Non précisée",
        engine: "2.0T",
        trim: "Full Options",
        seats: 5,
        color: "Noir",
        suspension: "Excellente",
        airConditioning: "Très performante",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/changan-uni-k.jpeg",
        description: "Changan Uni-K Full Options de 2025. 49 869 km, moteur essence 2.0T, boîte automatique, suspension excellente et peinture noire.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Changan Uni-K 2025 à 25 000 000 FCFA."
    },

    {
        id: 15,
        brand: "Mitsubishi",
        model: "Montero Sport",
        year: 2018,
        price: 18500000,
        condition: "Occasion",
        mileage: 7049,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "V6",
        trim: "Full Options",
        seats: 7,
        color: "Noir",
        suspension: "Excellente",
        airConditioning: "Très performante",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/mitsubishi-montero-sport.jpeg",
        description: "Mitsubishi Montero Sport Full Options de 2018. 7 049 km, moteur essence V6, boîte automatique, transmission 4x4 et configuration 7 places.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Mitsubishi Montero Sport 2018 à 18 500 000 FCFA."
    },

    {
        id: 16,
        brand: "Kia",
        model: "Sorento TLX",
        year: 2014,
        price: 4500000,
        condition: "Occasion",
        mileage: 59000,
        fuel: "Diesel",
        transmission: "Automatique",
        drivetrain: "Propulsion",
        engine: "CRDI 16V",
        trim: "TLX",
        seats: 7,
        color: "Argenté",
        suspension: "Excellente",
        airConditioning: "Très performante",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/kia-sorento-tlx.jpeg",
        description: "Kia Sorento TLX de 2014. 59 000 km, moteur diesel CRDI 16V, boîte automatique, propulsion et configuration 7 places.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par le Kia Sorento TLX 2014 à 4 500 000 FCFA."
    },

    {
        id: 17,
        brand: "Jeep",
        model: "Renegade ZZ",
        year: 2019,
        price: 9500000,
        condition: "Occasion",
        mileage: 66999,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "Très robuste",
        trim: "Full Options",
        seats: 5,
        color: "Vert fluo",
        suspension: "Excellente",
        airConditioning: "Très performante",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/jeep-renegade.jpeg",
        description: "Jeep Renegade ZZ Full Options de 2019. 66 999 km, moteur essence, boîte automatique, transmission 4x4 et peinture vert fluo.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé par la Jeep Renegade 2019 à 9 500 000 FCFA."
    },

    {
        id: 19,
        brand: "Toyota",
        model: "FJ Cruiser",
        year: 2008,
        price: 0,
        priceLabel: "Prix Négociable",
        condition: "Occasion",
        mileage: 133457,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "V6 VVT-I",
        trim: "Full Options",
        seats: 5,
        color: "Noire",
        suspension: "Excellente",
        airConditioning: "Glaciale",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-fj-cruiser.jpeg",
        description: "Toyota FJ Cruiser 2008. Finition Full Options, 5 places, 133 457 km au compteur, boîte automatique, transmission 4x4, motorisation essence V6 VVT-I. Suspension excellente, peinture noire et climatisation glaciale.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé(e) par la Toyota FJ Cruiser 2008. Pourriez-vous me communiquer les informations sur le prix ?"
    },

    {
        id: 20,
        brand: "Toyota",
        model: "RAV4",
        year: 2015,
        price: 0,
        priceLabel: "Prix Négociable",
        condition: "Occasion",
        mileage: 41114,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "Dual VVT-I",
        trim: "Full Options",
        seats: 5,
        color: "Orange",
        suspension: "Excellente",
        airConditioning: "Glaciale",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-rav4-2015.jpeg",
        description: "Toyota RAV4 2015. Finition Full Options, 5 places, 41 114 km au compteur, boîte automatique, transmission 4x4, motorisation essence Dual VVT-I. Suspension excellente, peinture orange et climatisation glaciale.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé(e) par la Toyota RAV4 2015. Pourriez-vous me communiquer les informations sur le prix ?"
    },

    {
        id: 21,
        brand: "Toyota",
        model: "Hilux Travo E",
        year: 2026,
        price: 0,
        priceLabel: "Prix Négociable",
        condition: "Neuf",
        mileage: 0,
        fuel: "Diesel",
        transmission: "Automatique",
        drivetrain: "4x4",
        engine: "2.8L",
        trim: "E",
        seats: 5,
        color: "Blanche",
        suspension: "Excellente",
        airConditioning: "Glaciale",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-hilux-travo-2026.jpeg",
        description: "Toyota Hilux Travo E 2026. Finition E, 5 places, véhicule neuf avec 0 km, boîte automatique, transmission 4x4, motorisation diesel 2.8L. Suspension excellente, peinture blanche et climatisation glaciale.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé(e) par la Toyota Hilux Travo E 2026. Pourriez-vous me communiquer les informations sur le prix ?"
    },

    {
        id: 22,
        brand: "Toyota",
        model: "Land Cruiser Prado TX CFAO",
        year: 2022,
        price: 0,
        priceLabel: "Prix Négociable",
        condition: "Occasion",
        mileage: 43000,
        fuel: "Essence",
        transmission: "Manuelle",
        drivetrain: "4x4 intégral",
        engine: "5L",
        trim: "TX CFAO",
        seats: 7,
        color: "Grise",
        suspension: "Excellente",
        airConditioning: "Glaciale",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/toyota-prado-tx-cfao-2022.jpeg",
        description: "Toyota Land Cruiser Prado TX CFAO 2022. Finition TX, 7 places, 43 000 km au compteur, boîte manuelle, transmission 4x4 intégral, motorisation essence 5L. Suspension excellente, peinture grise et climatisation glaciale.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé(e) par le Toyota Prado TX CFAO 2022. Pourriez-vous me communiquer les informations sur le prix ?"
    },

    {
        id: 23,
        brand: "GAC",
        model: "GS3",
        year: 2026,
        price: 0,
        priceLabel: "Prix Négociable",
        condition: "Neuf",
        mileage: 0,
        fuel: "Essence",
        transmission: "Automatique",
        drivetrain: "Non précisée",
        engine: "1.5L turbo",
        trim: "Full Options",
        seats: 5,
        color: "Blanche",
        suspension: "Excellente",
        airConditioning: "Glaciale",
        negotiable: true,
        location: "Pointe-Noire",
        image: "images/gac-gs3-2026.jpeg",
        description: "GAC GS3 2026. Finition Full Options, 5 places, véhicule neuf avec 0 km, boîte automatique, transmission annoncée comme silencieuse, motorisation essence 1.5L turbo. Suspension excellente, peinture blanche et climatisation glaciale.",
        whatsappMessage: "Bonjour Congo Motors, je suis intéressé(e) par le GAC GS3 2026. Pourriez-vous me communiquer les informations sur le prix ?"
    }

];


/* ==========================================
   4. ÉLÉMENTS HTML
========================================== */

const brandsGrid = document.getElementById("brands-grid");
const vehiclesGrid = document.getElementById("vehicles-grid");
const searchInput = document.getElementById("vehicle-search");
const conditionFilter = document.getElementById("condition-filter");
const locationFilter = document.getElementById("location-filter");
const resetFilterButton = document.getElementById("reset-filter");
const catalogueTitle = document.getElementById("catalogue-title");
const vehicleCount = document.getElementById("vehicle-count");
const catalogueEmpty = document.getElementById("catalogue-empty");
const vehicleModal = document.getElementById("vehicle-modal");
const vehicleModalBody = document.getElementById("vehicle-modal-body");
const modalClose = document.getElementById("modal-close");


/* ==========================================
   5. VARIABLES
========================================== */

let selectedBrand = "";
let selectedVehicle = null;


/* ==========================================
   6. OUTILS
========================================== */

function formatPrice(price) {
    if (price === null || price === undefined || price <= 0) {
        return "Prix sur demande";
    }

    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
}


function formatVehiclePrice(vehicle) {
    return vehicle.priceLabel || formatPrice(vehicle.price);
}


function formatMileage(mileage) {
    if (mileage === null || mileage === undefined) {
        return "Non renseigné";
    }

    return new Intl.NumberFormat("fr-FR").format(mileage) + " km";
}


function formatYear(year) {
    return year === null || year === undefined
        ? "Non renseignée"
        : year;
}


function displayValue(value) {
    if (value === null || value === undefined || value === "") {
        return "Non renseigné";
    }

    return escapeHTML(value);
}


function escapeHTML(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function getWhatsAppLink(vehicle) {
    const message = vehicle.whatsappMessage || `
Bonjour Congo Motors,

Je suis intéressé par le véhicule suivant :

Marque : ${vehicle.brand}
Modèle : ${vehicle.model}
Année : ${formatYear(vehicle.year)}
Prix : ${formatVehiclePrice(vehicle)}

Pourriez-vous me donner plus d'informations ?

Merci.
    `.trim();

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}


/* ==========================================
   7. AFFICHAGE DES MARQUES
========================================== */

function renderBrands() {
    if (!brandsGrid) return;

    brandsGrid.innerHTML = brands.map(brand => {
        const brandVehicles = vehicles.filter(
            vehicle => vehicle.brand === brand
        );

        const isActive = selectedBrand === brand;

        return `
            <button
                class="brand-card ${isActive ? "active" : ""}"
                type="button"
                data-brand="${escapeHTML(brand)}"
            >
                <span>${escapeHTML(brand)}</span>

                <small>
                    ${brandVehicles.length}
                    ${brandVehicles.length === 1 ? "véhicule" : "véhicules"}
                </small>
            </button>
        `;
    }).join("");
}


/* ==========================================
   8. CARTE VÉHICULE
========================================== */

function createVehicleCard(vehicle) {
    return `
        <article class="vehicle-card">

            <div class="vehicle-image">
                <img
                    src="${escapeHTML(vehicle.image)}"
                    alt="${escapeHTML(vehicle.brand + " " + vehicle.model)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='images/default-car.jpeg';"
                >

                <span class="vehicle-condition">
                    ${escapeHTML(vehicle.condition)}
                </span>
            </div>

            <div class="vehicle-info">

                <span class="vehicle-brand">
                    ${escapeHTML(vehicle.brand)}
                </span>

                <h3>${escapeHTML(vehicle.model)}</h3>

                <span class="vehicle-year">
                    Année ${formatYear(vehicle.year)}
                </span>

                <div class="vehicle-specs">
                    <span>${escapeHTML(vehicle.fuel)}</span>
                    <span>${escapeHTML(vehicle.transmission)}</span>
                    <span>${formatMileage(vehicle.mileage)}</span>
                </div>

                <div class="vehicle-price">
                    ${escapeHTML(formatVehiclePrice(vehicle))}
                </div>

                <div class="vehicle-actions">

                    <button
                        class="details-button"
                        type="button"
                        data-details="${vehicle.id}"
                    >
                        Voir les détails
                    </button>

                    <a
                        class="contact-button"
                        href="${getWhatsAppLink(vehicle)}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        WhatsApp
                    </a>

                </div>

            </div>
        </article>
    `;
}


/* ==========================================
   9. FILTRAGE DU CATALOGUE
========================================== */

function getFilteredVehicles() {
    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const condition = conditionFilter
        ? conditionFilter.value
        : "";

    const location = locationFilter
        ? locationFilter.value
        : "";

    return vehicles.filter(vehicle => {

        const matchesBrand = selectedBrand
            ? vehicle.brand === selectedBrand
            : true;

        const searchableText = `
            ${vehicle.brand}
            ${vehicle.model}
            ${vehicle.year ?? ""}
            ${vehicle.fuel}
            ${vehicle.condition}
            ${vehicle.location}
            ${vehicle.engine}
            ${vehicle.color}
            ${vehicle.trim}
        `.toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        const matchesCondition = condition
            ? vehicle.condition === condition
            : true;

        const matchesLocation = location
            ? vehicle.location === location
            : true;

        return (
            matchesBrand &&
            matchesSearch &&
            matchesCondition &&
            matchesLocation
        );
    });
}


/* ==========================================
   10. AFFICHAGE DU CATALOGUE
========================================== */

function renderVehicles() {
    if (!vehiclesGrid) return;

    const filteredVehicles = getFilteredVehicles();

    vehiclesGrid.innerHTML = filteredVehicles
        .map(createVehicleCard)
        .join("");

    if (vehicleCount) {
        vehicleCount.textContent =
            `${filteredVehicles.length} ` +
            `${filteredVehicles.length === 1 ? "véhicule" : "véhicules"}`;
    }

    if (catalogueTitle) {
        catalogueTitle.textContent = selectedBrand
            ? `Nos ${selectedBrand}`
            : "Tous nos véhicules";
    }

    if (catalogueEmpty) {
        catalogueEmpty.style.display =
            filteredVehicles.length === 0 ? "block" : "none";
    }

    vehiclesGrid.style.display =
        filteredVehicles.length === 0 ? "none" : "grid";
}


/* ==========================================
   11. SÉLECTION D'UNE MARQUE
========================================== */

function selectBrand(brand) {
    selectedBrand = brand;

    renderBrands();
    renderVehicles();

    document.getElementById("catalogue")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* ==========================================
   12. RÉINITIALISATION DES FILTRES
========================================== */

function resetFilters() {
    selectedBrand = "";

    if (searchInput) searchInput.value = "";
    if (conditionFilter) conditionFilter.value = "";
    if (locationFilter) locationFilter.value = "";

    renderBrands();
    renderVehicles();
}


/* ==========================================
   13. FICHE DÉTAILLÉE
========================================== */

function openVehicleModal(vehicleId) {
    selectedVehicle = vehicles.find(
        vehicle => vehicle.id === Number(vehicleId)
    );

    if (!selectedVehicle || !vehicleModal || !vehicleModalBody) return;

    const vehicle = selectedVehicle;

    trackEvent(
        "vehicle_view",
        vehicle.brand + " " + vehicle.model
    );

    vehicleModalBody.innerHTML = `
        <img
            class="modal-image"
            src="${escapeHTML(vehicle.image)}"
            alt="${escapeHTML(vehicle.brand + " " + vehicle.model)}"
            onerror="this.onerror=null;this.src='images/default-car.jpeg';"
        >

        <div class="modal-info">

            <span class="vehicle-brand">
                ${escapeHTML(vehicle.brand)}
            </span>

            <h2>${escapeHTML(vehicle.model)}</h2>

            <p class="vehicle-year">
                Année ${formatYear(vehicle.year)}
            </p>

            <div class="vehicle-price">
                ${escapeHTML(formatVehiclePrice(vehicle))}
            </div>

            <div class="vehicle-specs">

                <span>État : ${displayValue(vehicle.condition)}</span>
                <span>Kilométrage : ${formatMileage(vehicle.mileage)}</span>
                <span>Carburant : ${displayValue(vehicle.fuel)}</span>
                <span>Transmission : ${displayValue(vehicle.transmission)}</span>
                <span>Motricité : ${displayValue(vehicle.drivetrain)}</span>
                <span>Moteur : ${displayValue(vehicle.engine)}</span>
                <span>Finition : ${displayValue(vehicle.trim)}</span>
                <span>Couleur : ${displayValue(vehicle.color)}</span>
                <span>Places : ${vehicle.seats ? escapeHTML(vehicle.seats + " places") : "Non renseigné"}</span>
                <span>Suspension : ${displayValue(vehicle.suspension)}</span>
                <span>Climatisation : ${displayValue(vehicle.airConditioning)}</span>
                <span>Localisation : ${displayValue(vehicle.location)}</span>
                <span>Prix négociable : ${vehicle.negotiable ? "Oui" : "Non"}</span>

            </div>

            <p class="modal-description">
                ${escapeHTML(vehicle.description)}
            </p>

            <a
                href="${getWhatsAppLink(vehicle)}"
                class="modal-contact"
                target="_blank"
                rel="noopener noreferrer"
            >
                Contacter Congo Motors
            </a>

        </div>
    `;

    vehicleModal.classList.add("open");
    document.body.style.overflow = "hidden";
}


/* ==========================================
   14. FERMETURE DE LA FICHE
========================================== */

function closeVehicleModal() {
    if (!vehicleModal) return;

    vehicleModal.classList.remove("open");
    document.body.style.overflow = "";
}


/* ==========================================
   15. ÉVÉNEMENTS DU CATALOGUE
========================================== */

// Clic sur les marques
brandsGrid?.addEventListener("click", event => {
    const brandButton = event.target.closest("[data-brand]");
    if (!brandButton) return;

    selectBrand(brandButton.dataset.brand);
});


// Recherche
searchInput?.addEventListener("input", renderVehicles);


// Filtre état
conditionFilter?.addEventListener("change", renderVehicles);


// Filtre ville
locationFilter?.addEventListener("change", renderVehicles);


// Réinitialisation
resetFilterButton?.addEventListener("click", resetFilters);


// Bouton détails
vehiclesGrid?.addEventListener("click", event => {
    const detailsButton = event.target.closest("[data-details]");
    if (!detailsButton) return;

    openVehicleModal(detailsButton.dataset.details);
});


// Fermeture de la modale
modalClose?.addEventListener("click", closeVehicleModal);


// Clic sur le fond
vehicleModal?.addEventListener("click", event => {
    if (event.target === vehicleModal) {
        closeVehicleModal();
    }
});


// Touche Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeVehicleModal();
    }
});


/* ==========================================
   16. MENU MOBILE
========================================== */

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("navigation");

function setMenu(isOpen) {
    mainNav?.classList.toggle("active", isOpen);

    menuToggle?.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle?.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
}


// Ouverture et fermeture du menu
menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav?.classList.contains("active");
    setMenu(!isOpen);
});


// Fermeture après sélection d'une rubrique
mainNav?.addEventListener("click", event => {
    if (event.target.closest("a")) {
        setMenu(false);
    }
});


// Fermeture avec Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        setMenu(false);
    }
});


/* ==========================================
   17. INITIALISATION
========================================== */

function initializeCatalogue() {
    console.log("Congo Motors : catalogue initialisé.");

    renderBrands();
    renderVehicles();

    setMenu(false);

    // Afficher la demande de consentement après le chargement
    showAnalyticsConsent();
}

initializeCatalogue();
