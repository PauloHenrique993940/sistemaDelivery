"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { api } from "../services/api";

const money = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value || 0);

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      setOrders(await api.pedidos());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    try {
      await api.cancelarPedido(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main className="standalone-page">
      <div className="page-heading">
        <span className="eyebrow">ACOMPANHE SEUS PEDIDOS</span>
        <h1>Histórico de pedidos</h1>
        <p>Consulte seus pedidos, itens e status em um só lugar.</p>
      </div>
      {error && (
        <div className="alert">
          <span>{error}</span>
          <button onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}
      {loading ? (
        <div className="state-box">Carregando pedidos...</div>
      ) : orders.length === 0 ? (
        <div className="state-box">Nenhum pedido foi encontrado.</div>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-head">
                <div>
                  <span className="eyebrow">PEDIDO</span>
                  <h3>{order.codigo}</h3>
                </div>
                <span className={`status-badge status-${String(order.status).toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              <span className="order-date">{new Date(order.criadoEm).toLocaleString("pt-BR")}</span>
              <div className="order-items">
                {order.itens.map((item, index) => (
                  <span key={`${order.id}-${index}`}>
                    {item.quantidade}× {item.nome}
                  </span>
                ))}
              </div>
              <div className="order-card-footer">
                <b>{money(order.total)}</b>
                {order.status !== "CANCELADO" && (
                  <button className="text-button" onClick={() => cancel(order.id)}>
                    Cancelar pedido
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
