"use strict";

/* =========================================================
   QR STUDIO - COMPLETE SCRIPT
========================================================= */

let currentType = "url";
let qrInstance = null;
let logoData = null;

const HISTORY_KEY = "qrStudioHistory";
const THEME_KEY = "qrStudioTheme";
const LANGUAGE_KEY = "qrStudioLanguage";


/* =========================================================
   DOM
========================================================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const qrForm = $("#qrForm");
const qrCode = $("#qrCode");
const qrPlaceholder = $("#qrPlaceholder");
const qrStatus = $("#qrStatus");

const formTitle = $("#formTitle");
const formDescription = $("#formDescription");


/* =========================================================
   QR TYPES
========================================================= */

const qrTypes = {

    url: {
        en: {
            title: "Website QR Code",
            description: "Enter a website URL to generate your QR code."
        },
        bn: {
            title: "ওয়েবসাইট QR কোড",
            description: "ওয়েবসাইটের URL দিয়ে QR কোড তৈরি করুন।"
        }
    },

    text: {
        en: {
            title: "Text QR Code",
            description: "Convert any text into a QR code."
        },
        bn: {
            title: "টেক্সট QR কোড",
            description: "যেকোনো টেক্সটকে QR কোডে রূপান্তর করুন।"
        }
    },

    phone: {
        en: {
            title: "Phone QR Code",
            description: "Create a QR code that opens a phone number."
        },
        bn: {
            title: "ফোন QR কোড",
            description: "ফোন নম্বরের জন্য QR কোড তৈরি করুন।"
        }
    },

    email: {
        en: {
            title: "Email QR Code",
            description: "Create a QR code for sending an email."
        },
        bn: {
            title: "ইমেইল QR কোড",
            description: "ইমেইল পাঠানোর জন্য QR কোড তৈরি করুন।"
        }
    },

    wifi: {
        en: {
            title: "Wi-Fi QR Code",
            description: "Let people connect to your Wi-Fi by scanning."
        },
        bn: {
            title: "Wi-Fi QR কোড",
            description: "QR কোড স্ক্যান করে Wi-Fi-তে সংযুক্ত করুন।"
        }
    },

    contact: {
        en: {
            title: "Contact QR Code",
            description: "Create a digital contact card using vCard."
        },
        bn: {
            title: "কন্টাক্ট QR কোড",
            description: "vCard ব্যবহার করে ডিজিটাল কন্টাক্ট কার্ড তৈরি করুন।"
        }
    },

    location: {
        en: {
            title: "Location QR Code",
            description: "Share a location using latitude and longitude."
        },
        bn: {
            title: "লোকেশন QR কোড",
            description: "Latitude ও Longitude ব্যবহার করে লোকেশন শেয়ার করুন।"
        }
    },

    sms: {
        en: {
            title: "SMS QR Code",
            description: "Create a QR code containing a phone number and message."
        },
        bn: {
            title: "SMS QR কোড",
            description: "ফোন নম্বর ও মেসেজসহ QR কোড তৈরি করুন।"
        }
    },

    event: {
        en: {
            title: "Event QR Code",
            description: "Share event information with a scannable QR code."
        },
        bn: {
            title: "ইভেন্ট QR কোড",
            description: "QR কোডের মাধ্যমে ইভেন্টের তথ্য শেয়ার করুন।"
        }
    },

    whatsapp: {
        en: {
            title: "WhatsApp QR Code",
            description: "Create a QR code that opens a WhatsApp conversation."
        },
        bn: {
            title: "WhatsApp QR কোড",
            description: "WhatsApp কথোপকথন শুরু করার QR কোড তৈরি করুন।"
        }
    },

    payment: {
        en: {
            title: "Payment QR Code",
            description: "Create a custom payment QR code."
        },
        bn: {
            title: "পেমেন্ট QR কোড",
            description: "কাস্টম পেমেন্ট QR কোড তৈরি করুন।"
        }
    }

};


