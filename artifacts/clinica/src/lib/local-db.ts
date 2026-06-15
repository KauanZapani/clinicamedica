export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  birthDate: string | null;
  address: string | null;
  notes: string | null;
  createdAt: string;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: string;
  active: boolean;
  createdAt: string;
}

export interface Appointment {
  id: number;
  clientId: number;
  serviceId: number;
  scheduledAt: string;
  status: string;
  notes: string | null;
  createdAt: string;
}

export interface AppointmentView extends Appointment {
  clientName: string;
  serviceName: string;
  servicePrice: number;
}

export interface DashboardSummary {
  totalClients: number;
  appointmentsToday: number;
  confirmedAppointments: number;
  totalRevenue: number;
  recentAppointments: AppointmentView[];
}

const KEYS = {
  clients: "clinica_clients",
  services: "clinica_services",
  appointments: "clinica_appointments",
  seeded: "clinica_seeded_v2",
};

const SEED_CLIENTS: Client[] = [
  { id: 1, name: "Ana Silva", email: "ana.silva@email.com", phone: "(11) 98765-4321", cpf: "123.456.789-01", birthDate: "1990-03-15", address: "Rua das Flores, 123 - São Paulo", notes: "Paciente desde 2022", createdAt: "2024-01-10T08:00:00Z" },
  { id: 2, name: "Carlos Souza", email: "carlos.souza@email.com", phone: "(11) 91234-5678", cpf: "234.567.890-12", birthDate: "1985-07-22", address: "Av. Paulista, 456 - São Paulo", notes: null, createdAt: "2024-02-15T09:00:00Z" },
  { id: 3, name: "Mariana Costa", email: "mariana.costa@email.com", phone: "(21) 99876-5432", cpf: "345.678.901-23", birthDate: "1995-11-08", address: "Rua do Rio, 789 - Rio de Janeiro", notes: "Alergia a látex", createdAt: "2024-03-20T10:00:00Z" },
  { id: 4, name: "Roberto Lima", email: "roberto.lima@email.com", phone: "(31) 98888-7777", cpf: "456.789.012-34", birthDate: "1978-04-30", address: "Av. Afonso Pena, 321 - Belo Horizonte", notes: null, createdAt: "2024-04-05T11:00:00Z" },
  { id: 5, name: "Fernanda Oliveira", email: "fernanda.oliveira@email.com", phone: "(11) 97777-6666", cpf: "567.890.123-45", birthDate: "1992-09-14", address: "Rua Augusta, 654 - São Paulo", notes: "Hipertensa controlada", createdAt: "2024-05-12T12:00:00Z" },
];

const SEED_SERVICES: Service[] = [
  { id: 1, name: "Consulta de Avaliação", description: "Avaliação inicial com o cirurgião", price: 300, durationMinutes: 60, category: "Avaliação", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 2, name: "Rinoplastia", description: "Cirurgia estética e/ou funcional do nariz", price: 8500, durationMinutes: 180, category: "Cirurgia", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 3, name: "Lipoaspiração", description: "Remoção de gordura localizada por sucção", price: 6000, durationMinutes: 150, category: "Cirurgia", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 4, name: "Mamoplastia de Aumento", description: "Aumento dos seios com implante de silicone", price: 9000, durationMinutes: 180, category: "Cirurgia", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 5, name: "Bichectomia", description: "Retirada das bolas de Bichat para afinar o rosto", price: 3500, durationMinutes: 90, category: "Cirurgia Facial", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 6, name: "Botox", description: "Aplicação de toxina botulínica para suavizar rugas", price: 800, durationMinutes: 30, category: "Estética", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 7, name: "Preenchimento Facial", description: "Preenchimento com ácido hialurônico", price: 1200, durationMinutes: 45, category: "Estética", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 8, name: "Abdominoplastia", description: "Cirurgia para retirada de excesso de pele abdominal", price: 12000, durationMinutes: 240, category: "Cirurgia", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 9, name: "Blefaroplastia", description: "Cirurgia das pálpebras para rejuvenescimento do olhar", price: 7500, durationMinutes: 120, category: "Cirurgia Facial", active: true, createdAt: "2024-01-01T00:00:00Z" },
  { id: 10, name: "Peeling Químico", description: "Esfoliação química para renovação da pele", price: 500, durationMinutes: 60, category: "Estética", active: true, createdAt: "2024-01-01T00:00:00Z" },
];

