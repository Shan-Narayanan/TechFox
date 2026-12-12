// @author Shan Narayanan Sivakumar
// @reference Mongoose documentation for Model.insertMany() Week 11 lecture and lab for Mongoose model and connection
// @reference dotenv package and require("dotenv").config() loads values from .env (npmjs.com/package/dotenv)
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/products");

// Products data from my CA-1 products.xml
const products = [
    {
        code: "101-01",
        name: "4K IPS Monitor 32 inch",
        category: "Monitors",
        description: "A 32 inch 4K IPS monitor with accurate colour for design and editing work.",
        quantity: 18,
        unit_price: 349.99,
        // Image source: https://business.currys.co.uk/catalogue/computing/pc-monitors/viewsonic-colorpro-vp3268a-4k-led-monitor-32/P278582P
        image: "images/4k_monitor.jpg",
        tags: ["4K", "IPS", "design"],
        specs: { brand: "ViewSonic", warrantyMonths: 24 }
    },
    {
        code: "101-02",
        name: "Full HD Monitor 27 inch",
        category: "Monitors",
        description: "A 27 inch Full HD monitor with slim bezels for everyday office use.",
        quantity: 42,
        unit_price: 149.99,
        // Image source: https://www.paradigit.ie/philips-1000-serie-27e1n1100a-00-27/21614774/product
        image: "images/full_hd_monitor.jpg",
        tags: ["Full HD", "office"],
        specs: { brand: "Philips", warrantyMonths: 12 }
    },
    {
        code: "102-01",
        name: "Desktop Computer Bundle",
        category: "Computers",
        description: "A small form factor desktop with monitor, keyboard and mouse included.",
        quantity: 12,
        unit_price: 479.00,
        // Image source: https://www.jumia.com.ng/dell-core-i5-4gb-ram-500gb-hdd-windows-10-office-16-409344059.html
        image: "images/desktop_computer.jpg",
        tags: ["desktop", "bundle"],
        specs: { brand: "Dell", warrantyMonths: 24 }
    },
    {
        code: "103-01",
        name: "Everyday Laptop 14 inch",
        category: "Laptops",
        description: "A lightweight 14 inch laptop for study, browsing and office tasks.",
        quantity: 25,
        unit_price: 399.00,
        // Image source: https://www.powercity.ie/product/916032
        image: "images/everyday_laptop.jpg",
        tags: ["laptop", "study", "office"],
        specs: { brand: "ASUS", warrantyMonths: 12 }
    },
    {
        code: "103-02",
        name: "Gaming Laptop 15.6 inch",
        category: "Laptops",
        description: "A 15.6 inch laptop with a dedicated graphics card and backlit keyboard.",
        quantity: 0,
        unit_price: 1199.00,
        // Image source: https://www.flipkart.com/acer-aspire-7-i5-14th-gen-intel-core-5-210h-16-gb-512-gb-ssd-windows-11-home-6-graphics-nvidia-geforce-rtx-4050-a715-79g-gaming-laptop/p/itm5d7d76bf05897
        image: "images/gaming_laptop.jpg",
        tags: ["gaming", "laptop", "graphics"],
        specs: { brand: "Acer", warrantyMonths: 24 }
    },
    {
        code: "104-01",
        name: "Mechanical Keyboard RGB",
        category: "Peripherals",
        description: "A compact mechanical keyboard with per key RGB lighting.",
        quantity: 60,
        unit_price: 79.99,
        // Image source: https://ergo2work.ie/kinesis-tko-60-gaming-keyboard-kailh-box-white-qwerty-us
        image: "images/mechanical_keyboard.jpg",
        tags: ["keyboard", "RGB", "mechanical"],
        specs: { brand: "Kinesis", warrantyMonths: 6 }
    },
    {
        code: "104-02",
        name: "Wireless Mouse",
        category: "Peripherals",
        description: "A lightweight wireless mouse with a high precision sensor.",
        quantity: 85,
        unit_price: 59.50,
        // Image source: https://www.currys.ie/products/logitech-pro-2-lightspeed-rgb-wireless-optical-gaming-mouse-black-10268609.html
        image: "images/wireless_mouse.jpg",
        tags: ["mouse", "wireless"],
        specs: { brand: "Logitech", warrantyMonths: 12 }
    },
    {
        code: "105-01",
        name: "Portable Bluetooth Speaker",
        category: "Audio",
        description: "A water resistant Bluetooth speaker with built in playback controls.",
        quantity: 33,
        unit_price: 49.99,
        // Image source: https://bensweeney.ie/products/fresh-n-rebel-bold-m2-waterproof-portable-bluetooth-speaker-storm-grey
        image: "images/portable_speaker.jpg",
        tags: ["speaker", "Bluetooth", "portable"],
        specs: { brand: "Fresh 'N Rebel", warrantyMonths: 6 }
    },
    {
        code: "105-02",
        name: "Wireless Earbuds",
        category: "Audio",
        description: "True wireless earbuds supplied with a compact charging case.",
        quantity: 0,
        unit_price: 129.00,
        // Image source: https://www.currys.ie/products/bose-quietcomfort-ultra-2nd-gen-wireless-bluetooth-noisecancelling-earbuds-black-10285265.html
        image: "images/wireless_earbuds.jpg",
        tags: ["earbuds", "wireless"],
        specs: { brand: "Bose", warrantyMonths: 6 }
    },
    {
        code: "105-03",
        name: "Wireless Headphones",
        category: "Audio",
        description: "Over ear wireless headphones with active noise cancelling.",
        quantity: 27,
        unit_price: 249.00,
        // Image source: https://www.harveynorman.ie/products/sennheiser-accentum-wireless-headphones-black
        image: "images/wireless_headphones.jpg",
        tags: ["headphones", "wireless", "noise cancelling"],
        specs: { brand: "Sennheiser", warrantyMonths: 12 }
    },
    {
        code: "106-01",
        name: "Portable SSD 1TB",
        category: "Storage",
        description: "A pocket sized 1TB solid state drive with fast transfer speeds.",
        quantity: 140,
        unit_price: 89.99,
        // Image source: https://cpcireland.farnell.com/sandisk/sdssde30-1t00-g26/ssd-portable-usb3-2-type-c-1tb/dp/CS38229
        image: "images/portable_ssd.jpg",
        tags: ["SSD", "1TB", "portable"],
        specs: { brand: "SanDisk", warrantyMonths: 24 }
    },
    {
        code: "107-01",
        name: "Smartphone 6.1 inch",
        category: "Mobile",
        description: "A 6.1 inch smartphone with a dual camera and all day battery.",
        quantity: 21,
        unit_price: 799.00,
        // Image source: https://fonez.ie/products/iphone-16
        image: "images/smartphone.jpg",
        tags: ["smartphone", "camera"],
        specs: { brand: "Apple", warrantyMonths: 12 }
    },
    {
        code: "107-02",
        name: "Tablet 10.9 inch",
        category: "Mobile",
        description: "A 10.9 inch tablet supplied with a stylus for notes and sketching.",
        quantity: 16,
        unit_price: 379.00,
        // Image source: https://www.currys.ie/products/samsung-galaxy-tab-s10-lite-10.9-tablet-128-gb-grey-10289545.html
        image: "images/tablet.jpg",
        tags: ["tablet", "stylus"],
        specs: { brand: "Samsung", warrantyMonths: 24 }
    },
    {
        code: "108-01",
        name: "Smartwatch",
        category: "Wearables",
        description: "A round smartwatch that tracks activity, sleep and notifications.",
        quantity: 38,
        unit_price: 229.00,
        // Image source: https://www.currys.ie/products/samsung-galaxy-watch8-bt-with-bixby-graphite-44-mm-10286756.html
        image: "images/smartwatch.jpg",
        tags: ["smartwatch", "fitness"],
        specs: { brand: "Samsung", warrantyMonths: 6 }
    },
    {
        code: "109-01",
        name: "USB-C Hub 6 in 1",
        category: "Accessories",
        description: "A 6 in 1 USB-C hub with HDMI, USB and memory card ports.",
        quantity: 95,
        unit_price: 44.90,
        // Image source: https://anker-hk.com/en/products/anker-nano-usb-c-hub-7-in-1-4k-hdmi
        image: "images/usb-c_hub.jpg",
        tags: ["hub", "USB-C", "HDMI"],
        specs: { brand: "Anker", warrantyMonths: 3 }
    },
];

mongoose.connect(process.env.MONGODB_URI)
    .then(() => Product.deleteMany({}))
    .then(() => Product.insertMany(products))
    .then(() => {
        console.log("15 products added");
        return mongoose.connection.close();
    })
    .catch((err) => console.log(err));