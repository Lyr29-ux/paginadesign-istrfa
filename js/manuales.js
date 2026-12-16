(() => {
    "use strict";
    const drive = id => `https://drive.google.com/file/d/${id}/preview`;
    const platforms = {
        campus: { name: "Campus institucional", icon: "fa-graduation-cap", manuals: [
            { role: "Rol Docente", description: "Manual del rol docente", url: drive("1tBdH_hkuwWpdfI4zbKRS2C8_yipsDl8E") },
            { role: "Rol Alumno", description: "Manual del rol alumno", url: drive("1auXVr1XmIYcX0xd-_33ik0UdkWJh2jvm") }
        ] },
        intranet: { name: "Intranet", icon: "fa-desktop", manuals: [
            { role: "Rol Docente", description: "Manual del rol docente", url: drive("1Cx_uXJ5b5rPEep6GbHBjvN8d7T4giOwf") },
            { role: "Rol Alumno", description: "Manual del rol alumno", url: drive("1RsumQ9XczfZU36za-5A4MX2xe6hNe9ia") }
        ] },
        biblioteca: { name: "Biblioteca virtual", icon: "fa-book-open", manuals: [
            { role: "Rol usuario", description: "Manual de usuario", url: "https://us02web.zoom.us/rec/share/3Ry44Q3YksHQ_TQWbylvMcTNTqwvxH1WeXSAZjeL_NMP_pg1IsFtR1YThxZlCKln.uN_UyhdXYHCAaKM2", video: true }
        ] },
        bolsa: { name: "Bolsa laboral", icon: "fa-briefcase", manuals: [
            { role: "Rol usuario", description: "Manual de usuario", url: drive("1pA_l_I7MdySY3KWifqTKDNlMNnsRDn4A") }
        ] }
    };
    const menu = [...document.querySelectorAll("[data-platform]")];
    const roles = document.getElementById("manual-roles");
    const frame = document.getElementById("manual-frame");
    const heading = document.getElementById("manual-platform");
    const note = document.getElementById("manual-note");
    let current;
    function showManual(platform, index) {
        current = platform.manuals[index];
        [...roles.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
        document.getElementById("manual-description").textContent = current.description;
        document.getElementById("manual-label").textContent = current.role;
        frame.title = `${platform.name} — ${current.role}`;
        if (frame.getAttribute("src") !== current.url) frame.src = current.url;
        note.textContent = current.video ? "La guía de biblioteca virtual es una grabación. Su reproducción depende de los permisos del video." : "Si el visor no carga, comprueba tu conexión y vuelve a intentarlo.";
    }
    function selectPlatform(key) {
        const platform = platforms[key];
        menu.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.platform === key)));
        const icon = document.createElement("i");
        icon.className = `fa-solid ${platform.icon}`;
        icon.setAttribute("aria-hidden", "true");
        heading.replaceChildren(icon, document.createTextNode(platform.name));
        roles.replaceChildren();
        platform.manuals.forEach((manual, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = manual.role;
            button.addEventListener("click", () => showManual(platform, index));
            roles.append(button);
        });
        showManual(platform, 0);
    }
    menu.forEach(button => button.addEventListener("click", () => selectPlatform(button.dataset.platform)));
    document.getElementById("manual-reload").addEventListener("click", () => { if (current) frame.src = current.url; });
    document.getElementById("manual-fullscreen").addEventListener("click", async () => {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.querySelector(".manuals-viewer").requestFullscreen();
        } catch { note.textContent = "El navegador no permite ampliar el visor en este momento."; }
    });
    selectPlatform("campus");
})();