/* =========================================================
   TRANSLATIONS
========================================================= */

const translations = {

    en: {

        appName: "QR Studio",
        subtitle: "Create beautiful QR codes instantly",

        url: "Website",
        text: "Text",
        phone: "Phone",
        email: "Email",
        wifi: "Wi-Fi",
        contact: "Contact",
        location: "Location",
        sms: "SMS",
        event: "Event",
        whatsapp: "WhatsApp",
        payment: "Payment",

        generate: "Generate QR Code",
        reset: "Reset",
        history: "History",
        settings: "Settings",
        download: "Download",

        foreground: "Foreground",
        background: "Background",
        size: "Size",
        margin: "Margin",
        pattern: "Pattern",
        errorCorrection: "Error Correction",
        logo: "Logo",

        generated: "Generated",
        waiting: "Waiting",

        noHistory: "No QR codes yet",
        historyDescription:
            "Your generated QR codes will appear here.",

        generateAgain: "Generate Again",
        clearHistory: "Clear History"

    },

    bn: {

        appName: "QR স্টুডিও",
        subtitle: "সহজেই সুন্দর QR কোড তৈরি করুন",

        url: "ওয়েবসাইট",
        text: "টেক্সট",
        phone: "ফোন",
        email: "ইমেইল",
        wifi: "Wi-Fi",
        contact: "কন্টাক্ট",
        location: "লোকেশন",
        sms: "SMS",
        event: "ইভেন্ট",
        whatsapp: "WhatsApp",
        payment: "পেমেন্ট",

        generate: "QR কোড তৈরি করুন",
        reset: "রিসেট",
        history: "ইতিহাস",
        settings: "সেটিংস",
        download: "ডাউনলোড",

        foreground: "সামনের রং",
        background: "ব্যাকগ্রাউন্ড",
        size: "আকার",
        margin: "মার্জিন",
        pattern: "প্যাটার্ন",
        errorCorrection: "ত্রুটি সংশোধন",
        logo: "লোগো",

        generated: "তৈরি হয়েছে",
        waiting: "অপেক্ষমাণ",

        noHistory: "এখনো কোনো QR কোড নেই",
        historyDescription:
            "আপনার তৈরি করা QR কোডগুলো এখানে দেখা যাবে।",

        generateAgain: "আবার তৈরি করুন",
        clearHistory: "ইতিহাস মুছুন"

    }

};


/* =========================================================
   LANGUAGE
========================================================= */

let currentLanguage =
    localStorage.getItem(LANGUAGE_KEY) || "en";


function applyLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    currentLanguage = language;

    localStorage.setItem(
        LANGUAGE_KEY,
        language
    );

    const t = translations[language];


    /* data-i18n */

    $$("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (t[key]) {
            element.textContent = t[key];
        }

    });


    /* placeholders */

    $$("[data-i18n-placeholder]").forEach(element => {

        const key =
            element.dataset.i18nPlaceholder;

        if (t[key]) {
            element.placeholder = t[key];
        }

    });


    /* language button */

    const languageBtn =
        $("#languageBtn");

    if (languageBtn) {

        const span =
            languageBtn.querySelector("span");

        if (span) {

            span.textContent =
                language === "en"
                    ? "EN"
                    : "বাংলা";

        }

    }


    updateFormLanguage();

}


/* =========================================================
   LANGUAGE BUTTON
========================================================= */

function initializeLanguage() {

    const button =
        $("#languageBtn");

    if (!button) return;


    applyLanguage(currentLanguage);


    button.addEventListener("click", () => {

        const nextLanguage =
            currentLanguage === "en"
                ? "bn"
                : "en";

        applyLanguage(nextLanguage);

    });

}


/* =========================================================
   FORM LANGUAGE
========================================================= */

function updateFormLanguage() {

    const info =
        qrTypes[currentType];

    if (!info) return;

    const languageData =
        info[currentLanguage];

    if (!languageData) return;

    if (formTitle) {
        formTitle.textContent =
            languageData.title;
    }

    if (formDescription) {
        formDescription.textContent =
            languageData.description;
    }

}


