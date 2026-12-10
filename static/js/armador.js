
document.addEventListener("DOMContentLoaded", iniciarArmador);

function iniciarArmador() {
    const app = document.getElementById("app-armador");
    if (!app || app.dataset.iniciado === "true") return;
    app.dataset.iniciado = "true";

    const catalogo = {
        procesador: [
            ["Intel Core i3-10100F", "LGA1200", 65, 95000],
            ["Intel Core i5-10400F", "LGA1200", 65, 125000],
            ["Intel Core i5-11400F", "LGA1200", 65, 145000],
            ["Intel Core i5-12400F", "LGA1700", 65, 185000],
            ["Intel Core i5-13400F", "LGA1700", 65, 245000],
            ["Intel Core i7-12700F", "LGA1700", 65, 310000],
            ["Intel Core i7-13700K", "LGA1700", 125, 420000],
            ["Intel Core i9-13900K", "LGA1700", 125, 650000],
            ["AMD Ryzen 3 4100", "AM4", 65, 85000],
            ["AMD Ryzen 5 3600", "AM4", 65, 120000],
            ["AMD Ryzen 5 5600", "AM4", 65, 165000],
            ["AMD Ryzen 5 5600X", "AM4", 65, 190000],
            ["AMD Ryzen 7 5700X", "AM4", 65, 230000],
            ["AMD Ryzen 7 5800X3D", "AM4", 105, 380000],
            ["AMD Ryzen 5 7600", "AM5", 65, 260000],
            ["AMD Ryzen 7 7700X", "AM5", 105, 390000],
            ["AMD Ryzen 9 7900X", "AM5", 170, 550000]
        ],

        placa: [
            ["ASUS H61 DDR3", "LGA1155", "DDR3", 55000],
            ["Gigabyte B75 DDR3", "LGA1155", "DDR3", 75000],
            ["ASUS H410", "LGA1200", "DDR4", 95000],
            ["MSI B560M PRO", "LGA1200", "DDR4", 125000],
            ["Gigabyte B560 Gaming", "LGA1200", "DDR4", 145000],
            ["ASUS H610M", "LGA1700", "DDR4", 115000],
            ["MSI B760 Gaming", "LGA1700", "DDR4", 180000],
            ["ASUS B760 DDR5", "LGA1700", "DDR5", 220000],
            ["Gigabyte A520M", "AM4", "DDR4", 105000],
            ["MSI B550M PRO", "AM4", "DDR4", 145000],
            ["ASUS TUF B550", "AM4", "DDR4", 185000],
            ["Gigabyte B650M", "AM5", "DDR5", 220000],
            ["MSI B650 Gaming", "AM5", "DDR5", 260000],
            ["ASUS X670E", "AM5", "DDR5", 390000]
        ],

        ram: [
            ["4 GB DDR3", "DDR3", 4, 15000],
            ["8 GB DDR3", "DDR3", 8, 25000],
            ["16 GB DDR3", "DDR3", 16, 45000],
            ["8 GB DDR4", "DDR4", 8, 30000],
            ["16 GB DDR4", "DDR4", 16, 55000],
            ["32 GB DDR4", "DDR4", 32, 105000],
            ["64 GB DDR4", "DDR4", 64, 195000],
            ["8 GB DDR5", "DDR5", 8, 50000],
            ["16 GB DDR5", "DDR5", 16, 85000],
            ["32 GB DDR5", "DDR5", 32, 160000],
            ["64 GB DDR5", "DDR5", 64, 300000]
        ],

        grafica: [
            ["NVIDIA GT 1030 2 GB", 30, 85000],
            ["NVIDIA GTX 1050 Ti 4 GB", 75, 145000],
            ["NVIDIA GTX 1650 4 GB", 75, 190000],
            ["NVIDIA GTX 1660 Super 6 GB", 125, 240000],
            ["NVIDIA RTX 2060 6 GB", 160, 290000],
            ["NVIDIA RTX 3060 12 GB", 170, 390000],
            ["NVIDIA RTX 4060 8 GB", 115, 480000],
            ["NVIDIA RTX 4070 12 GB", 200, 850000],
            ["AMD RX 560 4 GB", 80, 120000],
            ["AMD RX 580 8 GB", 185, 180000],
            ["AMD RX 6600 8 GB", 132, 320000],
            ["AMD RX 6700 XT 12 GB", 230, 520000],
            ["AMD RX 7600 8 GB", 165, 430000],
            ["Intel Arc A750 8 GB", 225, 350000]
        ],

        almacenamiento: [
            ["HDD 500 GB", "SATA", 500, 35000],
            ["HDD 1 TB", "SATA", 1000, 55000],
            ["HDD 2 TB", "SATA", 2000, 85000],
            ["SSD SATA 240 GB", "SATA", 240, 35000],
            ["SSD SATA 480 GB", "SATA", 480, 50000],
            ["SSD SATA 1 TB", "SATA", 1000, 95000],
            ["SSD NVMe 256 GB", "NVMe", 256, 45000],
            ["SSD NVMe 500 GB", "NVMe", 500, 65000],
            ["SSD NVMe 1 TB", "NVMe", 1000, 110000],
            ["SSD NVMe 2 TB", "NVMe", 2000, 190000],
            ["SSD NVMe 4 TB", "NVMe", 4000, 380000]
        ],

        fuente: [
            ["Fuente 450 W", 450, 45000],
            ["Fuente 500 W", 500, 55000],
            ["Fuente 550 W", 550, 65000],
            ["Fuente 600 W", 600, 75000],
            ["Fuente 650 W", 650, 90000],
            ["Fuente 750 W", 750, 125000],
            ["Fuente 850 W", 850, 165000],
            ["Fuente 1000 W", 1000, 220000]
        ],

        gabinete: [
            ["Mini Tower", 55000],
            ["Micro ATX", 65000],
            ["Mid Tower", 85000],
            ["Mid Tower RGB", 115000],
            ["Full Tower", 180000],
            ["Gabinete panorámico", 210000]
        ],

        refrigeracion: [
            ["Cooler de aire básico", 18000],
            ["Cooler torre 120 mm", 35000],
            ["Cooler torre doble", 65000],
            ["Refrigeración líquida 120 mm", 75000],
            ["Refrigeración líquida 240 mm", 110000],
            ["Refrigeración líquida 360 mm", 165000],
            ["Ventilador RGB 120 mm", 12000]
        ],

        perifericos: [
            ["Monitor 22 pulgadas 75 Hz", 130000],
            ["Monitor 24 pulgadas 144 Hz", 210000],
            ["Monitor 27 pulgadas 165 Hz", 320000],
            ["Teclado mecánico", 45000],
            ["Teclado gamer RGB", 30000],
            ["Mouse gamer", 18000],
            ["Mouse inalámbrico", 25000],
            ["Auriculares gamer", 35000],
            ["Micrófono USB", 55000],
            ["Webcam HD", 30000],
            ["Parlantes para PC", 22000]
        ]
    };

    const etiquetas = {
        procesador: "Procesador",
        placa: "Placa madre",
        ram: "Memoria RAM",
        grafica: "Tarjeta gráfica",
        almacenamiento: "Almacenamiento",
        fuente: "Fuente de alimentación",
        gabinete: "Gabinete",
        refrigeracion: "Refrigeración",
        perifericos: "Periféricos"
    };

    const seleccion = {};

    const formato = n => "$ " + n.toLocaleString("es-AR");

    const estilo = document.createElement("style");
    estilo.textContent = `
        #app-armador * { box-sizing: border-box; }
        #gc-armador {
            background: white;
            color: #17243a;
            border: 1px solid #dce7f5;
            border-radius: 18px;
            padding: 25px;
            box-shadow: 0 8px 30px rgba(20,70,130,.08);
            font-family: Arial,sans-serif;
        }
        #gc-armador h3 { color: #1769c2; margin-top: 0; }
        #gc-armador .gc-grid {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 18px;
        }
        #gc-armador .gc-campo {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        #gc-armador label { font-weight: bold; font-size: 14px; }
        #gc-armador select {
            width: 100%;
            padding: 13px;
            border: 1px solid #d5dfed;
            border-radius: 9px;
            background: #f8fbff;
            color: #17243a;
        }
        #gc-armador .gc-resumen {
            margin-top: 25px;
            padding: 20px;
            border-radius: 13px;
            background: #f1f7ff;
        }
        #gc-armador .gc-total {
            color: #1769c2;
            font-size: 27px;
            font-weight: bold;
        }
        #gc-armador .gc-aviso {
            padding: 13px;
            border-radius: 9px;
            background: #fff4dc;
            color: #805b16;
        }
        #gc-armador .gc-ok {
            background: #eaf8ef;
            color: #237443;
        }
        #gc-armador button {
            padding: 12px 18px;
            border: 0;
            border-radius: 9px;
            background: #1769c2;
            color: white;
            font-weight: bold;
            cursor: pointer;
        }
        #gc-armador button.gc-secundario {
            background: #e7eff9;
            color: #1769c2;
        }
        #gc-armador .gc-botones {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 15px;
        }
        #gc-armador .gc-nota {
            color: #7a8798;
            font-size: 12px;
            margin-top: 18px;
        }
        @media(max-width:650px) {
            #gc-armador .gc-grid { grid-template-columns: 1fr; }
        }
    `;
    document.head.appendChild(estilo);

    app.innerHTML = `
        <div id="gc-armador">
            <h3>Configurador de PC Gaming City</h3>
            <p>Elegí los componentes para crear tu computadora.</p>
            <div class="gc-grid" id="gc-componentes"></div>
            <div class="gc-resumen">
                <h3>Tu configuración</h3>
                <div id="gc-detalle">Todavía no seleccionaste componentes.</div>
                <p>Consumo estimado: <strong id="gc-consumo">0 W</strong></p>
                <p class="gc-total" id="gc-total">$ 0</p>
                <div id="gc-avisos" class="gc-aviso">
                    Seleccioná componentes para comprobar compatibilidad.
                </div>
                <div class="gc-botones">
                    <button type="button" id="gc-compartir">Copiar configuración</button>
                    <button type="button" class="gc-secundario" id="gc-limpiar">Reiniciar</button>
                </div>
            </div>
            <p class="gc-nota">
                Catálogo de demostración. Los precios son ilustrativos y no representan
                cotizaciones reales. La compatibilidad requiere verificar los modelos exactos.
            </p>
        </div>
    `;

    const zona = document.getElementById("gc-componentes");

    Object.entries(catalogo).forEach(([categoria, productos]) => {
        const campo = document.createElement("div");
        campo.className = "gc-campo";

        const label = document.createElement("label");
        label.textContent = etiquetas[categoria];

        const select = document.createElement("select");
        select.id = "gc-" + categoria;

        const inicial = document.createElement("option");
        inicial.value = "";
        inicial.textContent = "Seleccionar " + etiquetas[categoria];
        select.appendChild(inicial);

        productos.forEach((producto, indice) => {
            const opcion = document.createElement("option");
            opcion.value = indice;
            opcion.textContent = producto[0] + " — " + formato(producto[producto.length - 1]);
            select.appendChild(opcion);
        });

        select.addEventListener("change", () => {
            seleccion[categoria] = select.value === ""
                ? null
                : productos[Number(select.value)];
            actualizar();
        });

        campo.append(label, select);
        zona.appendChild(campo);
    });

    function actualizar() {
        let total = 0;
        let consumo = 0;
        const lineas = [];

        Object.entries(seleccion).forEach(([categoria, producto]) => {
            if (!producto) return;

            const precio = producto[producto.length - 1];
            total += precio;
            lineas.push(`<p><strong>${etiquetas[categoria]}:</strong> ${producto[0]} — ${formato(precio)}</p>`);

            if (categoria === "procesador") consumo += producto[2];
            if (categoria === "grafica") consumo += producto[1];
        });

        document.getElementById("gc-detalle").innerHTML =
            lineas.length ? lineas.join("") : "Todavía no seleccionaste componentes.";

        document.getElementById("gc-total").textContent = formato(total);
        document.getElementById("gc-consumo").textContent = consumo + " W";

        comprobar(consumo);
    }

    function comprobar(consumo) {
        const errores = [];
        const cpu = seleccion.procesador;
        const placa = seleccion.placa;
        const ram = seleccion.ram;
        const fuente = seleccion.fuente;

        if (cpu && placa && cpu[1] !== placa[1]) {
            errores.push("El procesador y la placa madre tienen sockets diferentes.");
        }

        if (ram && placa && ram[1] !== placa[2]) {
            errores.push("El tipo de RAM no coincide con la placa madre.");
        }

        if (fuente && consumo && fuente[1] < consumo * 1.5) {
            errores.push("La fuente podría quedarse corta. Revisá los requisitos reales.");
        }

        const aviso = document.getElementById("gc-avisos");

        if (errores.length) {
            aviso.className = "gc-aviso";
            aviso.innerHTML = "<strong>Revisá:</strong><br>" + errores.join("<br>");
        } else {
            aviso.className = "gc-aviso gc-ok";
            aviso.textContent = "No se detectaron incompatibilidades básicas.";
        }
    }

    document.getElementById("gc-limpiar").addEventListener("click", () => {
        Object.keys(catalogo).forEach(categoria => {
            seleccion[categoria] = null;
            document.getElementById("gc-" + categoria).value = "";
        });
        actualizar();
    });

    document.getElementById("gc-compartir").addEventListener("click", async () => {
        const lineas = ["GAMING CITY - CONFIGURACIÓN"];

        Object.entries(seleccion).forEach(([categoria, producto]) => {
            if (producto) lineas.push(etiquetas[categoria] + ": " + producto[0]);
        });

        lineas.push("Total: " + document.getElementById("gc-total").textContent);
        const texto = lineas.join("\n");

        try {
            await navigator.clipboard.writeText(texto);
            alert("¡Configuración copiada!");
        } catch {
            alert(texto);
        }
    });

    actualizar();
}
