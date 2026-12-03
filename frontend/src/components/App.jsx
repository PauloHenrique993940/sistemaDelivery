"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import AdminPanel from "./AdminPanel";
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  X,
  ArrowRight,
  Clock3,
  MapPin,
  Check,
  Utensils,
  ReceiptText,
} from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value || 0);
const categories = ["Todos", "Hambúrgueres", "Acompanhamentos", "Bebidas", "Sobremesas"];

export default function App() {
  const [products, setProducts] = useState([]),
    [cart, setCart] = useState({}),
    [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState(""),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const [cartOpen, setCartOpen] = useState(false),
    [checkout, setCheckout] = useState(false),
    [receipt, setReceipt] = useState(null);
  const [customer, setCustomer] = useState({
    nome: "",
    telefone: "",
    email: "",
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "Caxias do Sul",
    cep: "",
  });
  const [saving, setSaving] = useState(false);
  const [orders, setOrders] = useState([]),
    [ordersLoading, setOrdersLoading] = useState(false),
    [ordersError, setOrdersError] = useState("");
  const loadProducts = () =>
    api
      .produtos()
      .then((data) => setProducts(data.filter((p) => p.ativo)))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  useEffect(() => {
    loadProducts();
  }, []);
  async function loadOrders() {
    setOrdersLoading(true);
    setOrdersError("");
    try {
      setOrders(await api.pedidos());
    } catch (e) {
      setOrdersError(e.message);
    } finally {
      setOrdersLoading(false);
    }
  }
  const cancelOrder = async (id) => {
    try {
      await api.cancelarPedido(id);
      await Promise.all([loadOrders(), loadProducts()]);
    } catch (e) {
      setOrdersError(e.message);
    }
  };
  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "Todos" || p.categoria === category) &&
          p.nome.toLowerCase().includes(search.toLowerCase()),
      ),
    [products, category, search],
  );
  const rows = Object.values(cart),
    count = rows.reduce((sum, row) => sum + row.quantity, 0),
    total = rows.reduce((sum, row) => sum + row.quantity * Number(row.product.preco), 0);
  const add = (product) =>
    setCart((old) => {
      const current = old[product.id]?.quantity || 0;
      if (current >= product.estoque) return old;
      return { ...old, [product.id]: { product, quantity: current + 1 } };
    });
  const change = (id, delta) =>
    setCart((old) => {
      const next = { ...old };
      const quantity = (next[id]?.quantity || 0) + delta;
      if (quantity <= 0) delete next[id];
      else next[id] = { ...next[id], quantity: Math.min(quantity, next[id].product.estoque) };
      return next;
    });
  async function finish(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const saved = await api.criarCliente(customer);
      const order = await api.criarPedido({
        clienteId: saved.id,
        itens: rows.map((row) => ({
          produtoId: row.product.id,
          quantidade: row.quantity,
        })),
      });
      setReceipt(order);
      setOrders((current) => [order, ...current.filter((item) => item.id !== order.id)]);
      setCart({});
      setCheckout(false);
      await loadProducts();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a href="#inicio" className="brand">
          <span className="brand-mark">
            <Utensils size={18} />
          </span>
          <span>
            raiz<span className="brand-dot">.</span>
            <small>COZINHA ARTESANAL</small>
          </span>
        </a>
        <nav className="top-nav">
          <a href="/produtos">Cardápio</a>
          <a href="#sobre">Nossa cozinha</a>
          <a href="#entrega">Entrega</a>
          <a href="/pedidos">Meus pedidos</a>
          <a href="/gestao">Gestão</a>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={18} />
          <span className="cart-label">Sacola</span>
          <b>{count}</b>
        </button>
      </header>
      <main id="inicio">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> FEITO COM CALMA, SERVIDO COM CARINHO
            </span>
            <h1>
              Comida de verdade.
              <br />
              <em>Do nosso jeito.</em>
            </h1>
            <p>
              Ingredientes frescos, receitas da casa e aquele cuidado que você sente na primeira
              mordida.
            </p>
            <a className="hero-cta" href="#cardapio">
              Ver o cardápio <ArrowRight size={17} />
            </a>
            <div className="hero-meta">
              <span>
                <Clock3 size={15} /> 35–50 min
              </span>
              <i />
              <span>
                <MapPin size={15} /> Caxias do Sul
              </span>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-label">
              <span>01 / NOSSA ESPECIALIDADE</span>
              <b>O clássico da casa</b>
            </div>
          </div>
        </section>
        <section className="menu-section" id="cardapio">
          <div className="section-heading">
            <div>
              <span className="eyebrow">ESCOLHIDO A DEDO, PREPARADO NA HORA</span>
              <h2>O que vai ser hoje?</h2>
            </div>
            <label className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar no cardápio"
              />
            </label>
          </div>
          <div className="category-row">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "category active" : "category"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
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
            <div className="state-box">Preparando o cardápio…</div>
          ) : visible.length === 0 ? (
            <div className="state-box">Não encontramos itens por aqui. Tente outra busca.</div>
          ) : (
            <div className="product-grid">
              {visible.map((product, index) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      src={
                        product.imagemUrl ||
                        `https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80`
                      }
                      alt={product.nome}
                      loading="lazy"
                    />
                    <span className="product-number">0{index + 1}</span>
                    <button
                      aria-label={`Adicionar ${product.nome}`}
                      onClick={() => add(product)}
                      className="add-button"
                      disabled={
                        product.estoque <= 0 || (cart[product.id]?.quantity || 0) >= product.estoque
                      }
                    >
                      <Plus size={19} />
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
        </section>
        <section className="about-strip" id="sobre">
          <div className="about-leaf">✳</div>
          <div>
            <span className="eyebrow">NOSSA COZINHA</span>
            <h2>
              Da escolha do ingrediente
              <br />
              ao cuidado de cada detalhe.
            </h2>
          </div>
          <p>
            A gente acredita que comida boa aproxima. Por isso, cada receita é feita aqui, com
            ingredientes frescos e respeito ao tempo de cada preparo.
          </p>
        </section>
        <section className="delivery-strip" id="entrega">
          <span>
            <MapPin size={18} /> Caxias do Sul e região
          </span>
          <span>
            <Clock3 size={18} /> Ter a dom · 18h às 23h
          </span>
          <span>
            Entrega com carinho <span className="asterisk">✳</span>
          </span>
        </section>
        <section className="orders-section" id="pedidos">
          <div className="section-heading orders-heading">
            <div>
              <span className="eyebrow">ACOMPANHE DE PERTO</span>
              <h2>Meus pedidos</h2>
            </div>
            <button className="secondary-button" onClick={loadOrders} disabled={ordersLoading}>
              {ordersLoading ? "Atualizando..." : "Atualizar pedidos"}
            </button>
          </div>
          {ordersError && (
            <div className="alert">
              <span>{ordersError}</span>
              <button onClick={() => setOrdersError("")}>
                <X size={16} />
              </button>
            </div>
          )}
          {ordersLoading && !orders.length ? (
            <div className="state-box">Buscando seus pedidos...</div>
          ) : orders.length === 0 ? (
            <div className="state-box">Seus pedidos confirmados aparecerão aqui.</div>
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
                  <span className="order-date">
                    {new Date(order.criadoEm).toLocaleString("pt-BR")}
                  </span>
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
                      <button className="text-button" onClick={() => cancelOrder(order.id)}>
                        Cancelar pedido
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <AdminPanel products={products} onProductsChanged={loadProducts} />
      </main>
      <footer>
        <a href="#inicio" className="brand footer-brand">
          <span className="brand-mark">
            <Utensils size={17} />
          </span>
          <span>
            raiz<span className="brand-dot">.</span>
            <small>COZINHA ARTESANAL</small>
          </span>
        </a>
        <span>Comida de verdade, feita por gente de verdade.</span>
        <span>© Raiz 2026</span>
      </footer>

      {cartOpen && (
        <div
          className="overlay"
          onMouseDown={(e) => e.target === e.currentTarget && setCartOpen(false)}
        >
          <aside className="drawer">
            <div className="drawer-head">
              <div>
                <span className="eyebrow">SEU PEDIDO</span>
                <h2>
                  Sua sacola <small>({count})</small>
                </h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setCartOpen(false)}
                aria-label="Fechar sacola"
              >
                <X />
              </button>
            </div>
            {rows.length ? (
              <>
                <div className="cart-items">
                  {rows.map(({ product, quantity }) => (
                    <div className="cart-row" key={product.id}>
                      <img src={product.imagemUrl} alt="" />
                      <div className="cart-row-info">
                        <b>{product.nome}</b>
                        <span>{money(product.preco)}</span>
                        <div className="quantity-control">
                          <button onClick={() => change(product.id, -1)} aria-label="Diminuir">
                            <Minus size={13} />
                          </button>
                          <span>{quantity}</span>
                          <button onClick={() => change(product.id, 1)} aria-label="Aumentar">
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <strong>{money(Number(product.preco) * quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <b>{money(total)}</b>
                  </div>
                  <div>
                    <span>Entrega</span>
                    <b>A combinar</b>
                  </div>
                  <div className="total-line">
                    <span>Total</span>
                    <b>{money(total)}</b>
                  </div>
                  <button
                    className="primary-button"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckout(true);
                    }}
                  >
                    Continuar para entrega <ArrowRight size={17} />
                  </button>
                  <p className="small-note">O valor da entrega será confirmado no atendimento.</p>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <ShoppingBag size={30} />
                <h3>Sua sacola está vazia</h3>
                <p>Escolha algo gostoso para começar.</p>
                <button className="primary-button" onClick={() => setCartOpen(false)}>
                  Explorar cardápio
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
      {checkout && (
        <div className="overlay">
          <div className="modal">
            <div className="drawer-head">
              <div>
                <span className="eyebrow">QUASE LÁ</span>
                <h2>Onde entregamos?</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setCheckout(false)}
                aria-label="Fechar"
              >
                <X />
              </button>
            </div>
            <p className="modal-intro">
              Preencha seus dados para confirmar o pedido. Levamos seu pedido fresquinho até você.
            </p>
            <form className="checkout-form" onSubmit={finish}>
              <label className="full">
                Nome completo
                <input
                  required
                  maxLength="120"
                  value={customer.nome}
                  onChange={(e) => setCustomer({ ...customer, nome: e.target.value })}
                  placeholder="Como podemos te chamar?"
                />
              </label>
              <label>
                Telefone
                <input
                  required
                  value={customer.telefone}
                  onChange={(e) => setCustomer({ ...customer, telefone: e.target.value })}
                  placeholder="(54) 99999-9999"
                />
              </label>
              <label>
                E-mail
                <input
                  required
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="voce@email.com"
                />
              </label>
              <label className="full">
                Rua / Avenida
                <input
                  required
                  value={customer.logradouro}
                  onChange={(e) => setCustomer({ ...customer, logradouro: e.target.value })}
                  placeholder="Nome da rua"
                />
              </label>
              <label>
                Número
                <input
                  required
                  value={customer.numero}
                  onChange={(e) => setCustomer({ ...customer, numero: e.target.value })}
                  placeholder="Nº"
                />
              </label>
              <label>
                Complemento
                <input
                  value={customer.complemento}
                  onChange={(e) => setCustomer({ ...customer, complemento: e.target.value })}
                  placeholder="Apto, bloco…"
                />
              </label>
              <label>
                Bairro
                <input
                  required
                  value={customer.bairro}
                  onChange={(e) => setCustomer({ ...customer, bairro: e.target.value })}
                  placeholder="Seu bairro"
                />
              </label>
              <label>
                CEP
                <input
                  required
                  value={customer.cep}
                  onChange={(e) => setCustomer({ ...customer, cep: e.target.value })}
                  placeholder="95000-000"
                />
              </label>
              <label className="full">
                Cidade
                <input
                  required
                  value={customer.cidade}
                  onChange={(e) => setCustomer({ ...customer, cidade: e.target.value })}
                />
              </label>
              {error && <div className="alert full">{error}</div>}
              <div className="form-total full">
                <span>{count} itens · Total do pedido</span>
                <b>{money(total)}</b>
              </div>
              <button className="primary-button full" disabled={saving}>
                {saving ? "Confirmando…" : "Confirmar pedido"} <ArrowRight size={17} />
              </button>
              <p className="small-note full">
                Pagamento combinado diretamente na entrega. Nenhum pagamento online é solicitado.
              </p>
            </form>
          </div>
        </div>
      )}
      {receipt && (
        <div className="overlay">
          <div className="modal receipt-modal">
            <div className="receipt-success">
              <span>
                <Check size={27} />
              </span>
              <div className="eyebrow">PEDIDO CONFIRMADO</div>
              <h2>Já estamos preparando!</h2>
              <p>Obrigado, {receipt.cliente.nome}. Seu pedido foi recebido com carinho.</p>
            </div>
            <div className="receipt-code">
              <span>COMPROVANTE</span>
              <b>{receipt.codigo}</b>
              <small>{new Date(receipt.criadoEm).toLocaleString("pt-BR")}</small>
            </div>
            <div className="receipt-items">
              {receipt.itens.map((item, i) => (
                <div key={i}>
                  <span>
                    {item.quantidade}× {item.nome}
                  </span>
                  <b>{money(item.subtotal)}</b>
                </div>
              ))}
            </div>
            <div className="receipt-total">
              <span>Total</span>
              <b>{money(receipt.total)}</b>
            </div>
            <div className="receipt-address">
              <MapPin size={17} />
              <span>
                {receipt.cliente.logradouro}, {receipt.cliente.numero} · {receipt.cliente.bairro},{" "}
                {receipt.cliente.cidade}
              </span>
            </div>
            <div className="receipt-actions">
              <button className="secondary-button" onClick={() => window.print()}>
                <ReceiptText size={16} /> Imprimir comprovante
              </button>
              <button
                className="primary-button"
                onClick={() => {
                  setReceipt(null);
                  setError("");
                }}
              >
                Voltar ao cardápio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