/* =========================================================
   QR TYPE BUTTONS
========================================================= */

function initializeQRTypes() {

    $$(".qr-type").forEach(button => {

        button.addEventListener("click", () => {

            const type =
                button.dataset.type;

            if (!type) return;

            currentType = type;


            $$(".qr-type").forEach(item => {

                item.classList.remove("active");

            });


            button.classList.add("active");


            switchForm(type);

            updateQRCode();

        });

    });

}


function switchForm(type) {

    $$(".form-content").forEach(form => {

        form.classList.remove("active");

    });


    const target =
        document.querySelector(
            `.form-content[data-form="${type}"]`
        );


    if (target) {
        target.classList.add("active");
    }


    updateFormLanguage();

}


/* =========================================================
   QR DATA
========================================================= */

function getQRData() {

    switch (currentType) {

        case "url":
            return getURLData();

        case "text":
            return getTextData();

        case "phone":
            return getPhoneData();

        case "email":
            return getEmailData();

        case "wifi":
            return getWiFiData();

        case "contact":
            return getContactData();

        case "location":
            return getLocationData();

        case "sms":
            return getSMSData();

        case "event":
            return getEventData();

        case "whatsapp":
            return getWhatsAppData();

        case "payment":
            return getPaymentData();

        default:
            return "";

    }

}


/* =========================================================
   URL
========================================================= */

function getURLData() {

    const input =
        $("#urlInput");

    if (!input) return "";

    let value =
        input.value.trim();

    if (!value) return "";

    if (
        !/^https?:\/\//i.test(value)
    ) {

        value =
            "https://" + value;

    }

    return value;

}


/* =========================================================
   TEXT
========================================================= */

function getTextData() {

    return (
        $("#textInput")?.value.trim() || ""
    );

}


/* =========================================================
   PHONE
========================================================= */

function getPhoneData() {

    const phone =
        $("#phoneInput")?.value.trim() || "";

    if (!phone) return "";

    return `tel:${phone}`;

}


/* =========================================================
   EMAIL
========================================================= */

function getEmailData() {

    const email =
        $("#emailInput")?.value.trim() || "";

    const subject =
        $("#emailSubject")?.value.trim() || "";

    const message =
        $("#emailMessage")?.value.trim() || "";


    if (!email) return "";


    const params =
        new URLSearchParams();


    if (subject) {
        params.set(
            "subject",
            subject
        );
    }


    if (message) {
        params.set(
            "body",
            message
        );
    }


    const query =
        params.toString();


    return query
        ? `mailto:${email}?${query}`
        : `mailto:${email}`;

}


/* =========================================================
   WIFI
========================================================= */

function escapeWiFi(value) {

    return String(value)
        .replace(/\\/g, "\\\\")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,")
        .replace(/:/g, "\\:");

}


function getWiFiData() {

    const ssid =
        $("#wifiName")?.value.trim() || "";

    const password =
        $("#wifiPassword")?.value || "";

    const security =
        $("#wifiSecurity")?.value || "WPA";

    const hidden =
        $("#wifiHidden")?.checked || false;


    if (!ssid) return "";


    return (
        `WIFI:T:${security};` +
        `S:${escapeWiFi(ssid)};` +
        `P:${escapeWiFi(password)};` +
        `H:${hidden ? "true" : "false"};;`
    );

}


/* =========================================================
   CONTACT
========================================================= */

function escapeVCard(value) {

    return String(value)
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");

}


