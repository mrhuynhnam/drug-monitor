let url = "localhost:3000"; // so it works locally

$("table").rtResponsiveTables(); // for the responsive tables plugin

// Form add drug
$("#add_drug").submit(function(event) {
    alert($("#name").val() + " sent successfully!");
});

// Form update drug
$("#update_drug").submit(function(event) {
    event.preventDefault();

    var unindexed_array = $(this).serializeArray(); // grab data from form
    var data = {};

    $.map(unindexed_array, function(n) {
        data[n['name']] = n['value'];
    });

    var request = {
        "url": `http://${url}/api/drugs/${data.id}`,
        "method": "PUT",
        "data": data
    };

    $.ajax(request).done(function(response) {
        alert(data.name + " Updated Successfully!");
        window.location.href = "/manage";
    }).fail(function(err) {
        alert("Error updating drug! Status: " + err.status + " - " + err.responseText);
    });
});

// Delete drug
if (window.location.pathname === "/manage") {
    const $ondelete = $("table tbody td a.delete");
    $ondelete.click(function() {
        let id = $(this).attr("data-id");

        let request = {
            "url": `http://${url}/api/drugs/${id}`,
            "method": "DELETE"
        };

        if (confirm("Do you really want to delete this drug?")) {
            $.ajax(request).done(function(response) {
                alert("Drug deleted Successfully!");
                location.reload();
            }).fail(function(err) {
                alert("Error deleting drug! Status: " + err.status + " - " + err.responseText);
            });
        }
    });
}

// Purchase drugs
if (window.location.pathname === "/purchase") {
    $("#drug_days").submit(function(event) {
        event.preventDefault();
        const days = +$("#days").val();

        $("#purchase_table tbody tr").each(function() {
            const perDay = parseInt($(this).data("perday"));
            const card = parseInt($(this).data("card"));
            const pack = parseInt($(this).data("pack"));

            const pills = days * perDay;
            const cardsToBuy = Math.ceil(pills / card);
            const packsToBuy = Math.ceil(pills / pack);

            $(this).find(".cards").text(`${cardsToBuy} (${pack/card} cards per pack)`);
            $(this).find(".packs").text(packsToBuy);

            $(this).find(".purchase-btn").data("qty", packsToBuy);
        });
    });

    $(document).on("click", ".purchase-btn", function(event) {
        event.preventDefault();

        const id = $(this).closest("tr").data("id");
        const quantity = $(this).data("qty");

        if (!id) {
            alert("Error: Drug ID is missing!");
            return;
        }

        $.ajax({
            url: `/api/drugs/${id}/purchase`,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify({ quantity: quantity }),
            success: function(response) {
                alert(response.message + "\nRemaining stock: " + response.remaining);
                location.reload();
            },
            error: function(xhr) {
                alert("Error purchasing drug! Status: " + xhr.status + " - " + xhr.responseText);
            }
        });
    });
}

// Global JS error handling
window.onerror = function(message, source, lineno, colno, error) {
    console.error("Error caught:", message, "at", source + ":" + lineno);
    window.location.href = "/error";
};

window.onunhandledrejection = function(event) {
    console.error("Unhandled promise rejection:", event.reason);
    window.location.href = "/error";
};

$(document).ajaxError(function(event, jqxhr, settings, thrownError) {
    console.error("AJAX Error:", thrownError, "on", settings.url);
    window.location.href = "/error";
});