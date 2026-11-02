document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const supported = typeof HTMLDialogElement === 'function';

    function wireClose(dialog, onClose) {
        const closeBtn = dialog.querySelector('.video-dialog-close');
        if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', onClose);
    }

    const videoDialog = document.getElementById('videoDialog');
    const videoTriggers = document.querySelectorAll('[data-video]');
    if (videoDialog && videoTriggers.length) {
        const video = videoDialog.querySelector('video');
        let opener = null;

        videoTriggers.forEach((btn) => {
            btn.addEventListener('click', () => {
                if (!supported) {
                    window.location.href = btn.dataset.video;
                    return;
                }
                opener = btn;
                video.poster = btn.dataset.poster || '';
                video.src = btn.dataset.video;
                videoDialog.setAttribute('aria-label', btn.getAttribute('aria-label') || '');
                videoDialog.showModal();
                video.play().catch(() => {});
            });
        });

        wireClose(videoDialog, () => {
            video.pause();
            video.removeAttribute('src');
            video.load();
            if (opener) opener.focus();
        });
    }

    const wired = new Set();
    document.querySelectorAll('[data-dialog]').forEach((btn) => {
        const dialog = document.getElementById(btn.dataset.dialog);
        if (!dialog) return;
        if (!supported) {
            btn.hidden = btn.classList.contains('lecturer-more');
            return;
        }
        btn.addEventListener('click', () => {
            dialog.opener = btn;
            dialog.showModal();
            dialog.scrollTop = 0;
        });
        if (!wired.has(dialog)) {
            wired.add(dialog);
            wireClose(dialog, () => {
                if (dialog.opener) dialog.opener.focus();
            });
        }
    });
});
