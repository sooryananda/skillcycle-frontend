export function getSessionListings() {
  try {
    return JSON.parse(sessionStorage.getItem('session_listings') || '[]');
  } catch { return []; }
}

export function saveSessionListings(list) {
  try { sessionStorage.setItem('session_listings', JSON.stringify(list)); } catch {}
}

export function addSessionListing(listing) {
  const list = getSessionListings();
  list.push(listing);
  saveSessionListings(list);
}

export function getSessionListingById(id) {
  const list = getSessionListings();
  return list.find((l) => String(l.id) === String(id)) || null;
}

export function getMySessionListings(userId) {
  const list = getSessionListings();
  return list.filter((l) => l.userId === userId);
}

export function addSessionPurchase(purchase) {
  try {
    const key = 'session_purchases';
    const all = JSON.parse(sessionStorage.getItem(key) || '[]');
    all.push(purchase);
    sessionStorage.setItem(key, JSON.stringify(all));
  } catch {}
}

export function getSessionPurchasesForUser(userId) {
  try {
    const key = 'session_purchases';
    const all = JSON.parse(sessionStorage.getItem(key) || '[]');
    return all.filter((p) => p.buyerId === userId);
  } catch { return []; }
}
