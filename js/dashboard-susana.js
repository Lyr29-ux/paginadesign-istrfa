
/* ===========================================
   DASHBOARD ESTADÍSTICO - IES RFA
   Autora: Susana Rubi Gonzales Valverde
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const dashboard = document.getElementById("rfa-dashboard");

    if (!dashboard) return;

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const anios = [
        "2020", "2021", "2022", "2023",
        "2024", "2025", "2026"
    ];

    const indicadores = {

        ingresantes: {
            nombre: "Ingresantes",
            valores: [550, 530, 547, 547, 483, 454, 459],
            color: "#d00024",
            fondo: "rgba(208, 0, 36, 0.12)"
        },

        matriculados: {
            nombre: "Matriculados",
            valores: [1460, 1440, 1435, 1463, 1434, 1384, 1270],
            color: "#c48c00",
            fondo: "rgba(255, 206, 0, 0.15)"
        },

        egresados: {
            nombre: "Egresados",
            valores: [287, 353, 327, 306, 399, 422, null],
            color: "#247bcd",
            fondo: "rgba(36, 123, 205, 0.12)"
        },

        titulados: {
            nombre: "Titulados",
            valores: [78, 73, 232, 126, 194, 154, null],
            color: "#8622b9",
            fondo: "rgba(134, 34, 185, 0.12)"
        }

    };

    // ========================================
    // CONTADORES ANIMADOS
    // ========================================

    const formato = new Intl.NumberFormat("es-PE");

    function animarContador(elemento) {

        const valor = Number(elemento.dataset.valor);

        if (reducirMovimiento) {
            elemento.textContent = formato.format(valor);
            return;
        }

        const duracion = 1800;
        const inicio = performance.now();

        function actualizar(tiempo) {

            const progreso = Math.min(
                (tiempo - inicio) / duracion,
                1
            );

            const suavizado = 1 - Math.pow(1 - progreso, 3);

            elemento.textContent = formato.format(
                Math.round(valor * suavizado)
            );

            if (progreso < 1) {
                requestAnimationFrame(actualizar);
            }

        }

        requestAnimationFrame(actualizar);

    }

    dashboard.querySelectorAll("[data-valor]").forEach(
        animarContador
    );

    // ========================================
    // GRÁFICOS INTERACTIVOS
    // ========================================

    if (typeof Chart !== "undefined") {

        const filtro = document.getElementById(
            "filtroIndicador"
        );

        const datosIniciales = indicadores.ingresantes;

        const evolucion = new Chart(

            document.getElementById("graficoEvolucion"),

            {
                type: "line",

                data: {
                    labels: anios,

                    datasets: [{

                        label: datosIniciales.nombre,
                        data: datosIniciales.valores,

                        borderColor: datosIniciales.color,
                        backgroundColor: datosIniciales.fondo,
                        pointBackgroundColor: datosIniciales.color,

                        pointBorderColor: "#ffffff",
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        pointHoverRadius: 8,

                        borderWidth: 3,
                        tension: 0.3,
                        fill: true,
                        spanGaps: false

                    }]
                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    animation: reducirMovimiento
                        ? false
                        : { duration: 1200 },

                    interaction: {
                        mode: "nearest",
                        intersect: false
                    },

                    plugins: {
                        legend: {
                            display: false
                        }
                    },

                    scales: {

                        x: {
                            grid: {
                                display: false
                            }
                        },

                        y: {
                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            },

                            grid: {
                                color: "#eeeeee"
                            }
                        }

                    }

                }

            }

        );

        // CAMBIAR EL INDICADOR DEL GRÁFICO

        filtro.addEventListener("change", () => {

            const datos = indicadores[filtro.value];
            const serie = evolucion.data.datasets[0];

            serie.label = datos.nombre;
            serie.data = datos.valores;
            serie.borderColor = datos.color;
            serie.backgroundColor = datos.fondo;
            serie.pointBackgroundColor = datos.color;

            evolucion.update();

        });

        // GRÁFICO COMPARATIVO

        new Chart(

            document.getElementById("graficoComparativo"),

            {

                type: "bar",

                data: {

                    labels: [
                        ["Ingresantes", "2026"],
                        ["Matriculados", "2026"],
                        ["Egresados", "2025"],
                        ["Titulados", "2025"]
                    ],

                    datasets: [{

                        label: "Estudiantes",

                        data: [459, 1270, 422, 154],

                        backgroundColor: [
                            "#d00024",
                            "#ffce00",
                            "#247bcd",
                            "#8622b9"
                        ],

                        borderRadius: 7,
                        borderSkipped: false,
                        maxBarThickness: 65

                    }]

                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    animation: reducirMovimiento
                        ? false
                        : { duration: 1300 },

                    plugins: {
                        legend: {
                            display: false
                        }
                    },

                    scales: {

                        x: {
                            grid: {
                                display: false
                            }
                        },

                        y: {
                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            },

                            grid: {
                                color: "#eeeeee"
                            }
                        }

                    }

                }

            }

        );

    } else {

        dashboard.querySelectorAll(".dashboard-canvas")
            .forEach(panel => {

                panel.textContent =
                    "Gráfico no disponible. Consulta los datos en la tabla.";

            });

        console.warn("No se pudo cargar Chart.js.");

    }

    // ========================================
    // DESCARGAR CSV COMPATIBLE CON EXCEL
    // ========================================

    document.getElementById("descargarCSV")
        .addEventListener("click", () => {

            const filas = [
                ["Indicador", ...anios]
            ];

            Object.values(indicadores).forEach(item => {

                filas.push([
                    item.nombre,
                    ...item.valores.map(
                        valor => valor === null ? "" : valor
                    )
                ]);

            });

            const contenido = filas
                .map(fila => fila.join(";"))
                .join("\r\n");

            const archivo = new Blob(

                ["\uFEFF", contenido],

                { type: "text/csv;charset=utf-8;" }

            );

            const url = URL.createObjectURL(archivo);

            const enlace = document.createElement("a");

            enlace.href = url;

            enlace.download =
                "Estadisticas_IES_RFA_2020_2026.csv";

            document.body.appendChild(enlace);

            enlace.click();
            enlace.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

        });

    // ========================================
    // GUARDAR REPORTE EN PDF
    // ========================================

    document.getElementById("descargarPDF")
        .addEventListener("click", () => {

            window.print();

        });

});
