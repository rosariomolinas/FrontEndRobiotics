import { useState } from "react";


const UPLOAD_URL = "http://localhost:8080/robiotics/resu";

export default function Resultados() {
  const [data, setData] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const leerArchivo = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setData(JSON.parse(await file.text()));
      setMensaje(`Archivo listo: ${file.name}`);
    } catch {
      setData(null);
      setMensaje("El archivo no es un JSON válido");
    }
  };

  const enviar = async () => {
    setMensaje("Enviando…");
    try {
      const res = await fetch(UPLOAD_URL + "/addnew", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      setMensaje("Datos enviados correctamente");
    } catch (err) {
      setMensaje(`No se pudo enviar: ${err.message}`);
    }
  };

  return (
    <div style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h2>Importar JSON</h2>
      <input type="file" accept=".json,application/json" onChange={leerArchivo} />
      <button onClick={enviar} disabled={!data} style={{ marginLeft: 8 }}>
        Enviar
      </button>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}