const base = "http://127.0.0.1:8080";

async function main() {
    const root = await fetch(base + "/", { redirect: "manual" });
    console.log("GET /", root.status, root.headers.get("location"));

    const cssText = await (await fetch(base + "/css/style.css")).text();
    console.log("CSS", cssText.includes(".listing-card"));

    const jsText = await (await fetch(base + "/js/script.js")).text();
    console.log("JS", jsText.includes("needs-validation"));

    const indexHtml = await (await fetch(base + "/listings")).text();
    console.log(
        "INDEX",
        indexHtml.includes("All Listings"),
        indexHtml.includes("fa-compass"),
        indexHtml.includes("/ night")
    );

    const id = indexHtml.match(/\/listings\/([a-f0-9]{24})/)[1];
    const showHtml = await (await fetch(base + "/listings/" + id)).text();
    console.log(
        "SHOW",
        showHtml.includes("Edit Listing"),
        showHtml.includes("Delete Listing"),
        showHtml.includes("_method=DELETE")
    );

    const editHtml = await (await fetch(base + "/listings/" + id + "/edit")).text();
    console.log(
        "EDIT",
        editHtml.includes("listing[image][url]"),
        editHtml.includes("Update Listing"),
        editHtml.includes('name="listing[title]"')
    );

    const privacy = await fetch(base + "/privacy");
    const terms = await fetch(base + "/terms");
    console.log("LEGAL", privacy.status, terms.status);

    const body = new URLSearchParams();
    body.set("listing[title]", "Frontend Test Stay");
    body.set("listing[description]", "A temporary listing created to verify the form.");
    body.set(
        "listing[image][url]",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60"
    );
    body.set("listing[price]", "2499");
    body.set("listing[country]", "India");
    body.set("listing[location]", "Jaipur, Rajasthan");

    const created = await fetch(base + "/listings", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body,
        redirect: "manual",
    });
    console.log("CREATE", created.status, created.headers.get("location"));

    const index2 = await (await fetch(base + "/listings")).text();
    console.log("INDEX HAS NEW", index2.includes("Frontend Test Stay"));
    const before = index2.split("Frontend Test Stay")[0];
    const ids = [...before.matchAll(/\/listings\/([a-f0-9]{24})/g)];
    const newId = ids[ids.length - 1][1];
    console.log("NEW ID", newId);

    const showNew = await (await fetch(base + "/listings/" + newId)).text();
    console.log(
        "SHOW NEW",
        showNew.includes("Jaipur, Rajasthan"),
        showNew.includes("2,499"),
        showNew.includes("photo-1501785888041")
    );

    const update = new URLSearchParams();
    update.set("listing[title]", "Frontend Test Stay Updated");
    update.set("listing[description]", "Updated description for the stay.");
    update.set(
        "listing[image][url]",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60"
    );
    update.set("listing[price]", "3100");
    update.set("listing[country]", "India");
    update.set("listing[location]", "Udaipur, Rajasthan");

    const put = await fetch(base + "/listings/" + newId + "?_method=PUT", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: update,
        redirect: "manual",
    });
    console.log("UPDATE", put.status, put.headers.get("location"));

    const showUp = await (await fetch(base + "/listings/" + newId)).text();
    console.log(
        "SHOW UPDATED",
        showUp.includes("Frontend Test Stay Updated"),
        showUp.includes("Udaipur"),
        showUp.includes("3,100"),
        showUp.includes("photo-1566073771259")
    );

    const del = await fetch(base + "/listings/" + newId + "?_method=DELETE", {
        method: "POST",
        redirect: "manual",
    });
    console.log("DELETE", del.status, del.headers.get("location"));

    const gone = await fetch(base + "/listings/" + newId);
    const goneHtml = await gone.text();
    console.log("AFTER DELETE", gone.status, goneHtml.includes("Frontend Test Stay Updated"));
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