function getContactData() {

    const firstName =
        $("#contactFirstName")?.value.trim() || "";

    const lastName =
        $("#contactLastName")?.value.trim() || "";

    const phone =
        $("#contactPhone")?.value.trim() || "";

    const email =
        $("#contactEmail")?.value.trim() || "";

    const organization =
        $("#contactOrganization")?.value.trim() || "";

    const website =
        $("#contactWebsite")?.value.trim() || "";

    const address =
        $("#contactAddress")?.value.trim() || "";


    if (
        !firstName &&
        !lastName &&
        !phone &&
        !email
    ) {
        return "";
    }


    const fullName =
        `${firstName} ${lastName}`.trim();


    const lines = [

        "BEGIN:VCARD",
        "VERSION:3.0",

        `N:${escapeVCard(lastName)};${escapeVCard(firstName)};;;`,

        `FN:${escapeVCard(fullName)}`

    ];


    if (phone) {
        lines.push(
            `TEL:${escapeVCard(phone)}`
        );
    }


    if (email) {
        lines.push(
            `EMAIL:${escapeVCard(email)}`
        );
    }


    if (organization) {
        lines.push(
            `ORG:${escapeVCard(organization)}`
        );
    }


    if (website) {
        lines.push(
            `URL:${escapeVCard(website)}`
        );
    }


    if (address) {
        lines.push(
            `ADR:;;${escapeVCard(address)};;;;`
        );
    }


    lines.push("END:VCARD");


    return lines.join("\n");

}


/* =========================================================
   LOCATION
========================================================= */

function getLocationData() {

    const latitude =
        $("#latitude")?.value.trim() || "";

    const longitude =
        $("#longitude")?.value.trim() || "";


    if (!latitude || !longitude) {
        return "";
    }


    return `geo:${latitude},${longitude}`;

}


/* =========================================================
   SMS
========================================================= */

function getSMSData() {

    const phone =
        $("#smsPhone")?.value.trim() || "";

    const message =
        $("#smsMessage")?.value.trim() || "";


    if (!phone) return "";


    return `SMSTO:${phone}:${message}`;

}


/* =========================================================
   EVENT
========================================================= */

function formatICSDate(value) {

    if (!value) return "";

    const date =
        new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "";
    }


    const year =
        date.getFullYear();

    const month =
        String(date.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(date.getDate())
            .padStart(2, "0");

    const hours =
        String(date.getHours())
            .padStart(2, "0");

    const minutes =
        String(date.getMinutes())
            .padStart(2, "0");


    return (
        `${year}${month}${day}` +
        `T${hours}${minutes}00`
    );

}


function escapeICS(value) {

    return String(value)
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");

}


function getEventData() {

    const name =
        $("#eventName")?.value.trim() || "";

    const location =
        $("#eventLocation")?.value.trim() || "";

    const start =
        formatICSDate(
            $("#eventStart")?.value
        );

    const end =
        formatICSDate(
            $("#eventEnd")?.value
        );

    const description =
        $("#eventDescription")?.value.trim() || "";


    if (!name) return "";


    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        `SUMMARY:${escapeICS(name)}`
    ];


    if (location) {
        lines.push(
            `LOCATION:${escapeICS(location)}`
        );
    }


    if (start) {
        lines.push(
            `DTSTART:${start}`
        );
    }


    if (end) {
        lines.push(
            `DTEND:${end}`
        );
    }


    if (description) {
        lines.push(
            `DESCRIPTION:${escapeICS(description)}`
        );
    }


    lines.push(
        "END:VEVENT",
        "END:VCALENDAR"
    );


    return lines.join("\r\n");

}


/* =========================================================
   WHATSAPP
========================================================= */

function getWhatsAppData() {

    let phone =
        $("#whatsappPhone")?.value.trim() || "";

    const message =
        $("#whatsappMessage")?.value.trim() || "";


    if (!phone) return "";


    phone =
        phone.replace(/\D/g, "");


    let url =
        `https://wa.me/${phone}`;


    if (message) {

        url +=
            `?text=${encodeURIComponent(message)}`;

    }


    return url;

}


/* =========================================================
   PAYMENT
========================================================= */

