"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { api } from "../services/api";

const money = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value || 0);

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .produtos()
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  const visible = useMemo(
    () => products.filter((p) => p.ativo && p.nome.toLowerCase().includes(search.toLowerCase())),
    [products, search],
  );
  return (
    <main className="standalone-page">
      <div className="page-heading">
        <span className="eyebrow">CARDÁPIO COMPLETO</span>
        <h1>Escolha seu pedido</h1>
        <p>Produtos preparados na hora, com estoque atualizado pela API.</p>
        <label className="search-box page-search">
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar no cardápio"
          />
        </label>
      </div>
      {error && <div className="alert">{error}</div>}
      {loading ? (
        <div className="state-box">Carregando cardápio...</div>
      ) : visible.length === 0 ? (
        <div className="state-box">Nenhum produto encontrado.</div>
      ) : (
        <div className="product-grid">
          {visible.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={
                    product.imagemUrl ||
                    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80"
                  }
                  alt={product.nome}
                  loading="lazy"
                />
                <span className="product-number">0{index + 1}</span>
                <button
                  className="add-button"
                  disabled={product.estoque <= 0}
                  onClick={() => (window.location.href = "/#cardapio")}
                  aria-label={`Adicionar ${product.nome}`}
                >
                  <ShoppingBag size={17} />
                </button>
              </div>
              <div className="product-info">
                <span className="product-category">{product.categoria}</span>
                <div className="product-title">
                  <h3>{product.nome}</h3>
                  <b>{money(product.preco)}</b>
                </div>
                <p>{product.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
