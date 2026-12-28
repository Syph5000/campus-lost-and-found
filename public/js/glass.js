(() => {
    const entrance = document.querySelector('.welcome');
    if (entrance) {
        const panel = entrance.querySelector('.welcome-access > div');
        const motion = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
        let frame;
        function reset() {
            cancelAnimationFrame(frame);
            for (const key of ['--dx', '--dy']) entrance.style.removeProperty(key);
            for (const key of ['--light-x', '--light-y']) panel.style.removeProperty(key);
        }
        entrance.addEventListener('pointermove', ({clientX, clientY}) => {
            if (!motion.matches) return;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = panel.getBoundingClientRect();
                entrance.style.setProperty('--dx', (0.5 - clientX / innerWidth) * 14 + 'px');
                entrance.style.setProperty('--dy', (0.5 - clientY / innerHeight) * 10 + 'px');
                panel.style.setProperty('--light-x', clientX - rect.left + 'px');
                panel.style.setProperty('--light-y', clientY - rect.top + 'px');
            });
        });
        motion.addEventListener('change', reset);
        entrance.addEventListener('pointerleave', reset);
    }

    const directory = document.querySelector('.directory');
    if (!directory) return;
    const form = directory.querySelector('.search-form');
    const input = form.elements.search;
    const results = directory.querySelector('.live-results');
    let timer, request;
    function cancel() {
        clearTimeout(timer);
        request?.abort();
        directory.removeAttribute('aria-busy');
    }
    input.addEventListener('input', () => {
        cancel();
        const url = new URL(form.action);
        url.search = new URLSearchParams(new FormData(form));
        for (const link of directory.querySelectorAll('.chip')) {
            const target = new URL(link.href);
            if (input.value) target.searchParams.set('search', input.value);
            else target.searchParams.delete('search');
            link.href = target.href;
        }
        timer = setTimeout(async () => {
            request = new AbortController();
            const { signal } = request;
            directory.setAttribute('aria-busy', 'true');
            try {
                const response = await fetch(url, {signal});
                if (!response.ok) throw Error();
                const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
                const next = doc.querySelector('.live-results');
                if (signal.aborted) return;
                if (!next) throw Error();
                results.replaceChildren(...next.children);
                history.replaceState(history.state, '', url);
            } catch {
                if (!signal.aborted) results.textContent = 'Live search unavailable. Press Search to try again.';
            } finally {
                if (!signal.aborted) directory.removeAttribute('aria-busy');
            }
        }, 300);
    });
    form.addEventListener('submit', cancel);
    window.addEventListener('pagehide', cancel);
})();