const SEED_APPOINTMENTS: Appointment[] = [
  { id: 1, clientId: 1, serviceId: 1, scheduledAt: "2026-06-15T09:00:00Z", status: "confirmado", notes: "Primeira consulta", createdAt: "2026-06-01T00:00:00Z" },
  { id: 2, clientId: 2, serviceId: 2, scheduledAt: "2026-06-15T14:00:00Z", status: "pendente", notes: null, createdAt: "2026-06-02T00:00:00Z" },
  { id: 3, clientId: 3, serviceId: 6, scheduledAt: "2026-06-16T10:00:00Z", status: "confirmado", notes: "Retorno", createdAt: "2026-06-03T00:00:00Z" },
  { id: 4, clientId: 4, serviceId: 3, scheduledAt: "2026-06-17T08:00:00Z", status: "pendente", notes: null, createdAt: "2026-06-04T00:00:00Z" },
  { id: 5, clientId: 5, serviceId: 7, scheduledAt: "2026-06-10T11:00:00Z", status: "concluido", notes: "Procedimento realizado com sucesso", createdAt: "2026-05-20T00:00:00Z" },
  { id: 6, clientId: 1, serviceId: 5, scheduledAt: "2026-06-05T09:30:00Z", status: "concluido", notes: null, createdAt: "2026-05-15T00:00:00Z" },
  { id: 7, clientId: 2, serviceId: 10, scheduledAt: "2026-06-20T15:00:00Z", status: "pendente", notes: "Aguardando exames", createdAt: "2026-06-06T00:00:00Z" },
  { id: 8, clientId: 3, serviceId: 4, scheduledAt: "2026-06-03T08:00:00Z", status: "cancelado", notes: "Paciente desmarcou", createdAt: "2026-05-10T00:00:00Z" },
];

function get<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function set<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

function ensureSeeded(): void {
  if (localStorage.getItem(KEYS.seeded)) return;
  set(KEYS.clients, SEED_CLIENTS);
  set(KEYS.services, SEED_SERVICES);
  set(KEYS.appointments, SEED_APPOINTMENTS);
  localStorage.setItem(KEYS.seeded, "1");
}

function joinAppointment(a: Appointment, clients: Client[], services: Service[]): AppointmentView {
  const client = clients.find((c) => c.id === a.clientId);
  const service = services.find((s) => s.id === a.serviceId);
  return {
    ...a,
    clientName: client?.name ?? "Desconhecido",
    serviceName: service?.name ?? "Desconhecido",
    servicePrice: service?.price ?? 0,
  };
}

