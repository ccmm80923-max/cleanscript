/* CleanScript interactive 3-tab preview (vanilla JS, zero dependencies) */
(function () {
  'use strict';

  function initDemoPanel(panel) {
    var tabs = Array.prototype.slice.call(panel.querySelectorAll('[role="tab"]'));
    var panes = Array.prototype.slice.call(panel.querySelectorAll('[role="tabpanel"]'));

    function activateTab(targetId) {
      tabs.forEach(function (tab) {
        var isSelected = tab.getAttribute('data-tab') === targetId;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.classList.toggle('active', isSelected);
        tab.tabIndex = isSelected ? 0 : -1;
      });
      panes.forEach(function (pane) {
        var isMatch = pane.getAttribute('data-pane') === targetId;
        pane.hidden = !isMatch;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-tab'));
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var dir = e.key === 'ArrowRight' ? 1 : -1;
          var next = tabs[(index + dir + tabs.length) % tabs.length];
          next.focus();
          activateTab(next.getAttribute('data-tab'));
        }
      });
    });

    // Transcript timestamp toggle inside Tab 1
    var tsToggle = panel.querySelector('[data-action="toggle-ts"]');
    var tsBody = panel.querySelector('[data-role="transcript-body"]');
    if (tsToggle && tsBody) {
      tsToggle.addEventListener('change', function () {
        tsBody.classList.toggle('hide-ts', !tsToggle.checked);
      });
    }

    // Comments Min Likes preset chips inside Tab 2
    var likeChips = Array.prototype.slice.call(panel.querySelectorAll('[data-min-likes]'));
    var commentCards = Array.prototype.slice.call(panel.querySelectorAll('[data-likes]'));
    var countLabel = panel.querySelector('[data-role="comment-count"]');
    if (likeChips.length && commentCards.length) {
      likeChips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var threshold = parseInt(chip.getAttribute('data-min-likes'), 10) || 0;
          likeChips.forEach(function (c) {
            c.classList.toggle('active', c === chip);
          });
          var visible = 0;
          commentCards.forEach(function (card) {
            var likes = parseInt(card.getAttribute('data-likes'), 10) || 0;
            var show = likes >= threshold;
            card.hidden = !show;
            if (show) visible += 1;
          });
          if (countLabel) {
            var tpl = countLabel.getAttribute('data-template') || '{shown} shown';
            countLabel.textContent = tpl.replace('{shown}', String(visible));
          }
        });
      });
    }
  }

  function initLangMenus() {
    var menus = Array.prototype.slice.call(document.querySelectorAll('.lang-menu'));
    if (!menus.length) return;
    document.addEventListener('click', function (e) {
      menus.forEach(function (menu) {
        if (menu.open && !menu.contains(e.target)) {
          menu.open = false;
        }
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        menus.forEach(function (menu) {
          if (menu.open) menu.open = false;
        });
      }
    });
  }

  function initVideoFacades() {
    var facades = Array.prototype.slice.call(document.querySelectorAll('[data-yt-facade]'));
    facades.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var videoId = btn.getAttribute('data-yt-facade');
        var title = btn.getAttribute('data-yt-title') || 'CleanScript Official Demo Video';
        var stage = btn.closest('[data-yt-stage]');
        if (!videoId || !stage) return;
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0';
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        stage.innerHTML = '';
        stage.appendChild(iframe);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var panels = document.querySelectorAll('[data-demo-panel]');
    for (var i = 0; i < panels.length; i++) {
      initDemoPanel(panels[i]);
    }
    initLangMenus();
    initVideoFacades();
  });
})();
