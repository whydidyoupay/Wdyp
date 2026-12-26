export function isPaid(s, p) {
  return s.payment_status === "paid" && s.id === p.sessionId && s.client_reference_id === p.orderNo
    && s.amount_total === p.amount && s.currency === p.currency.toLowerCase() && s.livemode === !p.test;
}
