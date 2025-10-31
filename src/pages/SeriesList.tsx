import { useEffect, useState } from "react";
import { ListGroup, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Trash } from "react-bootstrap-icons";

type Serie = {
  id: number,
  nombre: string,
  temporadas: number,
  estado: "En emisión" | "Finalizada" | "Cancelada"
}

export default function SeriesList() {

  const [series, setSeries] = useState<Serie[]>([])
  const [error, setError] = useState<string | null>(null)
 
  const [nombre, setNombre] = useState<string>("");
  const [temporadas, setTemporadas] = useState<number>(1);

  useEffect(() => {
    fetch("http://localhost:3000/series/")
      .then((res) => {
        if(!res.ok) throw new Error("No se pudieron obtener las series")
        return res.json()
      })
      .then((data) => setSeries(data))
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .catch((e: any) => setError(e.message))
  }, [])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const nuevaSerie = {nombre, temporadas};

    fetch("http://localhost:3000/series/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevaSerie),
    })
      .then((res) => {
        if(!res.ok) throw new Error("Error al crear la serie")
        return res.json()
      })
      .then((serieCreada: Serie) => {
        setSeries([...series, serieCreada]);
        setNombre("");
        setTemporadas(1);
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .catch((e: any) => setError(e.message))
  }

  const handleDelete = (id: number) => {
    if (!window.confirm("¿Seguro que querés eliminar esta serie?")) return;

    fetch(`http://localhost:3000/series/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al eliminar la serie");
        setSeries(series.filter((s) => s.id !== id));
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .catch((e: any) => setError(e.message));
  };

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>

  return (
    <>
      <h2>Series</h2>

      <h4>Serie nueva</h4>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formNombre" className="mb-2">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" value={nombre} required onChange={(e) => setNombre(e.target.value)}/>
        </Form.Group>

        <Form.Group controlId="formTemporadas" className="mb-2">
          <Form.Label>Temporadas</Form.Label>
          <Form.Control type="number" min="1" value={temporadas} required onChange={(e) => setTemporadas(Number(e.target.value))}/>
        </Form.Group>
        <Button type="submit" className="mt-2 mb-4">
          Agregar Serie
        </Button>
      </Form>


      <h4>Series disponibles</h4>
      <ListGroup>
        {series.map((s) => (
          <ListGroup.Item 
            key={s.id}
            className="d-flex justify-content-between align-items-center"
          >
            <Link
              to={`/series/${s.id}`}
              className="me-3 text-decoration-none text-dark"
            >
              <strong>{s.nombre}</strong> - Temporadas: {s.temporadas} - Estado: {s.estado}
            </Link>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleDelete(s.id)}
              aria-label="Eliminar"
            >
              <Trash />
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  );
}