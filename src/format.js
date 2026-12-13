'use strict';

function formatPhone(raw) {
  const digits = String(raw).replace(/\D/g, '');
  const ten = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (ten.length !== 10) {
    throw new RangeError(`invalid US phone number: expected 10 digits, got ${ten.length}`);
  }
  return `(${ten.slice(0, 3)}) ${ten.slice(3, 6)}-${ten.slice(6)}`;
}

function maskPhone(raw) {
  const formatted = formatPhone(raw);
  return `(***) ***-${formatted.slice(-4)}`;
}

module.exports = { formatPhone, maskPhone };
