import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Form, Button, Stack, Alert } from "react-bootstrap";

type Serie = {
  id: number;
  nombre: string;
  temporadas: number;
  estado: "En emisión" | "Finalizada" | "Cancelada";
};

type Params = {
  id: string;
};

export default function SerieDetalle() {
  const { id } = useParams<Params>();
  const [serie, setSerie] = useState<Serie | null>(null);
  const [nuevoNombre, setNuevoNombre] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:3000/series/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener la serie");
        return res.json();
      })
      .then((data) => {
        setSerie(data);
        setNuevoNombre(data.nombre); 
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .catch((e: any) => setError(e.message));
  }, [id]);

  const handleGuardar = () => {
    if (!serie) return;

    fetch(`http://localhost:3000/series/${serie.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: nuevoNombre }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al actualizar el nombre");
        return res.json();
      })
      .then((updated) => {
        setSerie(updated);
        setSuccess("Nombre actualizado con éxito");
        setTimeout(() => setSuccess(null), 2000);
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .catch((e: any) => setError(e.message));
  };

  if (error) return <Alert variant="danger">Error: {error}</Alert>;
  if (!serie) return <p>Cargando serie...</p>;

  return (
    <div>
      <h2>Detalles de Serie</h2>

      <Stack gap={3} className="mt-3">
        <Form.Group>
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text"
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" onClick={handleGuardar}>
          Guardar cambios
        </Button>

        {success && (
          <Alert variant="success" className="mt-2">
            {success}
          </Alert>
        )}

        <p><strong>Temporadas:</strong> {serie.temporadas}</p>
        <p><strong>Estado:</strong> {serie.estado}</p>
      </Stack>
    </div>
  );
}
