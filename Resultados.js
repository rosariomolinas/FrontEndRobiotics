import { useState } from "react";


const UPLOAD_URL = "http://localhost:8080/robiotics/resu";



export default function Resultados() {
  const [data, setData] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [fecha, setFecha] = useState("");
  const [tiempo, setTiempo] = useState("");
  const [estado, setEstado] = useState(true);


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
    if (!fecha || tiempo === "") {
      setMensaje("Complete la fecha y el tiempo antes de enviar");
      return;
    }

    // el contenido del archivo JSON  
    const lista = Array.isArray(data) ? data : [data];

    const payload = lista.map((r) => ({ 
      ...r,      
      
      fecha,                   
      tiempo: Number(tiempo)     
    }));

    setMensaje("Enviando…");
    try {
      const res = await fetch(UPLOAD_URL + "/addnew", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      setMensaje("Datos enviados correctamente");
    } catch (err) {
      setMensaje(`No se pudo enviar: ${err.message}`);
    }
  };

  const labelClass = "form-label text-uppercase text-secondary fw-bold small";
  const labelStyle = { fontSize: "0.75rem" };

return (
  <div className="container-fluid py-4 px-4 bg-light min-vh-100">

    {/* Header superior */}
    <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
      <div>
        <h3 className="fw-bold text-dark mb-1" style={{ letterSpacing: "-0.5px" }}>
          Registrar resultados
        </h3>
        <p className="text-muted small mb-0">
          Registro de estudios realizados.
        </p>
      </div>
    </div>

    {/* Tarjeta principal */}
    <div className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm rounded-3 overflow-hidden bg-white">

          <div className="card-header border-0 bg-white pt-4 px-4 pb-0">
            <div className="d-flex align-items-center">
              <div className="rounded-3 p-2 me-3 text-white d-flex align-items-center justify-content-center"
                style={{ backgroundColor: "#0284c7", width: "42px", height: "42px" }}>
                <i className="bi bi-heart-pulse fs-5"></i>
              </div>
              <div>
                <h5 className="fw-bold mb-0 text-dark">Datos resultado del estudio</h5>
                <small className="text-muted">Ingrese fecha y tiempo junto al archivo de resultado del robot</small>
              </div>
            </div>
          </div>

          <div className="card-body p-4">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="row g-3">

                <div className="col-12 col-md-4">
                  <label htmlFor="fecha" className={labelClass} style={labelStyle}>
                    Fecha de intervención
                  </label>
                  <input id="fecha" type="date" className="form-control py-2"
                    value={fecha} onChange={(e) => setFecha(e.target.value)} />
                </div>

                <div className="col-12 col-md-2">
                  <label htmlFor="tiempo" className={labelClass} style={labelStyle}>
                    Tiempo
                  </label>
                  <input type="number" id="tiempo" min={0}
                    className="form-control py-2"
                    value={tiempo} onChange={(e) => setTiempo(e.target.value)}
                    placeholder="Ingrese el tiempo" />
                </div>

                {/* Importar JSON */}
                <div className="col-12 col-md-6">
                  <label htmlFor="archivoJson" className={labelClass} style={labelStyle}>
                    Importar JSON
                  </label>
                  <input id="archivoJson" type="file" className="form-control py-2"
                    accept=".json,application/json"
                    onChange={leerArchivo} />
                </div>

                {mensaje && (
                  <div className="col-12">
                    <div className="alert alert-info d-flex align-items-center py-2 mb-0" role="alert">
                      <i className="bi bi-info-circle me-2"></i>
                      {mensaje}
                    </div>
                  </div>
                )}

              </div>
            </form>
          </div>

          {/* Boton enviar */}
          <div className="card-footer border-top bg-light p-3 p-md-4">
            <div className="row g-2">
              <div className="col-6 col-md-auto">
                <button type="button" className="btn btn-primary w-100 fw-semibold"
                  onClick={enviar} disabled={!data || !fecha || tiempo === ""}>
                  <i className="bi bi-send me-2"></i>Enviar
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
);
}
