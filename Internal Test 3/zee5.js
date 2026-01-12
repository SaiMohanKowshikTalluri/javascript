// <!DOCTYPE html>
// <html lang="en">

// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
//     <style>
//         body {
//             margin: 20px;
//             padding: 20px;
//         }
        
//         #footerAbout {
//             display: flex;
//             gap: 50px;
//         }
        
//         #footerAbout li {
//             font-size: 30px;
//             border-right: 2px solid rgb(247, 243, 243);
//             padding-right: 20px;
//             list-style: none;
//             color: white;
//         }
        
//         #footerAbout li:last-child {
//             border-right: none;
//         }
        
//         #footerBody {
//             width: 95%;
//             padding: 20px;
//             /* border: 2px solid black; */
//         }
        
//         #footerBody {
//             display: flex;
//         }
        
//         #footerBody li {
//             margin-top: 10px;
//         }
        
//         #itemid {
//             margin-left: 60px;
//             color: rgba(255, 228, 196, 0.564);
//         }
        
//         #division {
//             /* border: 2px solid black; */
//             margin-right: 50px;
//             width: 300px;
//             background-color: #1a1920;
//         }
        
//         #title {
//             color: white;
//         }
        
//         #con {
//             background-color: #1a1920;
//             margin-top: 20px;
//             padding-top: 20px;
//         }
//     </style>
// </head>

// <body>
//     <div id="con">
//         <ul id="footerAbout"></ul>
//         <div id="footerBody"></div>
//     </div>
//     <script src="./zee5.js">
//     </script>
// </body>

// </html>

let footer = document.getElementById("footer");
let footerAbout = document.getElementById("footerAbout");
let footerData = ["channer",
    "About us", "Help Ceter", "Privacy Pollycy", "Term Of use ", "Prefferences", "Do not Selll Or share my Personal information"
]
let footObj = [
    { titele: "Popular Tv SHows", items: ["mahaharath", "jasi ka rani", "Annapurna", " Kahan ho Tum ", "Kumkum Bhagya", "Kundali Bhagya", "Bhagya Lakshmi ", " Meet"] },
    { titele: "Premium Movies", items: ["Bhagwat Chapter One - Raakshas ", "Saali Mohabbat", " Tehran ", "Game Changer  ", " Sankranthiki Vasthunam ", "Logout", "Mrs ", " Meet", "Article 370"] },
    { titele: "Popular LIVE Tv Channels", items: ["Zee News", "jasi ka rani", "Zee TV HD", " Zee Marathi HD  ", "& amp"] },
    { titele: "Popular We Series", items: ["Ayyana Mana", "Murshid", "Gyaarah Gyaarah", "Manorathangal", "Andhar Maya", "Seruppugal Jaakirathai", "Aindham Vedham", "The Broken News", "Black Windows", "Duranga 2", "Mithya", "Taj", "Sunflower", "Tripling", "Pitchers"] },
    { titele: "Bollywood Top Celerities", items: ["R Madhavan", "Vikrant Massey", "Deepika Padukone", "Salman Khan", "Manoj Bajpayee", "Pankaj Tripathi", "Vicky Kaushal", "Sunny Deol", "Neil Nitin Mukesh", "Kirti Kulhari", "Amitabh Bachchan", "Kangana Ranaut", "Rashmi Desai"] },
    { titele: "Games&News", items: ["Blog", "Web Stories", "ILT20 2025", "Abu Dhabi Knight Riders", "Desert Vipers", "Dubai Capitals", "Gulf Giants", "Mi Emirates", "Sharjah Warriors"] },
];
footerData.map(about => footerAbout.innerHTML += `<li>${about}</li>`);
let footBody = document.getElementById("footerBody");
footObj.map(value => {
            footBody.innerHTML += `<div id="division"><ul><h3 id=title>${value.titele}</h3></ul>${value.items.map(item => `<li id="itemid">${item}</li>`).join("")}</div>`});;