console.log("Signup frontend javascript file");

$(function () {
    $(".file-box .upload-hidden").on("change", function () {
        const file = this.files[0];
        const validImageType = ["image/jpg", "image/jpeg", "image/png"];

        if (!file || !validImageType.includes(file.type)) {
            if (file) alert("Please insert only jpeg, jpg and png!");
            this.value = "";
            $(".upload-name").val("No image selected");
            $(".upload-img-frame").attr("src", "/img/default.jpeg");
            return;
        }

        $(".upload-name").val(file.name);
        const reader = new FileReader();
        reader.onload = function () {
            $(".upload-img-frame").attr("src", reader.result);
        };
        reader.readAsDataURL(file);
    });
});

function validateSignupForm() {
    const memberNick = $(".member-nick").val().trim();
    const memberPhone = $(".member-phone").val().trim();
    const memberPassword = $(".member-password").val();
    const confirmPassword = $(".confirm-password").val();

    if (!memberNick || !memberPhone || !memberPassword || !confirmPassword) {
        alert("Please insert all required inputs!");
        return false;
    }

    if (memberPassword !== confirmPassword) {
        alert("Password differs, please check!");
        return false;
    }

    if (!$(".member-image").get(0).files.length) {
        alert("Please insert admin image!");
        return false;
    }

    return true;
}
