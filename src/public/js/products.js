console.log("Products frontend javascript file");

$(function () {
    function updateStorageVisibility() {
        const collection = $(".product-collection").val();
        const hasStorage = collection === "PHONE" || collection === "TABLET";

        $("#product-storage").toggle(hasStorage);
        $(".product-storage").prop("disabled", !hasStorage);
    }

    $(".product-collection").on("change", updateStorageVisibility);
    updateStorageVisibility();

    $("#process-btn").on("click", function () {
        $(".dish-container").stop(true, true).slideDown(300);
        $(this).attr("aria-expanded", "true").hide();
        $("#product-name").trigger("focus");
    });

    $("#cancel-btn").on("click", () => {
        $(".dish-container").stop(true, true).slideUp(240);
        $("#process-btn").attr("aria-expanded", "false").show().trigger("focus");
    });

    $(".new-product-status").each(function () {
        $(this).data("previousStatus", this.value);
    }).on("change", async function () {
        const select = $(this);
        const id = this.id;
        const productStatus = this.value;
        const previousStatus = select.data("previousStatus");

        select.prop("disabled", true);

        try {
            const response = await axios.post(`/admin/product/${id}`, {
                productStatus,
            });

            if (!response.data.data) {
                throw new Error("Product update failed");
            }

            select.data("previousStatus", productStatus);
            $("#active-product-count").text(
                $('.new-product-status').filter(function () {
                    return $(this).data("previousStatus") === "PROCESS";
                }).length
            );
            $("#paused-product-count").text(
                $('.new-product-status').filter(function () {
                    return $(this).data("previousStatus") === "PAUSE";
                }).length
            );
            select.blur();
        } catch (err) {
            console.log(err);
            select.val(previousStatus);
            alert("Product update failed!");
        } finally {
            select.prop("disabled", false);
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
        (productCollection === "PHONE" || productCollection === "TABLET") &&
        !productStorage
    ) {
        alert("Please select product storage!");
        return false;
    }

    return true;
}

function previewFileHandler(input, order) {
    const file = input.files[0];
    const image = $(`#image-section-${order}`);
    const box = $(input).closest(".upload-img-box");
    const validImageType = ["image/jpg", "image/jpeg", "image/png"];

    if (!file || !validImageType.includes(file.type)) {
        if (file) alert("Please insert only jpeg, jpg and png!");
        input.value = "";
        image.attr("src", "/img/upload.svg");
        box.removeClass("has-image");
        return;
    }

    const reader = new FileReader();
    reader.onload = function () {
        image.attr("src", reader.result);
        box.addClass("has-image");
    };
    reader.readAsDataURL(file);
}
