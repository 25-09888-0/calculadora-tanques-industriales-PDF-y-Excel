import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tipo, setTipo] = useState("cilindrico");
  const [largo, setLargo] = useState("");
  const [diametro, setDiametro] = useState("");
  const [alto, setAlto] = useState("");
  const [ancho, setAncho] = useState("");
  const [nivel, setNivel] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");
  const [tablaAforo, setTablaAforo] = useState([]);
  const [intervalo, setIntervalo] = useState(1);
  const [tanques, setTanques] = useState(() => {
  const guardados =
    localStorage.getItem("tanques");

  return guardados
    ? JSON.parse(guardados)
    : [
        {
          nombre: "Tanque Diesel",
          tipo: "cilindrico",
          largo: 5,
          diametro: 2,
        },
        {
          nombre: "Tanque Gasolina",
          tipo: "ovalado",
          largo: 4,
          ancho: 2,
          alto: 1.5,
        },
      ];
});
const [tanqueSeleccionado, setTanqueSeleccionado] =
  useState(null);
const [nuevoNombre, setNuevoNombre] = useState("");
const [modoEditar, setModoEditar] = useState(false);
const [nombreOriginal, setNombreOriginal] = useState("");
const [busquedaTanque, setBusquedaTanque] = useState("");
const [historial, setHistorial] = useState([]);
const tanquesFiltrados = tanques.filter((tanque) =>
  tanque.nombre
    .toLowerCase()
    .includes(busquedaTanque.toLowerCase())
);
const totalTanques = tanques.length;

const tanqueActual = tanqueSeleccionado
  ? tanqueSeleccionado.nombre
  : "Ninguno";

  let capacidadTotal = 0;

if (tanqueSeleccionado) {
  if (tanqueSeleccionado.tipo === "cilindrico") {
    const r =
      tanqueSeleccionado.diametro / 2;

    capacidadTotal =
      Math.PI *
      r *
      r *
      tanqueSeleccionado.largo *
      1000;
  }

  if (tanqueSeleccionado.tipo === "ovalado") {
    capacidadTotal =
      Math.PI *
      (tanqueSeleccionado.ancho / 2) *
      (tanqueSeleccionado.alto / 2) *
      tanqueSeleccionado.largo *
      1000;
  }
}
let estadoGlobal = "NORMAL";

if (resultado) {
  if (resultado.porcentaje < 25) {
    estadoGlobal = "CRÍTICO";
  } else if (resultado.porcentaje < 60) {
    estadoGlobal = "ALERTA";
  }
}
const [nuevoTipo, setNuevoTipo] = useState("cilindrico");
const [nuevoLargo, setNuevoLargo] = useState("");
const [nuevoDiametro, setNuevoDiametro] = useState("");
const [nuevoAncho, setNuevoAncho] = useState("");
const [nuevoAlto, setNuevoAlto] = useState("");

