'use strict';

const { formatPhone, maskPhone } = require('./format');

function buildReminder(customer, visit) {
  const phone = formatPhone(customer.phone);
  console.log(`Sending reminder to ${customer.name} at ${maskPhone(customer.phone)}`);
  return {
    to: phone,
    message: `Hi ${customer.firstName}, Rocket City Lawn & Pest visits on ${visit.date} between ${visit.window}. Reply C to confirm.`,
  };
}

module.exports = { buildReminder };
