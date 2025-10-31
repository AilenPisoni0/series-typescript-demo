import { Card } from "react-bootstrap";

export default function Home() {
  return (
    <Card>
      <Card.Body>
        <Card.Title>Bienvenida/o</Card.Title>
        <Card.Text>
          Esta es una app de ejemplo para listar series y ver su detalle.
          Navegá al menú “Series” para comenzar.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}