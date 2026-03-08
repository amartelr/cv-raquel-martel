document.addEventListener("DOMContentLoaded", () => {
    // Add an intersection observer to trigger progress bar animations when they scroll into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress');
                progressBars.forEach(bar => {
                    // Reset and animate
                    const width = bar.style.width;
                    bar.style.transform = 'scaleX(0)';
                    
                    setTimeout(() => {
                        bar.style.transform = 'scaleX(1)';
                    }, 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    const skillsSection = document.querySelector('.skills-list');
    if (skillsSection) {
        // Initially set transform scaleX(0)
        document.querySelectorAll('.progress').forEach(bar => {
            bar.style.transform = 'scaleX(0)';
        });
        observer.observe(skillsSection.parentElement);
    }
});
