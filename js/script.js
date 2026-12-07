const profileImage = document.querySelector(".home__photo");
const photoPlaceholder = document.querySelector(".home__photo-placeholder");

const setImageFallback = (image, placeholder) => {
    const showPlaceholder = () => {
        image.hidden = true;
        placeholder.hidden = false;
    };

    image.addEventListener("error", showPlaceholder);

    if (image.complete && image.naturalWidth === 0) {
        showPlaceholder();
    }
};

if (profileImage && photoPlaceholder) {
    setImageFallback(profileImage, photoPlaceholder);
}

document.querySelectorAll(".project__preview").forEach((preview) => {
    const image = preview.querySelector(".project__image");
    const placeholder = preview.querySelector(".project__image-placeholder");

    if (image && placeholder) {
        setImageFallback(image, placeholder);
    }
});