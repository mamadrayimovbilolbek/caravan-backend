console.log("Users frontend javascript file");

$(function () {
    $(".member-status").each(function () {
        $(this).data("previousStatus", this.value);
    }).on("change", async function () {
        const select = $(this);
        const id = this.id;
        const memberStatus = this.value;
        const previousStatus = select.data("previousStatus");

        select.prop("disabled", true);

        try {
            const response = await axios.post("/admin/user/edit", {
                _id: id,
                memberStatus,
            });

            if (!response.data.data) {
                throw new Error("User update failed");
            }
            select.data("previousStatus", memberStatus);
            select.blur();
        } catch (err) {
            console.log(err);
            select.val(previousStatus);
            alert("User update failed!");
        } finally {
            select.prop("disabled", false);
        }
    });
});
