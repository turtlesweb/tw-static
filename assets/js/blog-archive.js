// Blog Archive Interactive Filtering System
document.addEventListener('DOMContentLoaded', () => {
    const articles = [
        {
            id: 1,
            title: "How AEO (Answer Engine Optimization) is replacing traditional SEO",
            category: "SEO",
            tags: ["AEO", "B2B"],
            date: "July 12, 2026",
            desc: "With AI overviews taking over search results, optimizing for direct answers is no longer optional.",
            img: "https://kit.turtlesweb.com/wp-content/uploads/2026/02/Kit-Placeholder-1080x-690.png",
            slug: "how-aeo-is-replacing-traditional-seo"
        },
        {
            id: 2,
            title: "Why Core Web Vitals are the ultimate metric for your 2026 rebuild",
            category: "Web Dev",
            tags: ["CoreWebVitals", "UX"],
            date: "June 28, 2026",
            desc: "Speed isn't just about user experience anymore; it's the foundation of high-converting digital assets.",
            img: "https://kit.turtlesweb.com/wp-content/uploads/2026/02/Kitstarter_full_screen-Thumb.png",
            slug: "why-core-web-vitals-are-the-ultimate-metric"
        },
        {
            id: 3,
            title: "Implementing the 80/20 rule in your agency's CRM workflows",
            category: "AI",
            tags: ["Workflows"],
            date: "June 15, 2026",
            desc: "Stop doing manual follow-ups. Here is how custom automation can handle the heavy lifting for your sales team.",
            img: "https://kit.turtlesweb.com/wp-content/uploads/2026/02/Placeholder-Landscape.png",
            slug: "implementing-80-20-rule-in-crm-workflows"
        },
        {
            id: 4,
            title: "Designing for High-Yield Conversions in B2B SaaS Assets",
            category: "Web Dev",
            tags: ["SaaS", "UX"],
            date: "May 19, 2026",
            desc: "Slick, minimal user interfaces built specifically to drop bounce rates and streamline standard user acquisition.",
            img: "https://kit.turtlesweb.com/wp-content/uploads/2026/02/Kit-Placeholder-X2-1280x800-1.png",
            slug: "designing-for-high-yield-conversions-b2b-saas"
        },
        {
            id: 5,
            title: "Maximizing Compound Authority Without Purchasing Inauthentic Backlinks",
            category: "SEO",
            tags: ["B2B"],
            date: "April 03, 2026",
            desc: "Deep-dive architecture setups designed to build organic, reliable domain power across months of scaled content campaigns.",
            img: "https://kit.turtlesweb.com/wp-content/uploads/2026/02/Kits-Placeholder-1440-x-800-scaled.png",
            slug: "maximizing-compound-authority-without-fake-backlinks"
        },
        {
            id: 6,
            title: "Establishing Clear Positioning Frameworks in Stagnant Sectors",
            category: "Branding",
            tags: ["SaaS", "B2B"],
            date: "March 11, 2026",
            desc: "B2B brands don't need to feel clinical. How to target premium identities to build unmatched client trust.",
            img: "https://kit.turtlesweb.com/wp-content/uploads/2026/02/Kit-Placeholder-1920x1200-1-scaled-1.png",
            slug: "establishing-clear-positioning-frameworks"
        }
    ];

    let selectedCategory = "all";
    let selectedTags = [];
    let searchQuery = "";
    let searchDebounceTimeout = null;

    const gridEl = document.getElementById("blogs-archive-grid");
    const spinnerEl = document.getElementById("grid-spinner");
    const emptyStateEl = document.getElementById("empty-state");
    const resultsCountEl = document.getElementById("results-count");
    const clearBtn = document.getElementById("clear-filters");
    const searchInput = document.getElementById("search-input");
    const categoryContainer = document.getElementById("category-container");
    const tagContainer = document.getElementById("tag-container");

    if (!gridEl) return;

    renderArticles(articles);
    if (categoryContainer) setupCategoryListeners();
    if (tagContainer) setupTagListeners();
    if (searchInput) setupSearchListener();
    if (clearBtn) setupClearButtonListener();

    function setupCategoryListeners() {
        categoryContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".pill-btn");
            if (!btn) return;
            categoryContainer.querySelectorAll(".pill-btn").forEach(el => el.classList.remove("active"));
            btn.classList.add("active");
            selectedCategory = btn.dataset.category;
            triggerAjaxUpdate();
        });
    }

    function setupTagListeners() {
        tagContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".tag-btn");
            if (!btn) return;
            const tag = btn.dataset.tag;
            if (selectedTags.includes(tag)) {
                selectedTags = selectedTags.filter(t => t !== tag);
                btn.classList.remove("active");
            } else {
                selectedTags.push(tag);
                btn.classList.add("active");
            }
            triggerAjaxUpdate();
        });
    }

    function setupSearchListener() {
        searchInput.addEventListener("input", (e) => {
            clearTimeout(searchDebounceTimeout);
            searchQuery = e.target.value.trim().toLowerCase();
            searchDebounceTimeout = setTimeout(() => {
                triggerAjaxUpdate();
            }, 250);
        });
    }

    function setupClearButtonListener() {
        clearBtn.addEventListener("click", () => {
            selectedCategory = "all";
            selectedTags = [];
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            if (categoryContainer) {
                categoryContainer.querySelectorAll(".pill-btn").forEach(el => {
                    el.classList.remove("active");
                    if (el.dataset.category === "all") el.classList.add("active");
                });
            }
            if (tagContainer) {
                tagContainer.querySelectorAll(".tag-btn").forEach(el => el.classList.remove("active"));
            }
            triggerAjaxUpdate();
        });
    }

    function triggerAjaxUpdate() {
        gridEl.classList.add("loading");
        if (spinnerEl) spinnerEl.style.display = "block";
        if (emptyStateEl) emptyStateEl.style.display = "none";

        if (clearBtn) {
            clearBtn.style.display = (selectedCategory !== "all" || selectedTags.length > 0 || searchQuery !== "") ? "inline-block" : "none";
        }

        setTimeout(() => {
            const filtered = articles.filter(article => {
                const categoryMatches = (selectedCategory === "all" || article.category === selectedCategory);
                const tagsMatch = selectedTags.length === 0 || selectedTags.every(t => article.tags.includes(t));
                const searchMatches = searchQuery === "" || 
                    article.title.toLowerCase().includes(searchQuery) ||
                    article.desc.toLowerCase().includes(searchQuery) ||
                    article.category.toLowerCase().includes(searchQuery);

                return categoryMatches && tagsMatch && searchMatches;
            });

            renderArticles(filtered);
            gridEl.classList.remove("loading");
            if (spinnerEl) spinnerEl.style.display = "none";
        }, 300);
    }

    function renderArticles(list) {
        gridEl.innerHTML = "";
        if (resultsCountEl) {
            resultsCountEl.textContent = `Showing ${list.length} article${list.length !== 1 ? 's' : ''}`;
        }

        if (list.length === 0) {
            if (emptyStateEl) emptyStateEl.style.display = "block";
            return;
        }

        if (emptyStateEl) emptyStateEl.style.display = "none";

        list.forEach(item => {
            const card = document.createElement("a");
            card.href = item.slug === "how-aeo-is-replacing-traditional-seo" ? `/blog/${item.slug}/` : "#";
            card.className = "blog-card";
            card.innerHTML = `
                <div class="blog-img-wrapper">
                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                </div>
                <div class="blog-meta-wrapper">
                    <span class="blog-tag">${item.category}</span>
                    <span class="blog-date">${item.date}</span>
                </div>
                <h3 class="blog-title">${item.title}</h3>
                <p class="blog-desc">${item.desc}</p>
            `;
            gridEl.appendChild(card);
        });
    }
});
