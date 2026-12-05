document.addEventListener("DOMContentLoaded", function() {
  'use strict';

  const nav = document.querySelector('.vjsmag-nav');
  function dismissMenusOutside(target) {
    nav.querySelectorAll('details[open]').forEach(menu => {
      if (!menu.contains(target)) menu.open = false;
    });
  }
  document.addEventListener('click', event => dismissMenusOutside(event.target));
  document.addEventListener('focusin', event => dismissMenusOutside(event.target));
  nav.addEventListener('keydown', event => {
    const openMenu = event.target.closest('details[open]');
    if (event.key === 'Escape' && openMenu) {
      openMenu.open = false;
      openMenu.querySelector('summary').focus();
      event.preventDefault();
    }
  });

  const search = document.querySelector('#article-search');
  const searchButton = document.querySelector('.search-button');
  const input = document.querySelector('#js-search-input');
  const results = document.querySelector('#js-results-container');
  const resultTemplate = document.querySelector('#search-result');
  const status = document.querySelector('.search__status');
  let articles;
  let loading = false;

  function showResults() {
    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!articles) {
      status.textContent = loading ? 'Loading articles…' : 'Search is unavailable. Browse the archive below.';
      return;
    }
    if (!query) {
      status.textContent = '';
      return;
    }

    const words = query.split(/\s+/);
    const matches = articles.filter(article => {
      const fields = [article.title, article.author, article.description, article.date].concat(article.tags || []);
      const text = fields.join(' ').toLowerCase();
      return words.every(word => text.includes(word));
    });
    status.textContent = matches.length
      ? matches.length + (matches.length === 1 ? ' article found' : ' articles found')
      : 'No articles found. Try another title, topic or writer.';

    matches.forEach(article => {
      const result = resultTemplate.content.cloneNode(true);
      result.querySelector('a').href = article.url;
      result.querySelector('.search-results-title').textContent = article.title;
      const date = result.querySelector('time');
      const displayDate = article.event_end || article.archive_date || article.published;
      if (displayDate) date.dateTime = displayDate;
      date.textContent = article.date;
      const picture = result.querySelector('picture');
      if (article.image) {
        const source = picture.querySelector('source');
        if (article.thumbnail) source.srcset = article.thumbnail;
        else source.remove();
        picture.querySelector('img').src = article.image;
      } else {
        picture.remove();
      }
      results.appendChild(result);
    });
  }

  if (typeof search.showModal === 'function') {
    searchButton.hidden = false;
    searchButton.addEventListener('click', async () => {
      search.showModal();
      document.body.classList.add('search-is-visible');
      input.focus();
      if (articles || loading) return;
      loading = true;
      showResults();
      try {
        const response = await fetch(search.dataset.index);
        if (response.ok) {
          const index = await response.json();
          if (Array.isArray(index)) articles = index;
        }
      } catch {
        // The archive link stays available if the index cannot be loaded.
      } finally {
        loading = false;
        showResults();
      }
    });
    input.addEventListener('input', showResults);
    search.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !event.isComposing) {
        event.preventDefault();
        search.close();
      }
    });
    search.addEventListener('click', event => {
      if (event.target !== search) return;
      const box = search.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) search.close();
    });
    search.addEventListener('close', () => {
      document.body.classList.remove('search-is-visible');
      searchButton.focus();
    });
  }

  /* ================================================================
  // Stop Animations During Window Resizing
  ================================================================ */
  let disableTransition;

  window.addEventListener("resize", () => {
    stopAnimation();
  });

  function stopAnimation() {
    document.body.classList.add("disable-animation");
    clearTimeout(disableTransition);
    disableTransition = setTimeout(() => {
      document.body.classList.remove("disable-animation");
    }, 100);
  };


  /* =======================
  // Responsive Videos
  ======================= */
  reframe(".post__content iframe:not(.reframe-off), .page__content iframe:not(.reframe-off)");


  /* =======================
  // LazyLoad Images
  ======================= */
  var lazyLoadInstance = new LazyLoad({
    elements_selector: ".lazy"
  })


  /* =======================
  // Zoom Image
  ======================= */
  const lightense = document.querySelector(".page__content img, .post__content img, .gallery__image img"),
  imageLink = document.querySelectorAll(".page__content a img, .post__content a img, .gallery__image a img");

  if (imageLink) {
    for (const i = 0; i < imageLink.length; i++) imageLink[i].parentNode.classList.add("image-link");
    for (const i = 0; i < imageLink.length; i++) imageLink[i].classList.add("no-lightense");
  };

  if (lightense) {
    Lightense(".page__content img:not(.no-lightense), .post__content img:not(.no-lightense), .gallery__image img:not(.no-lightense)", {
    padding: 60,
    offset: 30
    });
  };
});
