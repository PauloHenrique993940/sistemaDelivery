"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { api } from "../services/api";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .clientes()
      .then(setClients)
      .catch((e) => setError(e.message));
  }, []);
  return (
    <main className="standalone-page">
      <div className="page-heading">
        <span className="eyebrow">RELACIONAMENTO</span>
        <h1>Clientes</h1>
        <p>Base de clientes cadastrados no delivery.</p>
      </div>
      {error && <div className="alert">{error}</div>}
      {clients.length === 0 && !error ? (
        <div className="state-box">Nenhum cliente cadastrado.</div>
      ) : (
        <div className="client-grid">
          {clients.map((client) => (
            <article className="client-card" key={client.id}>
              <Users size={20} />
              <h3>{client.nome}</h3>
              <p>{client.email}</p>
              <span>{client.telefone}</span>
              <small>
                {client.logradouro}, {client.numero} · {client.cidade}
              </small>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
