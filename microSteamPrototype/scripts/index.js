

function loadComments(){
    let commentsContainer = document.getElementById('comments-container');
    commentsContainer.classList.add('comments-carousel');

    const comments = [
        { 
            user: "tonyokk33",
            text: "Hands down my favorite place to buy PC games. The download speeds are super fast, and the seasonal sales are unbeatable."
        },
        { 
            user: "gemzzz", 
            text: "Clean interface, instant key delivery, and a massive library of both AAA titles and hidden indie gems. 10/10." 
        },
        { 
            user: "BacklogCollector99", 
            text: "My wallet hates this app, but I love it. The seasonal sales and regional pricing make building a massive library actually affordable. The wishlist email alerts alone have saved me hundreds of dollars over the years." 
        },
    ];

    const track = document.createElement('div');
    track.classList.add('comments-track');

    const createCommentGroup = () => {
        const group = document.createElement('div');
        group.classList.add('comments-group');

        comments.forEach(comment => {
            const card = document.createElement('article');
            card.classList.add('comment-card');

            const author = document.createElement('div');
            author.classList.add('comment-author');

            const avatar = document.createElement('span');
            avatar.classList.add('comment-avatar');
            avatar.setAttribute('aria-hidden', 'true');
            avatar.textContent = comment.user.charAt(0).toUpperCase();

            const user = document.createElement('strong');
            user.textContent = comment.user;

            const text = document.createElement('blockquote');
            text.classList.add('comment-text');
            text.textContent = comment.text;

            author.append(avatar, user);
            card.append(author, text);
            group.appendChild(card);
        });

        return group;
    };

    track.appendChild(createCommentGroup());
    commentsContainer.replaceChildren(track);
}

let catalogItems = [];

function loadCatalog(){
    let catalogContainer = document.getElementById('catalog-container');
    catalogContainer.innerHTML = '';

    catalogItems = [
        { 
            title: "Pokemon Scarlet",
            description: " Embark on a free-roaming treasure hunt across the vast open world of Paldea, catching new Pokémon, battling gym leaders, and uncovering the mysteries of the Terastal phenomenon",
            year: 2022,
            genre: "Adventure",
            image: "./assets/covers/pkmnsc.jpg",
            onsale: true,
            price: 59.99
        },

        { 
            title: "Grand Theft Auto VI",
            description: " After an easy score goes wrong in sun-soaked Vice City, criminal duo Jason and Lucia are pulled into a sprawling conspiracy across the state of Leonida, forced to rely on each other to survive.",
            year: 2026,
            genre: "Adventure",
            image: "./assets/covers/gta6.webp",
            onsale: true,
            price: 69.99
        },

        { 
            title: "The Legend of Zelda: Ocarina of Time",
            description: " Travel through time as young hero Link in a visually remastered classic, gathering the Spiritual Stones and awakening the Seven Sages to stop Ganondorf from conquering Hyrule.",
            year: 2026,
            genre: "Adventure",
            image: "./assets/covers/zeldaoot.webp",
            onsale: true,
            price: 49.99
        },

        { 
            title: "The Elder Scrolls V: Skyrim",
            description: "Step into the frozen northern province of Tamriel as the Dragonborn, a prophesied hero with the power of the Voice, destined to defeat the world-eating dragon Alduin amid a brutal civil war",
            year: 2011,
            genre: "RPG",
            image: "./assets/covers/skyrim.png",
            onsale: false,
            price: 39.99
        },

        { 
            title: "The Witcher 3: Wild Hunt",
            description: "• Play as monster slayer Geralt of Rivia on a perilous journey across war-torn kingdoms to find his adopted daughter Ciri before the spectral Wild Hunt captures her.",
            year: 2015,
            genre: "Action RPG",
            image: "./assets/covers/thewitcher.webp",
            onsale: true,
            price: 29.99
        },

        { 
            title: "Red Dead Redemption 2",
            description: "Experience the life of a outlaw in the dying days of the American frontier as Arthur Morgan navigates a world of lawlessness and moral ambiguity.",
            year: 2019,
            genre: "Adventure",
            image: "./assets/covers/rdr2.jpg",
            onsale: true,
            price: 59.99
        },

        { 
            title: "Elden Ring",
            description: "• Rise as a Tarnished warrior and explore the dark fantasy realm of the Lands Between to claim the scattered shards of the Elden Ring and become the new Elden Lord.",
            year: 2022,
            genre: "Soulslike RPG",
            image: "./assets/covers/eldenring.jpg",
            onsale: false,
            price: 59.99
        },


    ];

    catalogItems.forEach(item => catalogContainer.appendChild(createGameCard(item)));
}

function createGameCard(item) {
    const itemElement = document.createElement('div');
    itemElement.classList.add('catalog-item');
    itemElement.innerHTML = `
        <section class="card card-row">
            ${item.hoverImage
                ? `<div class="card-image-wrap">
                    <img src="${item.image}" alt="${item.title}" class="card-img-start">
                </div>`
                : `<img src="${item.image}" alt="${item.title}" class="card-img-start">`}
            <div class="card-body">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-text">Year: ${item.year}</p>
                <p class="card-text">${item.description}</p>
                <p class="card-text">Genre: ${item.genre}</p>
                <div class="card-footer">
                    <p class="card-text">Price: $${item.price.toFixed(2)}</p>
                    <button class="btn btn-primary">Buy Now</button>
                </div>
            </div>
        </section>
    `;

    return itemElement;
}

