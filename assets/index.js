
var selector = document.querySelector(".selector_box");
selector.addEventListener('click', () => {
    if (selector.classList.contains("selector_open")){
        selector.classList.remove("selector_open")
    }else{
        selector.classList.add("selector_open")
    }
})

document.querySelectorAll(".date_input").forEach((element) => {
    element.addEventListener('click', () => {
        document.querySelector(".date").classList.remove("error_shown")
    })
})

var sex = localStorage.getItem("plec") || "m";
var wybranyTekst = document.querySelector(".selected_text");

function pokazPlec() {
    var opcja = document.getElementById(sex);
    if (wybranyTekst && opcja) {
        wybranyTekst.textContent = opcja.textContent.trim();
    }
}

document.querySelectorAll(".selector_option").forEach((option) => {
    option.addEventListener('click', () => {
        sex = option.id;
        localStorage.setItem("plec", sex);
        pokazPlec();
    })
})

pokazPlec();

var upload = document.querySelector(".upload");
var KLUCZ = "zdjecie";

var imageInput = document.createElement("input");
imageInput.type = "file";
imageInput.accept = ".jpg,.jpeg,.png,.gif";

document.querySelectorAll(".input_holder").forEach((element) => {

    var input = element.querySelector(".input");
    input.addEventListener('click', () => {
        element.classList.remove("error_shown");
    })

});

function pokazZdjecie(url) {
    upload.classList.remove("error_shown", "upload_loading");
    upload.classList.add("upload_loaded");
    upload.setAttribute("selected", url);
    upload.querySelector(".upload_uploaded").src = url;
}

function pokazBlad(tekst) {
    upload.classList.remove("upload_loading");
    alert(tekst);
}

// wczytanie zapisanego zdjęcia po odświeżeniu strony
var zapisane = localStorage.getItem(KLUCZ);
if (zapisane) {
    pokazZdjecie(zapisane);
}

upload.addEventListener('click', () => {
    imageInput.click();
    upload.classList.remove("error_shown")
});

imageInput.addEventListener('change', () => {

    var file = imageInput.files[0];
    if (!file) return;

    upload.classList.remove("upload_loaded");
    upload.classList.add("upload_loading");
    upload.removeAttribute("selected");

    var img = new Image();
    var tmpUrl = URL.createObjectURL(file);

    img.onload = () => {
        // zmniejszenie zdjęcia, żeby zmieściło się w pamięci
        var max = 800;
        var skala = Math.min(1, max / Math.max(img.width, img.height));

        var canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * skala);
        canvas.height = Math.round(img.height * skala);

        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        var dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        URL.revokeObjectURL(tmpUrl);

        try {
            localStorage.setItem(KLUCZ, dataUrl);
        } catch (e) {
            pokazBlad("Nie udało się zapisać zdjęcia w przeglądarce");
            return;
        }

        pokazZdjecie(dataUrl);
    };

    img.onerror = () => {
        URL.revokeObjectURL(tmpUrl);
        pokazBlad("Nie udało się wczytać zdjęcia");
    };

    img.src = tmpUrl;
    imageInput.value = "";

});

document.querySelector(".go").addEventListener('click', () => {

    var empty = [];

    var params = new URLSearchParams();

    if (!upload.hasAttribute("selected")){
        empty.push(upload);
        upload.classList.add("error_shown")
    }

    var birthday = "";
    var dateEmpty = false;
    document.querySelectorAll(".date_input").forEach((element) => {
        birthday = birthday + "." + element.value
        if (isEmpty(element.value)){
            dateEmpty = true;
        }
    })

    birthday = birthday.substring(1);

    if (dateEmpty){
        var dateElement = document.querySelector(".date");
        dateElement.classList.add("error_shown");
        empty.push(dateElement);
    }else{
        params.set("birthday", birthday)
    }

    document.querySelectorAll(".input_holder").forEach((element) => {

        var input = element.querySelector(".input");

        if (isEmpty(input.value)){
            empty.push(element);
            element.classList.add("error_shown");
        }else{
            params.set(input.id, input.value)
        }

    })

    if (empty.length != 0){
        empty[0].scrollIntoView();
    }else{
        location.href = "card.html?" + params.toString();
    }
});

function isEmpty(value){

    let pattern = /^\s*$/
    return pattern.test(value);

}

function forwardToId(params){

    location.href = "id?" + params

}

var guide = document.querySelector(".guide_holder");
guide.addEventListener('click', () => {

    if (guide.classList.contains("unfolded")){
        guide.classList.remove("unfolded");
    }else{
        guide.classList.add("unfolded");
    }

})