function getPaymentData() {

    const provider =
        $("#paymentProvider")?.value || "custom";

    const number =
        $("#paymentNumber")?.value.trim() || "";

    const amount =
        $("#paymentAmount")?.value.trim() || "";

    const note =
        $("#paymentNote")?.value.trim() || "";


    if (!number) return "";


    return [
        "PAYMENT:",
        `PROVIDER=${encodeURIComponent(provider)}`,
        `NUMBER=${encodeURIComponent(number)}`,
        `AMOUNT=${encodeURIComponent(amount)}`,
        `NOTE=${encodeURIComponent(note)}`
    ].join(";");

}


/* =========================================================
   QR GENERATION
========================================================= */

function getQROptions(data) {

    const size =
        Number($("#qrSize")?.value || 300);

    const margin =
        Number($("#qrMargin")?.value || 4);

    const foreground =
        $("#qrForeground")?.value ||
        "#111827";

    const background =
        $("#qrBackground")?.value ||
        "#ffffff";

    const correction =
        $("#errorCorrection")?.value ||
        "M";

    const pattern =
        $("#qrPattern")?.value ||
        "square";


    let dotsType =
        "square";


    if (pattern === "dots") {
        dotsType = "dots";
    }

    else if (pattern === "rounded") {
        dotsType = "rounded";
    }


    const options = {

        width: size,
        height: size,

        type: "canvas",

        data: data,

        margin: margin,

        qrOptions: {
            errorCorrectionLevel:
                correction
        },

        dotsOptions: {
            type: dotsType,
            color: foreground
        },

        backgroundOptions: {
            color: background
        },

        cornersSquareOptions: {
            type: "extra-rounded",
            color: foreground
        },

        cornersDotOptions: {
            type: "dot",
            color: foreground
        },

        imageOptions: {
            crossOrigin: "anonymous",
            margin: 8,
            imageSize: 0.22,
            hideBackgroundDots: true
        }

    };


    if (
        logoData &&
        $("#logoEnabled")?.checked
    ) {
        options.image = logoData;
    }


    return options;

}


function updateQRCode(saveToHistory = false) {

    if (
        typeof QRCodeStyling ===
        "undefined"
    ) {

        console.error(
            "QRCodeStyling library not found."
        );

        showToast(
            "QR library is not loaded."
        );

        return;
    }


    const data =
        getQRData();


    if (!data) {

        if (qrPlaceholder) {
            qrPlaceholder.style.display =
                "block";
        }

        if (qrCode) {
            qrCode.innerHTML = "";
        }

        if (qrStatus) {

            qrStatus.textContent =
                translations[
                    currentLanguage
                ].waiting;

        }

        qrInstance = null;

        return;
    }


    if (qrCode) {
        qrCode.innerHTML = "";
    }


    qrInstance =
        new QRCodeStyling(
            getQROptions(data)
        );


    qrInstance.append(qrCode);


    if (qrPlaceholder) {
        qrPlaceholder.style.display =
            "none";
    }


    if (qrStatus) {

        qrStatus.textContent =
            translations[
                currentLanguage
            ].generated;

    }


    if (saveToHistory) {

        saveHistory(
            currentType,
            data
        );

    }

}


/* =========================================================
   LIVE INPUT
========================================================= */

function initializeLiveInputs() {

    const selectors = [

        "#urlInput",
        "#textInput",

        "#phoneInput",

        "#emailInput",
        "#emailSubject",
        "#emailMessage",

        "#wifiName",
        "#wifiPassword",
        "#wifiSecurity",
        "#wifiHidden",

        "#contactFirstName",
        "#contactLastName",
        "#contactPhone",
        "#contactEmail",
        "#contactOrganization",
        "#contactWebsite",
        "#contactAddress",

        "#latitude",
        "#longitude",

        "#smsPhone",
        "#smsMessage",

        "#eventName",
        "#eventLocation",
        "#eventStart",
        "#eventEnd",
        "#eventDescription",

        "#whatsappPhone",
        "#whatsappMessage",

        "#paymentProvider",
        "#paymentNumber",
        "#paymentAmount",
        "#paymentNote"

    ];


    selectors.forEach(selector => {

        const element =
            $(selector);

        if (!element) return;


        element.addEventListener(
            "input",
            debounce(
                () => updateQRCode(false),
                250
            )
        );


        element.addEventListener(
            "change",
            () => updateQRCode(false)
        );

    });

}