function loadSaleCarousel() {
    const track = document.getElementById('sales-track');
    const previousButton = document.getElementById('sales-previous');
    const nextButton = document.getElementById('sales-next');
    const position = document.getElementById('sales-position');
    const carousel = document.getElementById('winter-sale');
    const saleItems = catalogItems.filter(item => item.onsale);
    let activeIndex = 0;
    let autoplayTimer;
    let touchStartX = 0;

    if (saleItems.length === 0) {
        track.textContent = 'No games currently on sale.';
        previousButton.disabled = true;
        nextButton.disabled = true;
        position.textContent = '0 / 0';
        return;
    }

    saleItems.forEach((item, index) => {
        const slide = document.createElement('div');
        slide.classList.add('sales-slide');
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', `${index + 1} of ${saleItems.length}`);
        slide.appendChild(createGameCard(item));
        track.appendChild(slide);
    });

    const showSaleItem = index => {
        activeIndex = (index + saleItems.length) % saleItems.length;
        const slideWidth = track.children[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${activeIndex * slideWidth}px)`;
        position.textContent = `${activeIndex + 1} / ${saleItems.length}`;
    };

    previousButton.addEventListener('click', () => showSaleItem(activeIndex - 1));
    nextButton.addEventListener('click', () => showSaleItem(activeIndex + 1));
    window.addEventListener('resize', () => showSaleItem(activeIndex));

    carousel.addEventListener('mouseenter', () => window.clearInterval(autoplayTimer));
    carousel.addEventListener('mouseleave', startAutoplay);
    carousel.addEventListener('focusin', () => window.clearInterval(autoplayTimer));
    carousel.addEventListener('focusout', startAutoplay);
    carousel.addEventListener('touchstart', event => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', event => {
        const distance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(distance) > 45) {
            showSaleItem(activeIndex + (distance < 0 ? 1 : -1));
        }
    }, { passive: true });

    function startAutoplay() {
        window.clearInterval(autoplayTimer);
        if (saleItems.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            autoplayTimer = window.setInterval(() => showSaleItem(activeIndex + 1), 6000);
        }
    }

    showSaleItem(0);
    startAutoplay();
}

function getCurrentDate() {
    let now = new Date();
    let year = now.getFullYear();
    let date = now.getDate();
    let month = now.getMonth() + 1;
    let formattedDate = `${month}/${date}/${year}`;
    document.getElementById('current-date').textContent = formattedDate;

}

function getcalendarevent() {
    const now = new Date();
    const dateCode = (now.getMonth() + 1) * 100 + now.getDate();
    let season;

    if (dateCode >= 1221 || dateCode <= 320) {
        season = 'winter';
    } else if (dateCode <= 620) {
        season = 'spring';
    } else if (dateCode <= 921) {
        season = 'summer';
    } else {
        season = 'autumn';
    }

    const seasonContent = {
        winter: {
            text: 'Through the winter, discover the best AAA games with discounts of up to 80%. Sign up and explore our catalog.',
            background: 'url("../assets/backgrounds/winter_bg.jpeg")'
        },
        spring: {
            text: 'Spring has arrived with fresh adventures and discounts of up to 80%. Find your next game and let it bloom.',
            background: 'url("../assets/backgrounds/spring_bg.jpeg")'
        },
        summer: {
            text: 'This summer is made for epic adventures. Explore the hottest releases with discounts of up to 80%.',
            background: 'url("../assets/backgrounds/summer_bg.jpeg")'
        },
        autumn: {
            text: 'The autumn selection has landed. Collect unforgettable games and save up to 80% throughout the season.',
            background: 'url("../assets/backgrounds/autumn_bg.jpeg")'
        }
    };

    const salesSection = document.getElementById('sales');
    const salesText = document.getElementById('sales-text');
    const atmosphere = document.getElementById('sale-atmosphere');
    const seasonLogo = document.getElementById('season-logo');
    seasonLogo.src = `./assets/logos/${season}.png`;
    seasonLogo.alt = `${season.charAt(0).toUpperCase()}${season.slice(1)} Sale Logo`;
    salesSection.dataset.season = season;
    salesSection.style.setProperty('--sales-background', seasonContent[season].background);
    salesText.textContent = seasonContent[season].text;

    atmosphere.replaceChildren();
    const particleCount = window.matchMedia('(max-width: 700px)').matches ? 12 : 24;
    for (let index = 0; index < particleCount; index += 1) {
        const particle = document.createElement('span');
        particle.className = 'season-particle';
        particle.style.setProperty('--particle-left', `${(index * 37 + 7) % 100}%`);
        particle.style.setProperty('--particle-size', `${5 + (index * 7) % 8}px`);
        particle.style.setProperty('--particle-duration', `${8 + (index * 5) % 9}s`);
        particle.style.setProperty('--particle-delay', `${-((index * 3) % 14)}s`);
        particle.style.setProperty('--particle-drift', `${-35 + (index * 13) % 71}px`);
        particle.style.setProperty('--particle-spin', `${240 + (index * 71) % 480}deg`);
        atmosphere.appendChild(particle);
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        salesSection.addEventListener('pointermove', event => {
            const bounds = salesSection.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            salesSection.style.setProperty('--sales-pan-x', `${x * 10}px`);
            salesSection.style.setProperty('--sales-pan-y', `${y * 7}px`);
        });
        salesSection.addEventListener('pointerleave', () => {
            salesSection.style.setProperty('--sales-pan-x', '0px');
            salesSection.style.setProperty('--sales-pan-y', '0px');
        });
    }
}
loadCatalog();
loadComments();
loadSaleCarousel();
getcalendarevent();