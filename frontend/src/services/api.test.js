import { api } from "./api";

describe("cliente da API", () => {
  afterEach(() => jest.restoreAllMocks());

  it("lista produtos usando a base /api", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [{ id: 1, nome: "Burger" }],
    });

    await expect(api.produtos()).resolves.toEqual([{ id: 1, nome: "Burger" }]);
    expect(fetch).toHaveBeenCalledWith(
      "/api/produtos",
      expect.objectContaining({ headers: expect.any(Object) }),
    );
  });

  it("propaga a mensagem de erro enviada pela API", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      status: 409,
      json: async () => ({ mensagem: "Estoque insuficiente." }),
    });

    await expect(api.criarPedido({})).rejects.toThrow("Estoque insuficiente.");
  });

  it("explica quando a API está indisponível", async () => {
    jest.spyOn(global, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(api.pedidos()).rejects.toThrow("Não foi possível conectar à API");
  });
});