useEffect(() => {
  localStorage.setItem(
    "tanques",
    JSON.stringify(tanques)
  );
}, [tanques]);
  const eliminarTanque = () => {
  if (!tanqueSeleccionado) {
    alert("Primero seleccione un tanque.");
    return;
  }

  const confirmar = confirm(
    `¿Está seguro que desea eliminar ${tanqueSeleccionado.nombre}?`
  );

  if (!confirmar) return;

  const nuevaLista = tanques.filter(
    (tanque) => tanque.nombre !== tanqueSeleccionado.nombre
  );

  setTanques(nuevaLista);
  setTanqueSeleccionado(null);

  setTipo("cilindrico");
  setLargo("");
  setDiametro("");
  setAncho("");
  setAlto("");
  setNivel("");
  setResultado(null);
  setTablaAforo([]);

  alert("Tanque eliminado correctamente.");
};
const descargarCSV = () => {
  if (tablaAforo.length === 0) {
    alert("Primero debe calcular la tabla de aforo.");
    return;
  }

  let csv = "Altura (m);Litros\n";

  tablaAforo.forEach((fila) => {
    csv += `${fila.altura.toFixed(2)};${fila.litros.toFixed(2)}\n`;
  });

  const archivo = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(archivo);

  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "tabla_aforo.csv";
  enlace.click();

  URL.revokeObjectURL(url);
};
  const calcular = () => {
    const L = parseFloat(largo);
    const h = parseFloat(nivel);

    setError("");
setResultado(null);

if (isNaN(L) || isNaN(h) || L <= 0 || h < 0) {
  setError("Por favor ingrese valores válidos.");
  return;
}

    let volumenTotal = 0;
    let volumenLiquido = 0;

    if (tipo === "cilindrico") {
      const D = parseFloat(diametro);
      const r = D / 2;

      if (isNaN(D) || D <= 0) {
  setError("Ingrese un diámetro válido.");
  return;
}

if (h > D) {
  setError("La altura del líquido no puede ser mayor que el diámetro.");
  return;
}

      volumenTotal = Math.PI * r * r * L;

      if (h <= 0) {
        volumenLiquido = 0;
      } else if (h >= D) {
        volumenLiquido = volumenTotal;
      } else {
        const areaSegmento =
          r * r * Math.acos((r - h) / r) -
          (r - h) * Math.sqrt(2 * r * h - h * h);

        volumenLiquido = areaSegmento * L;
      }
    }

    if (tipo === "ovalado") {
      const A = parseFloat(ancho) / 2;
      const B = parseFloat(alto) / 2;

      if (isNaN(ancho) || isNaN(alto) || ancho <= 0 || alto <= 0) {
  setError("Ingrese ancho y alto válidos.");
  return;
}

if (h > alto) {
  setError("La altura del líquido no puede ser mayor que el alto del tanque.");
  return;
}

      volumenTotal = Math.PI * A * B * L;

      if (h <= 0) {
        volumenLiquido = 0;
      } else if (h >= alto) {
        volumenLiquido = volumenTotal;
      } else {
        const y = h - B;
        const areaSegmento =
          A *
          (y * Math.sqrt(1 - (y * y) / (B * B)) +
            B * Math.asin(y / B) +
            (Math.PI * B) / 2);

        volumenLiquido = areaSegmento * L;
      }
    }

    const volumenLibre = volumenTotal - volumenLiquido;

    const nuevaTabla = [];

const alturaMaxima =
  tipo === "cilindrico"
    ? parseFloat(diametro)
    : parseFloat(alto);

const paso = intervalo / 100;

for (
  let alturaActual = 0;
  alturaActual <= alturaMaxima;
  alturaActual += paso
) {
  const porcentajeAltura =
  alturaActual / alturaMaxima;
  const alturaPrueba = alturaActual;

  let volumenPrueba = 0;

  if (tipo === "cilindrico") {
    const D = parseFloat(diametro);
    const r = D / 2;

    if (alturaPrueba <= 0) {
      volumenPrueba = 0;
    } else if (alturaPrueba >= D) {
      volumenPrueba = volumenTotal;
    } else {
      const areaSegmento =
        r * r * Math.acos((r - alturaPrueba) / r) -
        (r - alturaPrueba) *
          Math.sqrt(2 * r * alturaPrueba - alturaPrueba * alturaPrueba);

      volumenPrueba = areaSegmento * L;
    }
  }

  if (tipo === "ovalado") {
    const A = parseFloat(ancho) / 2;
    const B = parseFloat(alto) / 2;
    const y = alturaPrueba - B;

    if (alturaPrueba <= 0) {
      volumenPrueba = 0;
    } else if (alturaPrueba >= parseFloat(alto)) {
      volumenPrueba = volumenTotal;
    } else {
      const areaSegmento =
        A *
        (y * Math.sqrt(1 - (y * y) / (B * B)) +
          B * Math.asin(y / B) +
          (Math.PI * B) / 2);

      volumenPrueba = areaSegmento * L;
    }
  }

  nuevaTabla.push({
    altura: alturaPrueba,
    litros: volumenPrueba * 1000,
  });
}

setTablaAforo(nuevaTabla);

   const porcentaje = (volumenLiquido / volumenTotal) * 100;

   let estado = "NORMAL";

if (porcentaje < 25) {
  estado = "CRÍTICO";
} else if (porcentaje < 60) {
  estado = "MEDIO";
}
const nuevoRegistro = {
  tanque: tanqueSeleccionado
    ? tanqueSeleccionado.nombre
    : "Sin nombre",
  porcentaje: porcentaje,
  litros: volumenLiquido * 1000,
  estado: estado,
};

setHistorial([
  nuevoRegistro,
  ...historial,
]);

setResultado({
  total: volumenTotal,
  liquido: volumenLiquido,
  libre: volumenLibre,
  porcentaje: porcentaje,
  estado: estado,
  totalLitros: volumenTotal * 1000,
  liquidoLitros: volumenLiquido * 1000,
  libreLitros: volumenLibre * 1000,
  totalGalones: volumenTotal * 264.172,
  liquidoGalones: volumenLiquido * 264.172,
  libreGalones: volumenLibre * 264.172,
   });

  };

  return (
    <div className="contenedor">
      <h1>Calculadora de Tanques</h1>
      <div className="kpi-panel">
  <div className="kpi-card">
    <h3>Total de tanques</h3>
    <p>{totalTanques}</p>
  </div>

  <div className="kpi-card">
    <h3>Tanque seleccionado</h3>
    <p>{tanqueActual}</p>
  </div>
  <div className="kpi-card">
  <h3>Capacidad total</h3>

  <p>
    {capacidadTotal.toFixed(0)} L
  </p>
</div>
<div className={`kpi-card estado-kpi ${estadoGlobal.toLowerCase()}`}>
  <h3>Estado global</h3>

  <p>{estadoGlobal}</p>
</div>
</div>
      <h2>Nuevo Tanque</h2>

<input
  type="text"
  placeholder="Nombre del tanque"
  value={nuevoNombre}
  onChange={(e) => setNuevoNombre(e.target.value)}
/>

<select
  value={nuevoTipo}
  onChange={(e) => setNuevoTipo(e.target.value)}
>
  <option value="cilindrico">
    Cilíndrico
  </option>

  <option value="ovalado">
    Ovalado
  </option>
</select>

<input
  type="number"
  placeholder="Largo"
  value={nuevoLargo}
  onChange={(e) => setNuevoLargo(e.target.value)}
/>

{nuevoTipo === "cilindrico" && (
  <input
    type="number"
    placeholder="Diámetro"
    value={nuevoDiametro}
    onChange={(e) =>
      setNuevoDiametro(e.target.value)
    }
  />
)}

{nuevoTipo === "ovalado" && (
  <>
    <input
      type="number"
      placeholder="Ancho"
      value={nuevoAncho}
      onChange={(e) =>
        setNuevoAncho(e.target.value)
      }
    />

    <input
      type="number"
      placeholder="Alto"
      value={nuevoAlto}
      onChange={(e) =>
        setNuevoAlto(e.target.value)
      }
    />
  </>
)}
     
     <label>Buscar tanque</label>

<input
  type="text"
  placeholder="Buscar por nombre"
  value={busquedaTanque}
  onChange={(e) => setBusquedaTanque(e.target.value)}
/>
      <label>Seleccionar tanque</label>

<select

  onChange={(e) => {
    const tanque = tanques.find(
      (t) => t.nombre === e.target.value
    );

    if (tanque) {
      setTanqueSeleccionado(tanque);
      setTipo(tanque.tipo);
      setLargo(tanque.largo || "");
      setDiametro(tanque.diametro || "");
      setAncho(tanque.ancho || "");
      setAlto(tanque.alto || "");
    }
  }}
>
  <option value="">Seleccione un tanque</option>

  {tanquesFiltrados.map((tanque, index) => (
    <option key={index} value={tanque.nombre}>
      {tanque.nombre}
    </option>
  ))}
</select>
{tanqueSeleccionado && (
  <div className="ficha-tecnica">
    <h2>Ficha Técnica</h2>

    <p>
      <b>Nombre:</b> {tanqueSeleccionado.nombre}
    </p>

    <p>
      <b>Tipo:</b> {tanqueSeleccionado.tipo}
    </p>

    <p>
      <b>Largo:</b> {tanqueSeleccionado.largo} m
    </p>

    {tanqueSeleccionado.diametro && (
      <p>
        <b>Diámetro:</b> {tanqueSeleccionado.diametro} m
      </p>
    )}

    {tanqueSeleccionado.ancho && (
      <p>
        <b>Ancho:</b> {tanqueSeleccionado.ancho} m
      </p>
    )}

    {tanqueSeleccionado.alto && (
      <p>
        <b>Alto:</b> {tanqueSeleccionado.alto} m
      </p>
    )}
  </div>
)}

<button
  onClick={() => {
    if (!tanqueSeleccionado) {
      alert("Primero seleccione un tanque.");
      return;
    }

    setModoEditar(true);
    setNombreOriginal(tanqueSeleccionado.nombre);

    setNuevoNombre(tanqueSeleccionado.nombre);
    setNuevoTipo(tanqueSeleccionado.tipo);
    setNuevoLargo(tanqueSeleccionado.largo || "");
    setNuevoDiametro(tanqueSeleccionado.diametro || "");
    setNuevoAncho(tanqueSeleccionado.ancho || "");
    setNuevoAlto(tanqueSeleccionado.alto || "");
  }}
>
  Editar tanque seleccionado
</button>

<button onClick={eliminarTanque}>
  Eliminar tanque seleccionado
</button>

      <label>Tipo de tanque</label>
      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="cilindrico">Cilíndrico horizontal</option>
        <option value="ovalado">Cilíndrico ovalado horizontal</option>
      </select>

      <input
  type="number"
  placeholder="Largo del tanque en metros"
  value={largo}
  onChange={(e) => setLargo(e.target.value)}
/>

<label>Intervalo de tabla de aforo</label>

<select
  value={intervalo}
  onChange={(e) => setIntervalo(Number(e.target.value))}
>
  <option value={1}>Cada 1 cm</option>
  <option value={5}>Cada 5 cm</option>
</select>

      {tipo === "cilindrico" && (
        <input
          type="number"
          placeholder="Diámetro del tanque en metros"
          value={diametro}
          onChange={(e) => setDiametro(e.target.value)}
        />
      )}

      {tipo === "ovalado" && (
        <>
          <input
            type="number"
            placeholder="Ancho del tanque en metros"
            value={ancho}
            onChange={(e) => setAncho(e.target.value)}
          />

          <input
            type="number"
            placeholder="Alto del tanque en metros"
            value={alto}
            onChange={(e) => setAlto(e.target.value)}
          />
        </>
      )}

      <input
        type="number"
        placeholder="Altura del líquido en metros"
        value={nivel}
        onChange={(e) => setNivel(e.target.value)}
      />

      <button onClick={calcular}>Calcular Volúmenes</button>

      {error && <p className="error">{error}</p>}

      
      {resultado && (
        <div className="resultado">
          <h2>Resultados</h2>

          <div className="gauge">
  <div
    className="gauge-fill"
    style={{
      transform: `rotate(${resultado.porcentaje * 1.8}deg)`,
    }}
  ></div>

  <div className="gauge-cover">
    {resultado.porcentaje.toFixed(1)}%
  </div>
</div>
          <div className={`estado ${resultado.estado.toLowerCase()}`}>
  Estado del tanque: {resultado.estado}
</div>
          <div className="barra-tanque">
  <div
    className="nivel-liquido"
    style={{ width: `${resultado.porcentaje}%` }}
  ></div>
</div>
<svg
  width="100%"
  height="180"
  viewBox="0 0 500 180"
>
  <rect
    x="10"
    y="20"
    width="480"
    height="120"
    rx="60"
    ry="60"
    fill="#f2f2f2"
    stroke="#333"
    strokeWidth="6"
  />

  <clipPath id="tanqueClip">
    <rect
      x="10"
      y="20"
      width="480"
      height="120"
      rx="60"
      ry="60"
    />
  </clipPath>

  <defs>
  <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#4fc3f7" />
    <stop offset="100%" stopColor="#0277bd" />
  </linearGradient>
</defs>

<rect
  x="10"
  y={140 - (resultado.porcentaje * 1.2)}
  width="480"
  height={resultado.porcentaje * 1.2}
  fill="url(#agua)"
  clipPath="url(#tanqueClip)"
>
  <animate
    attributeName="y"
    dur="2s"
    values={`
      ${140 - (resultado.porcentaje * 1.2)};
      ${138 - (resultado.porcentaje * 1.2)};
      ${140 - (resultado.porcentaje * 1.2)}
    `}
    repeatCount="indefinite"
  />
</rect>

  <text
    x="250"
    y="95"
    textAnchor="middle"
    fontSize="28"
    fill="#111"
    fontWeight="bold"
  >
    {resultado.porcentaje.toFixed(1)}%
  </text>
</svg>

          <p><b>Volumen total:</b> {resultado.totalLitros.toFixed(2)} litros</p>
<p><b>Volumen absoluto:</b> {resultado.liquidoLitros.toFixed(2)} litros</p>
<p><b>Volumen libre:</b> {resultado.libreLitros.toFixed(2)} litros</p>
<p><b>Porcentaje lleno:</b> {resultado.porcentaje.toFixed(2)}%</p>

<hr />

<p><b>Total en m³:</b> {resultado.total.toFixed(3)} m³</p>
<p><b>Líquido en m³:</b> {resultado.liquido.toFixed(3)} m³</p>
<p><b>Libre en m³:</b> {resultado.libre.toFixed(3)} m³</p>

<hr />

<p><b>Total en galones:</b> {resultado.totalGalones.toFixed(2)} gal</p>
<p><b>Líquido en galones:</b> {resultado.liquidoGalones.toFixed(2)} gal</p>
<p><b>Libre en galones:</b> {resultado.libreGalones.toFixed(2)} gal</p>
          
    <button onClick={() => window.print()}>
  Imprimir / Guardar PDF
</button>
<button onClick={descargarCSV}>
  Descargar tabla Excel
</button>
<button
  onClick={() => {
    const nuevoTanque = {
      nombre: nuevoNombre,
      tipo: nuevoTipo,
      largo: Number(nuevoLargo),
    };

    if (nuevoTipo === "cilindrico") {
      nuevoTanque.diametro =
        Number(nuevoDiametro);
    }

    if (nuevoTipo === "ovalado") {
      nuevoTanque.ancho =
        Number(nuevoAncho);

      nuevoTanque.alto =
        Number(nuevoAlto);
    }

    if (modoEditar) {
  const listaActualizada = tanques.map(
    (tanque) => {
      if (tanque.nombre === nombreOriginal) {
        return nuevoTanque;
      }

      return tanque;
    }
  );

  setTanques(listaActualizada);

  setModoEditar(false);
  setNombreOriginal("");

  alert("Tanque actualizado correctamente");
} else {
  setTanques([
    ...tanques,
    nuevoTanque,
  ]);

  alert("Tanque agregado correctamente");
}

setNuevoNombre("");
setNuevoLargo("");
setNuevoDiametro("");
setNuevoAncho("");
setNuevoAlto("");

}}
>
  Guardar tanque
</button>

        </div>
      )}

{historial.length > 0 && (
  <div className="historial">
    <h2>Historial de cálculos</h2>

    <div className="grafico-historial">
  {historial.map((item, index) => (
    <div className="barra-historial" key={index}>
      <div className="barra-info">
        <span>{item.tanque}</span>
        <span>{item.porcentaje.toFixed(1)}%</span>
      </div>

      <div className="barra-fondo">
        <div
          className="barra-relleno"
          style={{ width: `${item.porcentaje}%` }}
        ></div>
      </div>
    </div>
  ))}
</div>

    {historial.map((item, index) => (
      <div
        key={index}
        className="historial-item"
      >
        <p>
          <b>Tanque:</b> {item.tanque}
        </p>

        <p>
          <b>Porcentaje:</b>{" "}
          {item.porcentaje.toFixed(1)}%
        </p>

        <p>
          <b>Litros:</b>{" "}
          {item.litros.toFixed(0)} L
        </p>

        <p>
          <b>Estado:</b> {item.estado}
        </p>
      </div>
    ))}
  </div>
)}

      {tablaAforo.length > 0 && (
  <div className="tabla-aforo">
    <h2>Tabla de Aforo</h2>

    <table>
      <thead>
        <tr>
          <th>Altura</th>
          <th>Litros</th>
        </tr>
      </thead>

      <tbody>
        {tablaAforo.map((fila, index) => (
          <tr key={index}>
            <td>{fila.altura.toFixed(2)} m</td>
            <td>{fila.litros.toFixed(2)} L</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

    </div>
  );
}

export default App;