/* =========================================================
   CUSTOMIZATION
========================================================= */

function initializeCustomization() {

    const selectors = [

        "#qrForeground",
        "#qrBackground",
        "#qrForegroundText",
        "#qrBackgroundText",

        "#qrSize",
        "#qrMargin",

        "#qrPattern",
        "#errorCorrection",

        "#logoEnabled"

    ];


    selectors.forEach(selector => {

        const element =
            $(selector);

        if (!element) return;


        element.addEventListener(
            "input",
            debounce(() => {

                updateCustomizationLabels();
                updateQRCode(false);

            }, 100)
        );


        element.addEventListener(
            "change",
            () => {

                updateCustomizationLabels();
                updateQRCode(false);

            }
        );

    });


    syncColors();

    updateCustomizationLabels();

}


function syncColors() {

    const pairs = [

        [
            "#qrForeground",
            "#qrForegroundText"
        ],

        [
            "#qrBackground",
            "#qrBackgroundText"
        ]

    ];


    pairs.forEach(([colorSelector, textSelector]) => {

        const color =
            $(colorSelector);

        const text =
            $(textSelector);


        if (!color || !text) return;


        color.addEventListener(
            "input",
            () => {

                text.value =
                    color.value.toUpperCase();

                updateQRCode(false);

            }
        );


        text.addEventListener(
            "input",
            () => {

                const value =
                    text.value.trim();


                if (
                    /^#[0-9A-F]{6}$/i.test(value)
                ) {

                    color.value =
                        value;

                    updateQRCode(false);

                }

            }
        );

    });

}


function updateCustomizationLabels() {

    const size =
        $("#qrSize");

    const sizeValue =
        $("#qrSizeValue");

    const margin =
        $("#qrMargin");

    const marginValue =
        $("#qrMarginValue");


    if (size && sizeValue) {

        sizeValue.textContent =
            `${size.value}px`;

    }


    if (margin && marginValue) {

        marginValue.textContent =
            margin.value;

    }

}


/* =========================================================
   LOGO
========================================================= */

function initializeLogo() {

    const input =
        $("#logoInput");

    const button =
        $("#uploadLogoBtn");

    if (!input) return;


    button?.addEventListener(
        "click",
        () => input.click()
    );


    input.addEventListener(
        "change",
        () => {

            const file =
                input.files?.[0];

            if (!file) return;


            if (
                !file.type.startsWith("image/")
            ) {

                showToast(
                    "Please select an image."
                );

                return;
            }


            const reader =
                new FileReader();


            reader.onload = () => {

                logoData =
                    reader.result;


                if ($("#logoEnabled")) {
                    $("#logoEnabled").checked =
                        true;
                }


                updateQRCode(false);


                showToast(
                    currentLanguage === "bn"
                        ? "লোগো যোগ করা হয়েছে।"
                        : "Logo added."
                );

            };


            reader.readAsDataURL(file);

        }
    );

}


/* =========================================================
   GEOLOCATION
========================================================= */

function initializeLocation() {

    const button =
        $("#useLocationBtn");

    if (!button) return;


    button.addEventListener(
        "click",
        () => {

            if (!navigator.geolocation) {

                showToast(
                    "Geolocation is not supported."
                );

                return;
            }


            button.disabled = true;


            navigator.geolocation.getCurrentPosition(

                position => {

                    const lat =
                        $("#latitude");

                    const lng =
                        $("#longitude");


                    if (lat) {

                        lat.value =
                            position.coords.latitude
                                .toFixed(6);

                    }


                    if (lng) {

                        lng.value =
                            position.coords.longitude
                                .toFixed(6);

                    }


                    button.disabled = false;

                    updateQRCode(false);


                    showToast(
                        currentLanguage === "bn"
                            ? "লোকেশন পাওয়া গেছে।"
                            : "Location detected."
                    );

                },


                () => {

                    button.disabled = false;


                    showToast(
                        currentLanguage === "bn"
                            ? "লোকেশন পাওয়া যায়নি।"
                            : "Unable to get location."
                    );

                },

                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }

            );

        }
    );

}


