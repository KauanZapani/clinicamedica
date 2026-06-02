/**
 * Clínica de Cirurgia Plástica — Utilitários de Banco de Dados
 *
 * Script auxiliar com funções utilitárias para manipulação dos dados
 * da clínica. Usado para consultas, formatações e validações.
 */

// Formata CPF: "12345678900" -> "123.456.789-00"
function formatCPF(cpf) {
  const digits = cpf.replace(/\D/g, "");
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

// Valida CPF
function validateCPF(cpf) {
  const digits = cpf.replace(/\D/g, "");
  if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(digits[i]) * (10 - i);
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(digits[i]) * (11 - i);
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  return remainder === parseInt(digits[10]);
}

// Formata telefone: "11999991111" -> "(11) 99999-1111"
function formatPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11)
    return digits.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  if (digits.length === 10)
    return digits.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  return phone;
}

// Formata valor em BRL: 1200 -> "R$ 1.200,00"
function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

// Formata data ISO para exibição: "2026-06-01T09:00:00Z" -> "01/06/2026 09:00"
function formatDate(isoString) {
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Status válidos para agendamentos
const APPOINTMENT_STATUS = ["pendente", "confirmado", "concluido", "cancelado"];

// Verifica se um status é válido
function isValidStatus(status) {
  return APPOINTMENT_STATUS.includes(status);
}

module.exports = {
  formatCPF,
  validateCPF,
  formatPhone,
  formatCurrency,
  formatDate,
  isValidStatus,
  APPOINTMENT_STATUS,
};
