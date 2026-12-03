"use client";

import { useEffect, useState } from "react";
import AdminPanel from "../../components/AdminPanel";
import { api } from "../../services/api";

export default function Gestao() {
  const [products, setProducts] = useState([]);
  const load = () =>
    api.produtos().then((data) => setProducts(data.filter((product) => product.ativo)));
  useEffect(() => {
    load();
  }, []);
  return (
    <main className="standalone-page">
      <div className="page-heading">
        <span className="eyebrow">OPERAÇÃO</span>
        <h1>Gestão do delivery</h1>
        <p>Cadastre produtos, atualize estoque e consulte clientes.</p>
      </div>
      <AdminPanel products={products} onProductsChanged={load} />
    </main>
  );
}
