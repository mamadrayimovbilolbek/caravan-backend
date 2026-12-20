console.log("Products frontend javascript file");

$(function () {
    function updateStorageVisibility() {
        const selectedValue = $(".product-collection").val();

        const hasStorage =
            selectedValue === "PHONE" ||
            selectedValue === "TABLET";

        $("#product-storage").toggle(hasStorage);
        $(".product-storage").prop("disabled", !hasStorage);
    }

    $(".product-collection").on("change", updateStorageVisibility);

    updateStorageVisibility();

    $("#process-btn").on("click", () => {
        $(".dish-container").slideDown(500);
        $("#process-btn").hide();
    });

    $("#cancel-btn").on("click", () => {
        $(".dish-container").slideUp(300);
        $("#process-btn").show();
    });

    $(".new-product-status").on("change", async function (e) {
        const id = e.target.id;
        const productStatus = $(this).val();

        try {
            const response = await axios.post(`/admin/product/${id}`, {
                productStatus: productStatus,
            });

            console.log("response:", response);

            const result = response.data;

            if (result.data) {
                $(this).blur();
            } else {
                alert("Product update failed!");
            }
        } catch (err) {
            console.log(err);
            alert("Product update failed!");
        }
    });
});

function validateForm() {
    const productName = $(".product-name").val().trim();
    const productBrand = $(".product-brand").val().trim();
    const productPrice = $(".product-price").val();
    const productLeftCount = $(".product-left-count").val();
    const productCollection = $(".product-collection").val();
    const productColor = $(".product-color").val();
    const productStorage = $(".product-storage").val();
    const productDesc = $(".product-desc").val().trim();
    const productStatus = $(".product-status").val();

    if (
        !productName ||
        !productBrand ||
        productPrice === "" ||
        productLeftCount === "" ||
        !productCollection ||
        !productColor ||
        !productDesc ||
        !productStatus
    ) {
        alert("Please insert all details!");
        return false;
    }

    if (
        !Number.isFinite(Number(productPrice)) ||
        Number(productPrice) < 0 ||
        Number(productLeftCount) < 0 ||
        !Number.isInteger(Number(productLeftCount))
    ) {
        alert("Please insert valid price and stock!");
        return false;
    }

    if (
        (productCollection === "PHONE" ||
            productCollection === "TABLET") &&
        !productStorage
    ) {
        alert("Please select product storage!");
        return false;
    }

    return true;
}

function previewFileHandler(input, order) {
    const file = input.files[0];

    if (!file) {
        $(`#image-section-${order}`).attr("src", "/img/upload.svg");
        return;
    }

    const validImageType = [
        "image/jpg",
        "image/jpeg",
        "image/png",
    ];

    if (!validImageType.includes(file.type)) {
        alert("Please insert only jpeg, jpg and png!");

        input.value = "";

        $(`#image-section-${order}`).attr("src", "/img/upload.svg");

        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        $(`#image-section-${order}`).attr("src", reader.result);
    };

    reader.readAsDataURL(file);
}