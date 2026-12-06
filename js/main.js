/* ==========================================================================
   CUTFRAME — Portfolio JavaScript
   Edit HERO_VIDEO and FEATURED_VIDEOS below to add your 3 best videos.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. HERO FEATURED CLIP (OPTIONAL) ----------
     Put your best clip path or link in videoUrl (e.g. 'assets/video-1.mp4',
     a YouTube/Shorts link, or a Google Drive link). Leave empty to keep
     the clean placeholder frame.
  */
  const HERO_VIDEO = {
    videoUrl: 'https://youtube.com/shorts/zfTR7a64IHs',
    label: '9:16 Vertical',
    note: 'Supplied Footage'
  };

  /* ---------- 2. YOUR 3 BEST VIDEOS ----------
     Replace each entry with your own video details:
     - videoUrl: 'assets/video-1.mp4', YouTube / Shorts URL, Vimeo URL, or Google Drive link
     - thumbnailUrl: optional image path (e.g. 'assets/thumb-1.jpg').
       Leave blank to auto-use the video's frame (.mp4) or YouTube thumbnail.
     - aspect: '9:16' for vertical Shorts/Reels/TikTok, or '16:9' for landscape edits.
  */
  const FEATURED_VIDEOS = [
    {
      id: 1,
      title: 'Featured Edit 01',
      category: 'Short-Form / Creator',
      description: 'Replace with a short note on the footage provided, pacing, and edit style.',
      duration: '0:20',
      aspect: '9:16',
      videoUrl: 'https://youtube.com/shorts/N-4fEQHKAmQ',
      thumbnailUrl: ''
    },
    {
      id: 2,
      title: 'Featured Edit 02',
      category: 'Podcast / Talking Head',
      description: 'Replace with a short note on how you shaped the raw recording into a tight clip.',
      duration: '0:46',
      aspect: '9:16',
      videoUrl: 'https://youtube.com/shorts/LRKuiDErxz8',
      thumbnailUrl: ''
    },
    {
      id: 3,
      title: 'Featured Edit 03',
      category: 'Gaming / Highlights',
      description: 'Replace with a short note on timing, captions, sound design, or storytelling.',
      duration: '1:28',
      aspect: '9:16',
      videoUrl: 'https://youtube.com/shorts/zfTR7a64IHs',
      thumbnailUrl: ''
    }
  ];

  /* ---------- DOM REFERENCES ---------- */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');
  const heroContainer = document.getElementById('hero-video-container');
  const heroDuration = document.getElementById('hero-video-duration');
  const workGrid = document.getElementById('work-grid');
  const modal = document.getElementById('video-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalDescription = document.getElementById('modal-description');
  const modalVideo = document.getElementById('modal-video');

  /* ---------- URL HELPERS ---------- */
  function extractYouTubeId(url) {
    var match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  function extractVimeoId(url) {
    var match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return match ? match[1] : null;
  }

  function extractDriveId(url) {
    var match = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  }

  function buildEmbedElement(url, autoplay) {
    var ytId = extractYouTubeId(url);
    if (ytId) {
      var ytFrame = document.createElement('iframe');
      ytFrame.src = 'https://www.youtube.com/embed/' + ytId + (autoplay ? '?autoplay=1' : '');
      ytFrame.allow = 'autoplay; encrypted-media; picture-in-picture';
      ytFrame.allowFullscreen = true;
      return ytFrame;
    }

    var vimeoId = extractVimeoId(url);
    if (vimeoId) {
      var vimeoFrame = document.createElement('iframe');
      vimeoFrame.src = 'https://player.vimeo.com/video/' + vimeoId + (autoplay ? '?autoplay=1' : '');
      vimeoFrame.allow = 'autoplay; fullscreen; picture-in-picture';
      vimeoFrame.allowFullscreen = true;
      return vimeoFrame;
    }

    var driveId = extractDriveId(url);
    if (driveId) {
      var driveFrame = document.createElement('iframe');
      driveFrame.src = 'https://drive.google.com/file/d/' + driveId + '/preview';
      driveFrame.allow = 'autoplay';
      driveFrame.allowFullscreen = true;
      return driveFrame;
    }

    var video = document.createElement('video');
    video.src = url;
    video.controls = true;
    video.playsInline = true;
    if (autoplay) {
      video.autoplay = true;
    }
    return video;
  }

  /* ---------- HERO VIDEO ---------- */
  function renderHeroVideo() {
    if (heroDuration && HERO_VIDEO.label) {
      heroDuration.textContent = HERO_VIDEO.label;
    }

    if (!heroContainer || !HERO_VIDEO.videoUrl) return;

    heroContainer.innerHTML = '';

    var ytId = extractYouTubeId(HERO_VIDEO.videoUrl);
    var vimeoId = extractVimeoId(HERO_VIDEO.videoUrl);
    var driveId = extractDriveId(HERO_VIDEO.videoUrl);

    if (ytId || vimeoId || driveId) {
      heroContainer.appendChild(buildEmbedElement(HERO_VIDEO.videoUrl, false));
    } else {
      var video = document.createElement('video');
      video.src = HERO_VIDEO.videoUrl;
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.controls = true;
      heroContainer.appendChild(video);
    }
  }

  /* ---------- RENDER 3 FEATURED VIDEOS ---------- */
  function createProjectCard(project, index) {
    var article = document.createElement('article');
    article.className = 'project';
    article.setAttribute('data-project', String(project.id));
    article.setAttribute('tabindex', '0');
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', 'Preview ' + project.title);

    var thumbnail = document.createElement('div');
    thumbnail.className = 'project__thumbnail';

    var placeholder = document.createElement('div');
    placeholder.className = 'project__placeholder';

    var placeholderText = document.createElement('span');
    placeholderText.className = 'project__placeholder-text';
    placeholderText.textContent = 'Video 0' + (index + 1);

    var placeholderHint = document.createElement('span');
    placeholderHint.className = 'project__placeholder-hint';
    placeholderHint.textContent = 'Add video in js/main.js';

    placeholder.appendChild(placeholderText);
    placeholder.appendChild(placeholderHint);
    thumbnail.appendChild(placeholder);

    // Load thumbnail image, YouTube thumbnail, or direct video preview frame
    var ytId = project.videoUrl ? extractYouTubeId(project.videoUrl) : null;
    var thumbSrc = project.thumbnailUrl || (ytId ? 'https://i.ytimg.com/vi/' + ytId + '/hqdefault.jpg' : '');

    if (thumbSrc) {
      var img = document.createElement('img');
      img.className = 'project__media';
      img.src = thumbSrc;
      img.alt = project.title;
      img.loading = 'lazy';
      img.onload = function () {
        placeholder.style.display = 'none';
      };
      thumbnail.appendChild(img);
    } else if (project.videoUrl && !extractVimeoId(project.videoUrl) && !extractDriveId(project.videoUrl)) {
      var previewVideo = document.createElement('video');
      previewVideo.className = 'project__media';
      previewVideo.src = project.videoUrl;
      previewVideo.muted = true;
      previewVideo.loop = true;
      previewVideo.playsInline = true;
      previewVideo.preload = 'metadata';

      previewVideo.addEventListener('loadedmetadata', function () {
        if (previewVideo.duration && previewVideo.duration > 0.2) {
          previewVideo.currentTime = 0.2;
        }
        placeholder.style.display = 'none';
      });

      article.addEventListener('mouseenter', function () {
        previewVideo.play().catch(function () {});
      });

      article.addEventListener('mouseleave', function () {
        previewVideo.pause();
      });

      thumbnail.appendChild(previewVideo);
    }

    var overlay = document.createElement('div');
    overlay.className = 'project__overlay';
    overlay.innerHTML = '<svg width="40" height="40" viewBox="0 0 48 48" fill="none"><path d="M20 14L34 24L20 34V14Z" fill="#F2F0EA"/></svg>';
    thumbnail.appendChild(overlay);

    if (project.duration) {
      var duration = document.createElement('div');
      duration.className = 'project__duration';
      duration.textContent = project.duration;
      thumbnail.appendChild(duration);
    }

    var info = document.createElement('div');
    info.className = 'project__info';

    var category = document.createElement('span');
    category.className = 'project__category';
    category.textContent = project.category;

    var title = document.createElement('h3');
    title.className = 'project__title';
    title.textContent = project.title;

    var desc = document.createElement('p');
    desc.className = 'project__description';
    desc.textContent = project.description;

    info.appendChild(category);
    info.appendChild(title);
    info.appendChild(desc);

    article.appendChild(thumbnail);
    article.appendChild(info);

    article.addEventListener('click', function () {
      openModal(project.id);
    });

    article.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(project.id);
      }
    });

    return article;
  }

  function renderWorkGrid() {
    if (!workGrid) return;
    workGrid.innerHTML = '';

    FEATURED_VIDEOS.slice(0, 3).forEach(function (project, index) {
      workGrid.appendChild(createProjectCard(project, index));
    });
  }

  /* ---------- MOBILE MENU ---------- */
  function toggleMenu() {
    var isOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open');
    menuToggle.classList.toggle('active');
    document.body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
  }

  menuToggle.addEventListener('click', toggleMenu);

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mobileMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  /* ---------- VIDEO MODAL ---------- */
  function openModal(projectId) {
    var project = FEATURED_VIDEOS.find(function (p) { return p.id === projectId; });
    if (!project) return;

    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalDescription.textContent = project.description;

    modalVideo.innerHTML = '';
    modalVideo.classList.toggle('modal__video--landscape', project.aspect === '16:9');

    if (project.videoUrl) {
      modalVideo.appendChild(buildEmbedElement(project.videoUrl, true));
    } else {
      var placeholder = document.createElement('div');
      placeholder.className = 'modal__video-placeholder';
      placeholder.innerHTML = '<p>Video placeholder</p><p style="margin-top:8px;color:var(--text-muted);">Add your video file or link to FEATURED_VIDEOS in js/main.js</p>';
      modalVideo.appendChild(placeholder);
    }

    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    setTimeout(function () {
      modalVideo.innerHTML = '';
    }, 250);
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

  /* ---------- SMOOTH SCROLL FOR NAV LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = header.offsetHeight;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------- INIT ---------- */
  renderHeroVideo();
  renderWorkGrid();

})();
