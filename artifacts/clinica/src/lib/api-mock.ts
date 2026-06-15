/**
 * Mock da API para GitHub Pages.
 * Exporta as mesmas funções que @workspace/api-client-react,
 * mas usa localStorage em vez de um servidor.
 * O vite.github.config.ts substitui os imports automaticamente na build.
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { db } from "./local-db";

// ─── Query Keys ────────────────────────────────────────────────────────────────

export const getListClientsQueryKey = () => ["clients"] as const;
export const getListServicesQueryKey = () => ["services"] as const;
export const getListAppointmentsQueryKey = () => ["appointments"] as const;

// ─── Clientes ─────────────────────────────────────────────────────────────────

export function useListClients(params?: { search?: string }) {
  return useQuery({
    queryKey: [...getListClientsQueryKey(), params?.search ?? ""],
    queryFn: () => Promise.resolve(db.clients.list(params?.search)),
  });
}

export function useCreateClient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: any }) =>
      Promise.resolve(db.clients.create(data)),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListClientsQueryKey() }),
  });
}

export function useUpdateClient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      Promise.resolve(db.clients.update(id, data)),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListClientsQueryKey() }),
  });
}

export function useDeleteClient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number }) => {
      db.clients.delete(id);
      return Promise.resolve();
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListClientsQueryKey() }),
  });
}

// ─── Serviços ─────────────────────────────────────────────────────────────────

export function useListServices() {
  return useQuery({
    queryKey: getListServicesQueryKey(),
    queryFn: () => Promise.resolve(db.services.list()),
  });
}

export function useCreateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: any }) =>
      Promise.resolve(db.services.create(data)),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListServicesQueryKey() }),
  });
}

export function useUpdateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      Promise.resolve(db.services.update(id, data)),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListServicesQueryKey() }),
  });
}

export function useDeleteService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number }) => {
      db.services.delete(id);
      return Promise.resolve();
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListServicesQueryKey() }),
  });
}

// ─── Agendamentos ─────────────────────────────────────────────────────────────

export function useListAppointments(params?: { status?: string; date?: string }) {
  return useQuery({
    queryKey: [...getListAppointmentsQueryKey(), params?.status ?? "", params?.date ?? ""],
    queryFn: () => Promise.resolve(db.appointments.list(params)),
  });
}

export function useCreateAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: any }) =>
      Promise.resolve(db.appointments.create(data)),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListAppointmentsQueryKey() }),
  });
}

export function useUpdateAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      Promise.resolve(db.appointments.update(id, data)),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListAppointmentsQueryKey() }),
  });
}

export function useDeleteAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number }) => {
      db.appointments.delete(id);
      return Promise.resolve();
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: getListAppointmentsQueryKey() }),
  });
}

export function useLookupAppointments(
  params: { query: string },
  options?: { query?: { enabled?: boolean } }
) {
  return useQuery({
    queryKey: ["appointments", "lookup", params.query],
    queryFn: () => Promise.resolve(db.appointments.lookup(params.query)),
    enabled: options?.query?.enabled ?? true,
  });
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export function useGetDashboardSummary() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: () => Promise.resolve(db.dashboard.summary()),
  });
}
