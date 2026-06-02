/**
 * Clínica de Cirurgia Plástica — Ponto de Entrada da Aplicação
 *
 * Este arquivo representa o ponto de entrada da aplicação React.
 * O código-fonte real está em TypeScript (artifacts/clinica/src/main.tsx),
 * mas esta versão ilustra a estrutura principal em JavaScript puro.
 */

// Configuração da aplicação
const APP_CONFIG = {
  name: "Clínica de Cirurgia Plástica",
  version: "1.0.0",
  apiBaseUrl: "/api",
  defaultRole: null,
};

// Rotas da aplicação
const ROUTES = {
  home:         "/",
  clientes:     "/clientes",
  servicos:     "/servicos",
  agendamento:  "/agendamento",
  consulta:     "/consulta",
};

// Perfis de acesso
const ACCESS_ROLES = {
  recepcao: {
    name: "Recepção",
    password: "recepção21",
    permissions: {
      clientes: { view: true, create: true, edit: true, delete: false },
      servicos: { view: true, create: false, edit: false, delete: false },
      agendamentos: { view: true, create: true, edit: true, delete: true },
    },
  },
  administrador: {
    name: "Administrador",
    password: "kauan09",
    permissions: {
      clientes: { view: true, create: true, edit: true, delete: true },
      servicos: { view: true, create: true, edit: true, delete: true },
      agendamentos: { view: true, create: true, edit: true, delete: true },
    },
  },
};

// Verifica se o usuário tem permissão para determinada ação
function hasPermission(role, resource, action) {
  const roleConfig = ACCESS_ROLES[role];
  if (!roleConfig) return false;
  return roleConfig.permissions[resource]?.[action] ?? false;
}

// Formata data para exibição em português
function formatDate(isoString) {
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Formata valor monetário em Real brasileiro
function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

// Realiza chamada à API
async function apiRequest(endpoint, options = {}) {
  const url = `${APP_CONFIG.apiBaseUrl}${endpoint}`;
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) throw new Error(`Erro na requisição: ${response.status}`);
  if (response.status === 204) return null;
  return response.json();
}

// API — Clientes
const clientesAPI = {
  listar: (search) => apiRequest(`/clients${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  criar:  (dados) => apiRequest("/clients", { method: "POST", body: JSON.stringify(dados) }),
  editar: (id, dados) => apiRequest(`/clients/${id}`, { method: "PATCH", body: JSON.stringify(dados) }),
  excluir:(id) => apiRequest(`/clients/${id}`, { method: "DELETE" }),
};

// API — Serviços
const servicosAPI = {
  listar: () => apiRequest("/services"),
  criar:  (dados) => apiRequest("/services", { method: "POST", body: JSON.stringify(dados) }),
  editar: (id, dados) => apiRequest(`/services/${id}`, { method: "PATCH", body: JSON.stringify(dados) }),
  excluir:(id) => apiRequest(`/services/${id}`, { method: "DELETE" }),
};

// API — Agendamentos
const agendamentosAPI = {
  listar:  (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/appointments${query ? `?${query}` : ""}`);
  },
  criar:   (dados) => apiRequest("/appointments", { method: "POST", body: JSON.stringify(dados) }),
  editar:  (id, dados) => apiRequest(`/appointments/${id}`, { method: "PATCH", body: JSON.stringify(dados) }),
  excluir: (id) => apiRequest(`/appointments/${id}`, { method: "DELETE" }),
  consultar:(query) => apiRequest(`/appointments/lookup?query=${encodeURIComponent(query)}`),
};

// API — Dashboard
const dashboardAPI = {
  resumo: () => apiRequest("/dashboard/summary"),
};

module.exports = {
  APP_CONFIG,
  ROUTES,
  ACCESS_ROLES,
  hasPermission,
  formatDate,
  formatCurrency,
  clientesAPI,
  servicosAPI,
  agendamentosAPI,
  dashboardAPI,
};
