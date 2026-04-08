const likeIcon = document.getElementById("likeIcon");
const likeCount = document.getElementById("likeCount");
const chatIcon = document.getElementById("chatIcon");
const bookmarkIcon = document.getElementById("bookmarkIcon");
const commentBox = document.getElementById("commentBox");
const savedText = document.getElementById("savedText");

let liked = false;
let saved = false;
let count = 2500;

function toggleLike() {
    liked = !liked;

    if (liked) {
        likeIcon.classList.replace("bi-heart", "bi-heart-fill");
        likeIcon.classList.add("liked");
        count++;
    } else {
        likeIcon.classList.replace("bi-heart-fill", "bi-heart");
        likeIcon.classList.remove("liked");
        count--;
    }
    likeCount.textContent = count;
}
likeIcon.addEventListener("click", toggleLike);

chatIcon.addEventListener("click", () => {
    commentBox.classList.toggle("d-none");
});

bookmarkIcon.addEventListener("click", () => {
    saved = !saved;

    if (saved) {
        savedText.classList.remove("d-none");
        bookmarkIcon.classList.replace("bi-bookmark", "bi-bookmark-fill");
    } else {
        savedText.classList.add("d-none");
        bookmarkIcon.classList.replace("bi-bookmark-fill", "bi-bookmark");
    }
});