export const db = {
  clients: {
    list(search?: string): Client[] {
      ensureSeeded();
      const all = get<Client>(KEYS.clients);
      if (!search) return all;
      const q = search.toLowerCase();
      return all.filter(
        (c) => c.name.toLowerCase().includes(q) || c.cpf.includes(q)
      );
    },
    create(data: Omit<Client, "id" | "createdAt">): Client {
      ensureSeeded();
      const all = get<Client>(KEYS.clients);
      const next: Client = { ...data, id: Date.now(), createdAt: new Date().toISOString() };
      set(KEYS.clients, [...all, next]);
      return next;
    },
    update(id: number, data: Partial<Client>): Client {
      const all = get<Client>(KEYS.clients);
      const updated = all.map((c) => (c.id === id ? { ...c, ...data } : c));
      set(KEYS.clients, updated);
      return updated.find((c) => c.id === id)!;
    },
    delete(id: number): void {
      const all = get<Client>(KEYS.clients);
      set(KEYS.clients, all.filter((c) => c.id !== id));
    },
  },

  services: {
    list(): Service[] {
      ensureSeeded();
      return get<Service>(KEYS.services);
    },
    create(data: Omit<Service, "id" | "createdAt">): Service {
      ensureSeeded();
      const all = get<Service>(KEYS.services);
      const next: Service = { ...data, id: Date.now(), createdAt: new Date().toISOString() };
      set(KEYS.services, [...all, next]);
      return next;
    },
    update(id: number, data: Partial<Service>): Service {
      const all = get<Service>(KEYS.services);
      const updated = all.map((s) => (s.id === id ? { ...s, ...data } : s));
      set(KEYS.services, updated);
      return updated.find((s) => s.id === id)!;
    },
    delete(id: number): void {
      const all = get<Service>(KEYS.services);
      set(KEYS.services, all.filter((s) => s.id !== id));
    },
  },

  appointments: {
    list(params?: { status?: string; date?: string }): AppointmentView[] {
      ensureSeeded();
      let all = get<Appointment>(KEYS.appointments);
      const clients = get<Client>(KEYS.clients);
      const services = get<Service>(KEYS.services);
      if (params?.status) all = all.filter((a) => a.status === params.status);
      if (params?.date) all = all.filter((a) => a.scheduledAt.startsWith(params.date!));
      return all
        .map((a) => joinAppointment(a, clients, services))
        .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime());
    },
    lookup(query: string): AppointmentView[] {
      ensureSeeded();
      const clients = get<Client>(KEYS.clients);
      const services = get<Service>(KEYS.services);
      const all = get<Appointment>(KEYS.appointments);
      const q = query.toLowerCase();
      const matchedIds = new Set(
        clients
          .filter((c) => c.name.toLowerCase().includes(q) || c.cpf.includes(q))
          .map((c) => c.id)
      );
      return all
        .filter((a) => matchedIds.has(a.clientId))
        .map((a) => joinAppointment(a, clients, services));
    },
    create(data: Omit<Appointment, "id" | "createdAt">): Appointment {
      ensureSeeded();
      const all = get<Appointment>(KEYS.appointments);
      const next: Appointment = { ...data, id: Date.now(), createdAt: new Date().toISOString() };
      set(KEYS.appointments, [...all, next]);
      return next;
    },
    update(id: number, data: Partial<Appointment>): Appointment {
      const all = get<Appointment>(KEYS.appointments);
      const updated = all.map((a) => (a.id === id ? { ...a, ...data } : a));
      set(KEYS.appointments, updated);
      return updated.find((a) => a.id === id)!;
    },
    delete(id: number): void {
      const all = get<Appointment>(KEYS.appointments);
      set(KEYS.appointments, all.filter((a) => a.id !== id));
    },
  },

  dashboard: {
    summary(): DashboardSummary {
      ensureSeeded();
      const clients = get<Client>(KEYS.clients);
      const services = get<Service>(KEYS.services);
      const appointments = get<Appointment>(KEYS.appointments);
      const todayStr = new Date().toISOString().slice(0, 10);
      const appointmentsToday = appointments.filter((a) =>
        a.scheduledAt.startsWith(todayStr)
      ).length;
      const confirmed = appointments.filter((a) => a.status === "confirmado" || a.status === "concluido");
      const totalRevenue = confirmed.reduce((sum, a) => {
        const svc = services.find((s) => s.id === a.serviceId);
        return sum + (svc?.price ?? 0);
      }, 0);
      const recent = appointments
        .slice()
        .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
        .slice(0, 5)
        .map((a) => joinAppointment(a, clients, services));
      return {
        totalClients: clients.length,
        appointmentsToday,
        confirmedAppointments: appointments.filter((a) => a.status === "confirmado").length,
        totalRevenue,
        recentAppointments: recent,
      };
    },
  },
};
