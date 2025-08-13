interface GrupoDatos {
    cod: string;
    d1: number;
    d2: number;
    d3: number;
    promedio: number;
}

function calcularPromedio(d1: number, d2: number): number {
    return (d1 + d2) / 2;
}

const grupos: GrupoDatos[] = [
    { cod: 'A', d1: 10, d2: 5, d3: 0, promedio: 0 },
    { cod: 'B', d1: 4, d2: 8, d3: 0, promedio: 0 },
    { cod: 'C', d1: 2, d2: 6, d3: 0, promedio: 0 },
    { cod: 'D', d1: 3, d2: 9, d3: 0, promedio: 0 },
    { cod: 'E', d1: 1, d2: 5, d3: 0, promedio: 0 }
];

grupos.forEach(grupo => {
    grupo.d3 = calcularPromedio(grupo.d1, grupo.d2);
    grupo.promedio = (grupo.d1 + grupo.d2 + grupo.d3) / 3;
});

const mejorGrupo = grupos.reduce((prev, current) => 
    prev.promedio > current.promedio ? prev : current
);

function mostrarResultados() {
    const resultadosDiv = document.getElementById('resultados');
    if (!resultadosDiv) return;

    resultadosDiv.innerHTML = `
        <h2>Resultados</h2>
        <div class="resultados-lista">
            ${grupos.map(grupo => 
                `<p>El grupo ${grupo.cod} tiene un promedio de ${grupo.promedio.toFixed(2)}</p>`
            ).join('')}
        </div>
        <div class="mejor-grupo">
            <h3>El mejor grupo es ${mejorGrupo.cod} con un promedio de ${mejorGrupo.promedio.toFixed(2)}</h3>
        </div>
    `;
}

if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', mostrarResultados);
} else {
    console.log("Resultados:");
    grupos.forEach(grupo => {
        console.log(`El grupo ${grupo.cod} tiene un promedio de ${grupo.promedio.toFixed(2)}`);
    });
    console.log(`\nEl mejor grupo es ${mejorGrupo.cod} con un promedio de ${mejorGrupo.promedio.toFixed(2)}`);
}
