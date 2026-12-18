
const photo = document.getElementById("photo");
const preview = document.getElementById("preview");
const status = document.getElementById("status");

photo.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
        status.innerText = "फोटो सफलतापूर्वक अपलोड हुई!";
    }
});

function startTryOn() {
    if (!photo.files.length) {
        alert("पहले फोटो अपलोड करें!");
        return;
    }

    const outfit = document.getElementById("outfit").value;

    status.innerText =
        "आपका चुना हुआ आउटफिट: " + outfit +
        ". AI इंजन कनेक्ट करना बाकी है।";
}
