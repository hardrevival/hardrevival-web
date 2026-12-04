document.addEventListener('DOMContentLoaded', function() {
    const countEl = document.getElementById('onlineCountFloat');
    const dotEl = document.querySelector('.discord-float-status .status-dot');
    const serverId = '1496801013212909588';

    // Card red fill starts at the mouse position
    document.querySelectorAll('.feature-card').forEach(function(card) {
        card.addEventListener('mouseenter', function(e) {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
            card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
        });
        card.addEventListener('mouseleave', function(e) {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
            card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
        });
    });

    // Red center of the background follows the mouse (stays centered without a mouse)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.addEventListener('mousemove', function(e) {
            document.body.style.setProperty('--mx', (e.clientX / window.innerWidth * 100) + '%');
            document.body.style.setProperty('--my', (e.clientY / window.innerHeight * 100) + '%');
        });
    }

    if (dotEl) dotEl.classList.add('loading');

    fetch(`https://discord.com/api/guilds/${serverId}/widget.json`)
        .then(res => res.json())
        .then(data => {
            const online = data.presence_count || 0;
            if (dotEl) dotEl.classList.remove('loading');
            let cur = 0;
            const step = Math.ceil(online / 40);
            const iv = setInterval(() => {
                cur += step;
                if (cur >= online) { cur = online; clearInterval(iv); }
                countEl.textContent = cur;
            }, 30);
        })
        .catch(() => {
            if (dotEl) { dotEl.classList.remove('loading'); dotEl.classList.add('error'); }
            countEl.textContent = '?';
        });
});
