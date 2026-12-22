// Mirrors backend/utils/pricing.js so the form can show an estimate. The server's figure is the one saved.
export function estimateFee({ service, counsellingType, participants, packages }) {
  if (!service) return { amount: null, note: '' };
  if (service.pricingType === 'quotation') return { amount: null, note: 'Fee confirmed by the center.' };
  if (counsellingType === 'Institutional') return { amount: null, note: 'Custom quotation for institutions.' };
  const n = Number(participants) || 1;
  if (counsellingType === 'Individual') {
    const p = packages.find((x) => x.category === 'individual' && !x.isCustom);
    return { amount: p ? p.price : null, note: p ? 'per session' : '' };
  }
  if (counsellingType === 'Family') {
    const p = packages.find((x) => x.category === 'family' && !x.isCustom);
    return { amount: p ? p.price : null, note: p ? 'per session' : '' };
  }
  const tier = packages.find(
    (x) => x.category === 'group' && !x.isCustom && n >= x.minParticipants && (x.maxParticipants == null || n <= x.maxParticipants)
  );
  return tier
    ? { amount: tier.price, note: `suggested starting price for ${tier.label}` }
    : { amount: null, note: 'Custom quotation for large groups.' };
}
