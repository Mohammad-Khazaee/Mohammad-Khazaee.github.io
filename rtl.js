document.addEventListener("DOMContentLoaded", function () {

    const text = document.querySelector(".md-content__inner");

    if (!text) return;

    const content = text.innerText;

    const persianRegex = /[\u0600-\u06FF]/;

    if (persianRegex.test(content)) {
        document.documentElement.setAttribute("dir", "rtl");
        document.documentElement.setAttribute("lang", "fa");
    } else {
        document.documentElement.setAttribute("dir", "ltr");
        document.documentElement.setAttribute("lang", "en");
    }

});