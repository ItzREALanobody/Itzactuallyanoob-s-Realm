
(() => {
    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) return;

    // 文章内容区块
    const blocks = document.querySelectorAll(
        '.article-content > p, ' +
        '.article-content > h2, ' +
        '.article-content > h3, ' +
        '.article-content > h4, ' +
        '.article-content > ul, ' +
        '.article-content > ol, ' +
        '.article-content > blockquote, ' +
        '.article-content > pre, ' +
        '.article-content > table, ' +
        '.article-content > figure, ' +
        '.article-content > hr'
    );

    // 避免包含图片的区块与图片动画互相干扰
    const revealBlocks = [...blocks].filter(
        element => !element.querySelector('img')
    );

    // 图片独立处理
    const images = document.querySelectorAll(
        '.article-content img, main article img'
    );

    revealBlocks.forEach((element, index) => {
        element.classList.add('reveal-block');

        // 轻微错开动画，最多延迟 240ms
        element.style.setProperty(
            '--reveal-delay',
            `${Math.min(index % 4, 3) * 60}ms`
        );
    });

    images.forEach(image => {
        image.classList.add('reveal-image');
    });

    // 所有元素准备完毕后再启用隐藏状态
    document.documentElement.classList.add('motion-ready');

    // 滚动观察
    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08,
            rootMargin: '0px 0px -35px 0px'
        }
    );

    document.querySelectorAll(
        '.reveal-block, .reveal-image'
    ).forEach(element => {
        observer.observe(element);
    });

})();
