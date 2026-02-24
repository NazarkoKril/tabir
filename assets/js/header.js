const header = document.querySelectorAll(".header_component");
const headerComponent = `
<header>
        <div class="header-container ">
            <div class="header-logo">
                <a href="/">
                    <img src="/assets/img/icons/logo_head_white.svg" alt="logo">
                </a>
            </div>

            <div class="header-logo_mob">
                <a href="/">
                   <img src="/assets/img/icons/small_logo.svg" alt="logo">
                </a>
            </div>
            <div class="header-menu">
                <nav>
                    <ul class="header-menu-list">
                        <li><a class="header-link" href="/service-lil.html">ЛІЛИ (9-12)</a></li>
                        <li><a class="header-link" href="/service-kid.html">ПІДЛІТКИ (13-17)</a></li>
                        <li><a class="header-link" href="/">про нас</a></li>
                        <li><a class="btn_yellow" href="/contact.html">звʼязатись з нами</a></li>
                    </ul>
                </nav>
            </div>

            <div class="hamburger" id="hamburger-6">
                <span class="line"></span>
                <span class="line"></span>
                <span class="line"></span>
            </div>
        </div>
        <div class="header-mobile-container">
            <button class="header-close">
                <svg xmlns="http://www.w3.org/2000/svg" width="33" height="30" viewBox="0 0 33 30" fill="none">
                    <path d="M1.25 1.25003L31.5778 26.8044M1.25 28.5834L31.5778 1.25003" stroke="#9090FF"
                        stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </button>
            <div class="header-logo">
                <a href="/">
                    <img src="/assets/img/icons/logo_head_black.svg" alt="logo">
                </a>
            </div>
            <div class="header-menu ">
                <nav>
                    <ul class="header-menu-list">
                        <li><a class="header-link" href="/service-lil.html">ЛІЛИ (9-12)</a></li>
                        <li><a class="header-link" href="/service-kid.html">ПІДЛІТКИ (13-17)</a></li>
                        <li><a class="header-link" href="/">про нас</a></li>
                        <li><a class="btn_yellow" href="/contact.html">звʼязатись з нами</a></li>
                        <li><a class="purple-link" href="/">інстаграм</a></li>
                        <li><a class="purple-link" href="/">тікток</a></li>
                        <li><a class="purple-link" href="/">телеграм канал тощо</a></li>
                    </ul>
                </nav>
            </div>

        </div>
    </header>
	`;
header.forEach((el) => {
    return (el.innerHTML = headerComponent);
});