/* =========================================================
   PASSWORD
========================================================= */

function initializePasswordToggle() {

    const input =
        $("#wifiPassword");

    const button =
        $("#toggleWifiPassword");


    if (!input || !button) return;


    button.addEventListener(
        "click",
        () => {

            input.type =
                input.type === "password"
                    ? "text"
                    : "password";

        }
    );

}


/* =========================================================
   FORM SUBMIT
========================================================= */

function initializeForm() {

    if (!qrForm) return;


    qrForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            updateQRCode(true);

        }
    );

}


/* =========================================================
   RESET
========================================================= */

function initializeReset() {

    $("#resetBtn")?.addEventListener(
        "click",
        () => {

            qrForm?.reset();

            logoData = null;

            currentType = "url";


            $$(".qr-type").forEach(
                button =>
                    button.classList.remove(
                        "active"
                    )
            );


            document
                .querySelector(
                    '.qr-type[data-type="url"]'
                )
                ?.classList.add("active");


            switchForm("url");


            if ($("#qrForeground")) {
                $("#qrForeground").value =
                    "#111827";
            }


            if ($("#qrBackground")) {
                $("#qrBackground").value =
                    "#ffffff";
            }


            if ($("#qrForegroundText")) {
                $("#qrForegroundText").value =
                    "#111827";
            }


            if ($("#qrBackgroundText")) {
                $("#qrBackgroundText").value =
                    "#ffffff";
            }


            updateCustomizationLabels();

            updateQRCode(false);


            showToast(
                currentLanguage === "bn"
                    ? "ফর্ম রিসেট হয়েছে।"
                    : "Form has been reset."
            );

        }
    );

}


/* =========================================================
   DOWNLOAD
========================================================= */

async function downloadQR(extension) {

    if (!qrInstance) {

        showToast(
            currentLanguage === "bn"
                ? "প্রথমে QR কোড তৈরি করুন।"
                : "Generate a QR code first."
        );

        return;
    }


    try {

        await qrInstance.download({

            name: "qr-code",

            extension:
                extension

        });


        showToast(
            currentLanguage === "bn"
                ? "ডাউনলোড সম্পন্ন হয়েছে।"
                : "Download completed."
        );

    }

    catch (error) {

        console.error(error);

        showToast(
            currentLanguage === "bn"
                ? "ডাউনলোড ব্যর্থ হয়েছে।"
                : "Download failed."
        );

    }

}


$("#downloadPng")?.addEventListener(
    "click",
    () => downloadQR("png")
);

$("#downloadJpg")?.addEventListener(
    "click",
    () => downloadQR("jpeg")
);

$("#downloadSvg")?.addEventListener(
    "click",
    () => downloadQR("svg")
);


/* =========================================================
   PRINT
========================================================= */

$("#printQr")?.addEventListener(
    "click",
    () => {

        if (!qrInstance) {

            showToast(
                currentLanguage === "bn"
                    ? "প্রথমে QR কোড তৈরি করুন।"
                    : "Generate a QR code first."
            );

            return;
        }


        window.print();

    }
);


/* =========================================================
   HISTORY
========================================================= */

function getHistory() {

    try {

        return JSON.parse(
            localStorage.getItem(
                HISTORY_KEY
            )
        ) || [];

    }

    catch {

        return [];

    }

}


function saveHistory(type, data) {

    if (!data) return;


    let history =
        getHistory();


    history.unshift({

        id: Date.now(),

        type: type,

        data: data,

        createdAt:
            new Date().toISOString()

    });


    history =
        history.slice(0, 20);


    localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history)
    );


    loadHistory();

}


