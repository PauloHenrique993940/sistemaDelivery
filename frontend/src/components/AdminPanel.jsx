"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, Users, Utensils } from "lucide-react";
import { api } from "../services/api";

const emptyProduct = {
  nome: "",
  descricao: "",
  categoria: "Hambúrgueres",
  preco: "",
  estoque: 0,
  imagemUrl: "",
};

export default function AdminPanel({ products, onProductsChanged }) {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadClients = () =>
    api
      .clientes()
      .then(setClients)
      .catch((error) => setMessage(error.message));
  useEffect(() => {
    loadClients();
  }, []);

  const saveProduct = async (event) => {
    event.preventDefault();
    try {
      const payload = { ...form, preco: Number(form.preco), estoque: Number(form.estoque) };
      if (editingId) await api.atualizarProduto(editingId, payload);
      else await api.criarProduto(payload);
      setForm(emptyProduct);
      setEditingId(null);
      setMessage("Produto salvo com sucesso.");
      await onProductsChanged();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const removeProduct = async (id) => {
    if (!window.confirm("Inativar este produto?")) return;
    try {
      await api.excluirProduto(id);
      setMessage("Produto inativado.");
      await onProductsChanged();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="admin-section" id="gestao">
      <div className="section-heading">
        <div>
          <span className="eyebrow">OPERAÇÃO</span>
          <h2>Gestão do delivery</h2>
        </div>
      </div>
      {message && <p className="admin-message">{message}</p>}
      <div className="admin-layout">
        <div className="admin-card">
          <div className="admin-card-title">
            <Utensils size={17} />
            <h3>{editingId ? "Editar produto" : "Novo produto"}</h3>
          </div>
          <form className="admin-form" onSubmit={saveProduct}>
            <input
              required
              placeholder="Nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
            />
            <textarea
              required
              placeholder="Descrição"
              value={form.descricao}
              onChange={(e) => setForm({ ...form, descricao: e.target.value })}
            />
            <select
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
            >
              {["Hambúrgueres", "Acompanhamentos", "Bebidas", "Sobremesas"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <div className="admin-inline">
              <input
                required
                min="0"
                step="0.01"
                type="number"
                placeholder="Preço"
                value={form.preco}
                onChange={(e) => setForm({ ...form, preco: e.target.value })}
              />
              <input
                required
                min="0"
                type="number"
                placeholder="Estoque"
                value={form.estoque}
                onChange={(e) => setForm({ ...form, estoque: e.target.value })}
              />
            </div>
            <input
              type="url"
              placeholder="URL da imagem (opcional)"
              value={form.imagemUrl}
              onChange={(e) => setForm({ ...form, imagemUrl: e.target.value })}
            />
            <div className="admin-actions">
              <button className="primary-button" type="submit">
                {editingId ? (
                  "Salvar alterações"
                ) : (
                  <>
                    <Plus size={16} /> Adicionar produto
                  </>
                )}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyProduct);
                  }}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
        <div className="admin-card">
          <div className="admin-card-title">
            <Utensils size={17} />
            <h3>Produtos cadastrados</h3>
          </div>
          <div className="admin-list">
            {products.map((product) => (
              <div className="admin-list-row" key={product.id}>
                <span>
                  <b>{product.nome}</b>
                  <small>
                    {product.estoque} em estoque · R$ {Number(product.preco).toFixed(2)}
                  </small>
                </span>
                <div>
                  <button
                    className="icon-button"
                    aria-label={`Editar ${product.nome}`}
                    onClick={() => {
                      setEditingId(product.id);
                      setForm({
                        nome: product.nome,
                        descricao: product.descricao,
                        categoria: product.categoria,
                        preco: product.preco,
                        estoque: product.estoque,
                        imagemUrl: product.imagemUrl || "",
                      });
                    }}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    className="icon-button danger"
                    aria-label={`Inativar ${product.nome}`}
                    onClick={() => removeProduct(product.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="admin-card">
          <div className="admin-card-title">
            <Users size={17} />
            <h3>Clientes cadastrados</h3>
          </div>
          <div className="admin-list">
            {clients.map((client) => (
              <div className="admin-list-row" key={client.id}>
                <span>
                  <b>{client.nome}</b>
                  <small>
                    {client.email}
                    <br />
                    {client.cidade}
                  </small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
