fetch("http://127.0.0.1:8080/listings")
    .then((response) => response.text())
    .then((html) => {
        const match = html.match(/href="\/listings\/([a-f0-9]{24})"/);
        const start = html.indexOf("Cozy Beachfront");
        console.log(match[1]);
        console.log(html.slice(start - 200, start + 40).replace(/\s+/g, " "));
    });