function loadHistory() {

    const container =
        $("#historyGrid");

    if (!container) return;


    const history =
        getHistory();


    if (!history.length) {

        container.innerHTML = `

            <div class="empty-history">

                <h3>
                    ${
                        translations[
                            currentLanguage
                        ].noHistory
                    }
                </h3>

                <p>
                    ${
                        translations[
                            currentLanguage
                        ].historyDescription
                    }
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        history.map(item => {

            const title =
                qrTypes[item.type]?.[
                    currentLanguage
                ]?.title ||
                "QR Code";


            return `

                <div
                    class="history-item"
                    data-id="${item.id}"
                >

                    <strong>
                        ${escapeHTML(title)}
                    </strong>

                    <p>
                        ${escapeHTML(
                            item.data.substring(
                                0,
                                80
                            )
                        )}
                    </p>

                    <button
                        type="button"
                        class="history-use"
                        data-id="${item.id}"
                    >
                        ${
                            translations[
                                currentLanguage
                            ].generateAgain
                        }
                    </button>

                    <button
                        type="button"
                        class="history-delete"
                        data-id="${item.id}"
                    >
                        ×
                    </button>

                </div>

            `;

        }).join("");


    container
        .querySelectorAll(
            ".history-use"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );

                    restoreHistory(id);

                }
            );

        });


    container
        .querySelectorAll(
            ".history-delete"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );

                    deleteHistory(id);

                }
            );

        });

}


function restoreHistory(id) {

    const item =
        getHistory().find(
            entry =>
                entry.id === id
        );


    if (!item) return;


    currentType =
        item.type;


    $$(".qr-type").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.type ===
                currentType
        );

    });


    switchForm(
        currentType
    );


    const fieldMap = {

        url: "#urlInput",

        text: "#textInput",

        phone: "#phoneInput"

    };


    const field =
        fieldMap[currentType];


    if (field && $(field)) {

        $(field).value =
            item.data;

    }


    updateQRCode(false);

}


function deleteHistory(id) {

    const history =
        getHistory().filter(
            item =>
                item.id !== id
        );


    localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history)
    );


    loadHistory();

}


/* =========================================================
   CLEAR HISTORY
========================================================= */

$("#clearHistoryBtn")?.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            HISTORY_KEY
        );

        loadHistory();

        showToast(
            currentLanguage === "bn"
                ? "ইতিহাস মুছে ফেলা হয়েছে।"
                : "History cleared."
        );

    }
);


/* =========================================================
   THEME
========================================================= */

function initializeTheme() {

    const saved =
        localStorage.getItem(
            THEME_KEY
        );


    if (saved === "dark") {

        document.body.classList.add(
            "dark"
        );

    }


    $("#themeBtn")?.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "dark"
            );


            const isDark =
                document.body.classList.contains(
                    "dark"
                );


            localStorage.setItem(
                THEME_KEY,
                isDark
                    ? "dark"
                    : "light"
            );

        }
    );

}


/* =========================================================
   TOAST
========================================================= */

let toastTimer;


function showToast(message) {

    const toast =
        $("#toast");

    const messageElement =
        $("#toastMessage");


    if (!toast || !messageElement) {

        console.log(message);

        return;

    }


    messageElement.textContent =
        message;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================================
   UTILITY
========================================================= */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


function debounce(callback, delay) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer =
            setTimeout(
                () => callback(...args),
                delay
            );

    };

}


/* =========================================================
   INITIALIZE EVERYTHING
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeLanguage();

        initializeQRTypes();

        initializeForm();

        initializeLiveInputs();

        initializeCustomization();

        initializeLogo();

        initializeLocation();

        initializePasswordToggle();

        initializeReset();

        initializeTheme();

        loadHistory();

        updateCustomizationLabels();

        updateQRCode(false);

    }
);