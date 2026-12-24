const params = new URLSearchParams(window.location.search);
const slug = params.get("c");

const country = countries.find(function (c) {
    return c.slug === slug;
});

function pickEntry(rule, code) {
    const groups = rule.groups || {};

    for (const name in groups) {
        if (groups[name].includes(code) && rule.byGroup && rule.byGroup[name]) {
            return rule.byGroup[name];
        }
    }
    return rule.default;
}

function renderEntry(entry) {
    let html = "";

    entry.sections.forEach(function (s) {
        html += `<h4>${s.title}</h4>`;
        if (s.text) {
            html += `<p>${s.text}</p>`;
        }
        if (s.list) {
            html += "<ul>" + s.list.map(function (item) {
                return `<li>${item}</li>`;
            }).join("") + "</ul>";
        }
    });

    if (entry.link) {
        html += `<h4>Official page</h4?<p><a href="${entry.link}">${entry.link}</a></p>`;
    } 
    html += `<p class="checked">Checked on: ${entry.checked || "not yet"}</p>`;
    if (!entry.verified) {
        html += `<p class="notice">Draft: not yet checked by a second person.</p>`;
    }
    return html;
}

function showRequirements() {
    const rule = requirements[country.slug];
    const code = localStorage.getItem("nationality");

    document.querySelectorAll("[data-purpose]").forEach(function (el) {
        const purposeRule = rule && rule;e[el.dataset.purpose];

        if (!purposeRule) {
            el.innerHTML = "<p>Not added yet. Please check the country's official government website.</p>";
            return;
        }
        if (!code) {
            el.innerHTML = "<p>Choose your nationality (top right) to see what applies to you.</p>";
            return;
        }
        el.innerHTML = renderEntry(pickEntry(purposeRule, code));
    });
}


if (!country) {
    document.querySelector("main").innerHTML = `
    <h2>Country not found</h2>
    <p>We couldn't find that country. <a href="countries.html">Back to all countries</a></p>`;
} else {
    document.title = `${country.name} - Atlas`;

    document.querySelectorAll(".country-name").forEach(function (el) {
        el.textContent = country.name;
    });

    const info = facts[country.code] || {};

    document.querySelectorAll("[data-fact]").forEach(function (el) {
        const value = info[el.dataset.fact];
        if (value) {
            el.textContent = value;
        }
    });

    const photo = document.querySelector("#country-photo");

    if (country.photo) {
        photo.src = country.photo;
        photo.alt = country.photoAlt;
    } else {
       photo.src = `https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`;
       photo.alt = `Flag of ${country.name}`;
       photo.classList.add("is-flag");
       showRequirements();
       document.addEventListener("nationalitychange", showRequirements);
    }
}