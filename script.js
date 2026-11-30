// ===============================
// CV TEMPLATES
// ===============================

const templates = [
  {
    name: "ប្រវត្តិរូបបែបសមញ្ញ",
    desc: "រចនាបែបសាមញ្ញ ស្រស់ស្អាត មិនស្មុគស្មាញ និងងាយមើល។",
    price: "$1.5",
    image: "images/ធម្មតា១.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបសមញ្ញ",
    desc: "រចនាបែបសាមញ្ញ ស្រស់ស្អាត មិនស្មុគស្មាញ និងងាយមើល។",
    price: "$1.5",
    image: "images/ធម្មតា2.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបសមញ្ញ",
    desc: "រចនាបែបសាមញ្ញ ស្រស់ស្អាត មិនស្មុគស្មាញ និងងាយមើល។",
    price: "$1.5",
    image: "images/ធម្មតា៤.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបសមញ្ញ",
    desc: "រចនាបែបសាមញ្ញ ស្រស់ស្អាត មិនស្មុគស្មាញ និងងាយមើល។",
    price: "$1.5",
    image: "images/ធម្មតា៣.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបវិជ្ជាជីវៈ",
    desc: "ការរៀបចំបែបវិជ្ជាជីវៈ និងជឿជាក់បំផុត",
    price: "$2.5",
    image: "images/វីជ្ជាជីវៈច.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបវិជ្ជាជីវៈ",
    desc: "ការរៀបចំបែបវិជិជាជីវៈ និងជឿជាក់បំផុត",
    price: "$$2.5",
    image: "images/វីជ្ជាជីវៈ១.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបវិជ្ជាជីវៈ",
    desc: "ការរៀបចំបែបវិជ្ជាជីវៈ និងជឿជាក់បំផុត",
    price: "$2.5",
    image: "images/វីជ្ជាជីវៈ២.jpg"
  },
   {
    name: "ប្រវត្តិរូបបែបវិជ្ជាជីវៈ",
    desc: "ការរៀបចំបែបវិជ្ជាជីវៈ និងជឿជាក់បំផុត",
    price: "$2.5",
    image: "images/វីជ្ជាជីវៈ៤.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបទំនើប",
    desc: "ការរៀបចំបែបប្រណីត សម្រាប់អ្នកចង់បានប្រវត្តិរូបលេចធ្លោ។",
    price: "$3.5",
    image: "images/ទំនើប.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបទំនើប",
    desc: "ការរៀបចំបែបប្រណីត សម្រាប់អ្នកចង់បានប្រវត្តិរូបលេចធ្លោ។",
    price: "$3.5",
    image: "images/ទំនើប២.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបទំនើប",
    desc: "ការរៀបចំបែបប្រណីត សម្រាប់អ្នកចង់បានប្រវត្តិរូបលេចធ្លោ។",
    price: "$3.5",
    image: "images/ទំនើប៣.jpg"
  },
  {
    name: "ប្រវត្តិរូបបែបទំនើប",
    desc: "ការរៀបចំបែបប្រណីត សម្រាប់អ្នកចង់បានប្រវត្តិរូបលេចធ្លោ។",
    price: "$3.5",
    image: "images/ទំនើប៤.jpg"
  },
];


// ===============================
// PORTFOLIO DISPLAY
// ===============================

const grid = document.getElementById('portfolioGrid');

function cvMarkup(i) {
    return `
        <img
            src="${templates[i].image}"
            alt="${templates[i].name}"
            class="real-cv-image"
        >
    `;
}

templates.forEach((t, i) => {

    const card = document.createElement('article');
    card.className = 'cv-card';

    card.innerHTML = `
        <div class="cv-thumb"
             role="button"
             tabindex="0"
             aria-label="មើល ${t.name}">

            ${cvMarkup(i)}

        </div>

        <div class="cv-card-info">

            <h3>${t.name}</h3>

            <p>${t.desc}</p>

            <div class="card-bottom">

                <span class="card-price">${t.price}</span>

                <button class="small-btn">
                    មើលព័ត៌មាន ↗
                </button>

            </div>
        </div>
    `;

    card.querySelector('.cv-thumb')
        .addEventListener('click', () => openModal(i));

    card.querySelector('.small-btn')
        .addEventListener('click', () => openModal(i));

    card.querySelector('.cv-thumb')
        .addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                openModal(i);
            }
        });

    grid.appendChild(card);
});


// ===============================
// MODAL DETAIL
// ===============================

const modal = document.getElementById('cvModal');

const modalPreview = document.getElementById('modalPreview');

let selected = 0;
let zoom = 1;

function openModal(i) {

    selected = i;

    const t = templates[i];

    modalPreview.innerHTML = cvMarkup(i);

    document.getElementById('modalTitle').textContent = t.name;

    document.getElementById('modalDescription').textContent = t.desc;

    document.getElementById('modalPrice').textContent = t.price;

    document.getElementById('orderBtn').href =
        'https://t.me/+855886700590?text=' +
        encodeURIComponent(
            'ខ្ញុំចង់កម្មង់ ' + t.name + ' តម្លៃ ' + t.price
        );

    modal.classList.add('open');

    modal.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';
}


// ===============================
// CLOSE MODAL
// ===============================

function closeModal() {

    modal.classList.remove('open');

    modal.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';
}

document.getElementById('modalClose').onclick = closeModal;

modal.addEventListener('click', e => {

    if (e.target.dataset.close) {
        closeModal();
    }

});


// ===============================
// FULL SCREEN PREVIEW
// ===============================

const full = document.getElementById('fullscreenView');

const fullContent = document.getElementById('fullscreenContent');

document.getElementById('fullscreenBtn').onclick = () => {

    fullContent.innerHTML = cvMarkup(selected);

    zoom = 1;

    applyZoom();

    full.classList.add('open');
};

function closeFullscreen() {

    full.classList.remove('open');
}

document.getElementById('fullscreenClose').onclick = closeFullscreen;


// ===============================
// ZOOM IN / ZOOM OUT
// ===============================

function applyZoom() {

    fullContent.style.transform = `scale(${zoom})`;

    document.getElementById('zoomValue').textContent =
        Math.round(zoom * 100) + '%';
}

document.getElementById('zoomIn').onclick = () => {

    zoom = Math.min(2, zoom + 0.1);

    applyZoom();
};

document.getElementById('zoomOut').onclick = () => {

    zoom = Math.max(0.5, zoom - 0.1);

    applyZoom();
};


// ===============================
// KEYBOARD ESCAPE
// ===============================

document.addEventListener('keydown', e => {

    if (e.key === 'Escape') {

        closeModal();

        closeFullscreen();
    }
});


// ===============================
// MOBILE NAVIGATION
// ===============================

document.getElementById('menuToggle').onclick = () => {

    document.getElementById('navMenu').classList.toggle('show');
};

document.querySelectorAll('#navMenu a').forEach(a => {

    a.addEventListener('click', () => {

        document.getElementById('navMenu').classList.remove('show');
    });
});