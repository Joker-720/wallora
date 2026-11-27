
const wallpapers = [
    {
        title: "Mountain Escape",
        category: "Nature",
        resolution: "4K",
        image: "images/mountain.jpg"
    },
    {
        title: "Luxury Supercar",
        category: "Cars",
        resolution: "4K",
        image: "images/car.jpg"
    },
    {
        title: "Space Galaxy",
        category: "Space",
        resolution: "HD",
        image: "images/space.jpg"
    },
    {
        title: "Forest Nature",
        category: "Nature",
        resolution: "4K",
        image: "images/forest.jpg"
    },
    {
        title: "Technology Setup",
        category: "Technology",
        resolution: "HD",
        image: "images/technology.jpg"
    },
    {
        title: "Green Mountain",
        category: "Nature",
        resolution: "4K",
        image: "images/green-mountain.jpg"
    }
];

const gallery = document.getElementById("wallpaperGallery");

const previewModal = document.getElementById("previewModal");
const previewImage = document.getElementById("previewImage");
const previewTitle = document.getElementById("previewTitle");
const previewCategory = document.getElementById("previewCategory");
const previewDownload = document.getElementById("previewDownload");

let selectedCategory = "All";
let selectedResolution = "All";

// Download function
async function downloadWallpaper(wallpaper) {
    try {
        const response = await fetch(wallpaper.image);

        if (!response.ok) {
            throw new Error("Image could not be loaded");
        }

        const blob = await response.blob();
        const temporaryURL = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = temporaryURL;
        link.download = wallpaper.title
            .toLowerCase()
            .replaceAll(" ", "-") + ".jpg";

        document.body.appendChild(link);
        link.click();
        link.remove();

        // Delay cleanup to allow the browser to start the download
        setTimeout(() => {
            URL.revokeObjectURL(temporaryURL);
        }, 2000);

    } catch (error) {
        console.error("Download error:", error);
        alert("Download failed. Please try again.");
    }
}

// Display wallpapers
function displayWallpapers(items) {
    gallery.innerHTML = "";

    if (items.length === 0) {
        gallery.innerHTML = "<p>No wallpapers found.</p>";
        return;
    }

    items.forEach(wallpaper => {
        const card = document.createElement("div");
        card.className = "wallpaper-card";

        const img = document.createElement("img");
        img.src = wallpaper.image;
        img.alt = wallpaper.title;
        img.loading = "lazy";

        img.addEventListener("click", () => {
            openPreview(wallpaper);
        });

        const info = document.createElement("div");
        info.className = "wallpaper-info";

        const title = document.createElement("h3");
        title.textContent = wallpaper.title;

        const details = document.createElement("p");
        details.textContent =
            wallpaper.category + " • " + wallpaper.resolution;

        const download = document.createElement("button");
        download.className = "download-btn";
        download.textContent = "⬇ Download Wallpaper";

        download.addEventListener("click", () => {
            downloadWallpaper(wallpaper);
        });

        info.append(title, details, download);
        card.append(img, info);

        gallery.appendChild(card);
    });
}

// Category filter
function setCategory(category) {
    selectedCategory = category;

    document.querySelectorAll(".category-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.textContent.trim() === category
        );
    });

    applyFilters();
}

// Compatibility with older category buttons
function filterCategory(category) {
    setCategory(category);
}

// Resolution filter
function setResolution(resolution) {
    selectedResolution = resolution;
    applyFilters();
}

// Search
function searchWallpapers() {
    applyFilters();
}

// Combined filters
function applyFilters() {
    const searchInput = document.getElementById("searchInput");

    const query = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filtered = wallpapers.filter(w => {
        const matchesCategory =
            selectedCategory === "All" ||
            w.category === selectedCategory;

        const matchesResolution =
            selectedResolution === "All" ||
            w.resolution === selectedResolution;

        const matchesSearch =
            w.title.toLowerCase().includes(query) ||
            w.category.toLowerCase().includes(query);

        return matchesCategory &&
               matchesResolution &&
               matchesSearch;
    });

    displayWallpapers(filtered);

    const count = document.getElementById("wallpaperCount");

    if (count) {
        count.textContent =
            `Showing ${filtered.length} of ${wallpapers.length} wallpapers`;
    }
}

// Reset filters
function resetFilters() {
    selectedCategory = "All";
    selectedResolution = "All";

    const searchInput = document.getElementById("searchInput");
    const resolutionFilter =
        document.getElementById("resolutionFilter");

    if (searchInput) searchInput.value = "";
    if (resolutionFilter) resolutionFilter.value = "All";

    document.querySelectorAll(".category-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.textContent.trim() === "All"
        );
    });

    applyFilters();
}

// Open wallpaper preview
function openPreview(wallpaper) {
    previewImage.src = wallpaper.image;
    previewImage.alt = wallpaper.title;

    previewTitle.textContent = wallpaper.title;

    previewCategory.textContent =
        wallpaper.category + " • " + wallpaper.resolution;

    previewDownload.textContent = "⬇ Download Wallpaper";

    // Remove old click handler
    previewDownload.onclick = null;

    // Add new download handler
    previewDownload.onclick = event => {
        event.preventDefault();
        downloadWallpaper(wallpaper);
    };

    previewModal.classList.add("active");
}

// Close preview
function closePreview() {
    previewModal.classList.remove("active");
}

document.getElementById("closePreview")
    .addEventListener("click", closePreview);

previewModal.addEventListener("click", event => {
    if (event.target === previewModal) {
        closePreview();
    }
});

// Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePreview();
    }
});

// Search using Enter
document.getElementById("searchInput")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchWallpapers();
        }
    });

// Initial display
applyFilters();
