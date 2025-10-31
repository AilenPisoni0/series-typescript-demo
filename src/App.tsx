import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import SeriesList from "./pages/SeriesList";
import SerieDetalle from "./pages/SerieDetalle";
import NotFound from "./pages/NotFound";

function App() {

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="series" element={<SeriesList />} />
          <Route path="series/:id" element={<SerieDetalle />} />
          <Route path="tienda" element={<Navigate to="/series" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
