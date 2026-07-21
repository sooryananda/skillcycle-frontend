import http from 'http';
import crypto from 'crypto';

const PORT = process.env.PORT || 8080;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

const users = [];
const listings = [];
const bookings = [];
const orders = [];
const reviews = [];
const activities = [];
const tokenMap = new Map(); // token -> userId

function sendJson(res, statusCode, data, req) {
  const origin = (req && req.headers && req.headers.origin) || FRONTEND_ORIGIN;
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  const [salt, hash] = storedPassword.split(':');
  if (!salt || !hash) return false;

  const derivedHash = crypto.scryptSync(password, salt, 64).toString('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(derivedHash, 'hex'));
  } catch {
    return false;
  }
}

function createToken() {
  return crypto.randomBytes(24).toString('hex');
}

function getUserByToken(req) {
  const auth = req.headers.authorization || '';
  const match = auth.match(/^Bearer\s+(.*)$/i);
  if (!match) return null;
  const token = match[1];
  const userId = tokenMap.get(token);
  if (!userId) return null;
  return users.find((u) => u.id === userId) || null;
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    const origin = req.headers.origin || FRONTEND_ORIGIN;
    res.writeHead(204, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Credentials': 'true',
    });
    res.end();
    return;
  }

  if (req.url === '/api/auth/health') {
    sendJson(res, 200, { status: 'ok' }, req);
    return;
  }

  if (req.url === '/api/auth/register' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const { name, email, password, phone, role, alt_phone } = data;

        if (!name || !email || !password || !phone || !role) {
          sendJson(res, 400, { error: 'Please provide name, email, password, phone, and role.' }, req);
          return;
        }

        // Sellers must supply an alternative phone number
        if (role === 'seller' && !alt_phone) {
          sendJson(res, 400, { error: 'Sellers must provide an alternative phone number.' }, req);
          return;
        }

        const existingUser = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
        if (existingUser) {
          sendJson(res, 409, { error: 'An account with this email already exists.' }, req);
          return;
        }

        const newUser = {
          id: crypto.randomUUID(),
          name,
          email: email.toLowerCase(),
          phone,
          alt_phone: alt_phone || '',
          role,
          password: hashPassword(password),
        };

        users.push(newUser);
        const token = createToken();
        tokenMap.set(token, newUser.id);

        sendJson(res, 201, {
          message: 'Account created successfully',
          user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            alt_phone: newUser.alt_phone,
            role: newUser.role,
          },
          token,
        }, req);
      } catch {
        sendJson(res, 400, { error: 'Invalid request body.' }, req);
      }
    });
    return;
  }

  if (req.url === '/api/auth/login' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const { email, password } = data;

        if (!email || !password) {
          sendJson(res, 400, { error: 'Email and password are required.' }, req);
          return;
        }

        const user = users.find((entry) => entry.email.toLowerCase() === email.toLowerCase());
        if (!user || !verifyPassword(password, user.password)) {
          sendJson(res, 401, { error: 'Invalid email or password.' }, req);
          return;
        }

        const token = createToken();
        tokenMap.set(token, user.id);
        sendJson(res, 200, {
          message: 'Login successful',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
          },
          token,
        }, req);
      } catch {
        sendJson(res, 400, { error: 'Invalid request body.' }, req);
      }
    });
    return;
  }

  // Listings endpoints
  if (req.url === '/api/listings' && req.method === 'GET') {
    // public listings (supports ?category=)
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const category = url.searchParams.get('category');
    let out = listings;
    if (category && category !== 'All') {
      out = listings.filter((l) => l.category === category);
    }
    sendJson(res, 200, { listings: out }, req);
    return;
  }

  if (req.url === '/api/listings/my/listings' && req.method === 'GET') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    const my = listings.filter((l) => l.userId === user.id);
    sendJson(res, 200, { listings: my }, req);
    return;
  }

  if (req.url === '/api/listings' && req.method === 'POST') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const id = listings.length ? Math.max(...listings.map((l) => l.id)) + 1 : 1;
        const newListing = { ...data, id, userId: user.id, user: { name: user.name } };
        listings.push(newListing);
        sendJson(res, 201, { listing: newListing }, req);
      } catch {
        sendJson(res, 400, { error: 'Invalid body' }, req);
      }
    });
    return;
  }

  if (req.url.startsWith('/api/listings/') && req.method === 'GET') {
    // return single listing by id
    const id = parseInt(req.url.split('/').pop(), 10);
    const found = listings.find((l) => String(l.id) === String(id));
    if (!found) {
      sendJson(res, 404, { error: 'Not found' }, req);
      return;
    }
    sendJson(res, 200, { listing: found }, req);
    return;
  }

  if (req.url.startsWith('/api/listings/') && req.method === 'DELETE') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    const id = parseInt(req.url.split('/').pop(), 10);
    const idx = listings.findIndex((l) => l.id === id && l.userId === user.id);
    if (idx === -1) {
      sendJson(res, 404, { error: 'Not found' }, req);
      return;
    }
    listings.splice(idx, 1);
    sendJson(res, 200, { message: 'Deleted' }, req);
    return;
  }

  // Profile endpoints
  if (req.url === '/api/auth/profile' && req.method === 'GET') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    sendJson(res, 200, {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        alt_phone: user.alt_phone || '',
        role: user.role,
        secondary_role: user.secondary_role || '',
        created_at: user.created_at || new Date().toISOString()
      }
    }, req);
    return;
  }

  if (req.url === '/api/auth/profile' && req.method === 'PUT') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        if (data.name) user.name = data.name;
        if (data.phone !== undefined) user.phone = data.phone;
        if (data.alt_phone !== undefined) user.alt_phone = data.alt_phone;
        if (data.secondary_role !== undefined) user.secondary_role = data.secondary_role;
        sendJson(res, 200, {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone || '',
            alt_phone: user.alt_phone || '',
            role: user.role,
            secondary_role: user.secondary_role || '',
            created_at: user.created_at || new Date().toISOString()
          }
        }, req);
      } catch {
        sendJson(res, 400, { error: 'Invalid body' }, req);
      }
    });
    return;
  }

  // Dashboard overview
  if (req.url === '/api/dashboard/overview' && req.method === 'GET') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }

    const my_listings = listings.filter((l) => l.userId === user.id).length;
    const active_slots = bookings.filter((b) => b.userId === user.id).length;
    const my_orders = orders.filter((o) => o.buyer_id === user.id).length;

    // Wallet Balance: sum of prices of completed orders where user is seller
    const completed_sales = orders.filter((o) => o.seller_id === user.id && o.status === 'completed');
    const wallet_balance = completed_sales.reduce((sum, o) => sum + (o.price || 0), 0);

    // Trust Score: average rating
    const user_reviews = reviews.filter((r) => r.targetUserId === user.id);
    const trust_score = user_reviews.length > 0
      ? (user_reviews.reduce((sum, r) => sum + r.rating, 0) / user_reviews.length).toFixed(1)
      : '0.0';
    const trust_score_sub = user_reviews.length > 0 ? 'Excellent rating' : 'No ratings yet';

    // Recent activity filter
    const user_activities = activities
      .filter((a) => a.userId === user.id)
      .slice(-5)
      .reverse();

    sendJson(res, 200, {
      overview: {
        total_listings: listings.length,
        my_listings,
        my_orders,
        active_slots,
        wallet_balance,
        trust_score,
        trust_score_sub
      },
      recent_activities: user_activities
    }, req);
    return;
  }

  // Bookings endpoints
  if (req.url === '/api/market-bookings/book' && req.method === 'POST') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const role = data.role || user.role || 'seller';
        const marketDate = data.market_date;
        const location = data.location;
        const description = data.description || '';

        if (!marketDate || !location) {
          sendJson(res, 400, { error: 'Market date and location are required.' }, req);
          return;
        }

        const newBooking = {
          id: crypto.randomUUID(),
          userId: user.id,
          eventId: crypto.randomUUID(),
          user: { name: user.name },
          role,
          marketDate,
          location,
          description,
          status: 'confirmed',
          slot_number: bookings.length + 1
        };
        bookings.push(newBooking);

        // log user activity
        activities.push({
          id: crypto.randomUUID(),
          userId: user.id,
          action: 'slot_booked',
          metadata: { role, market_date: marketDate, location },
          created_at: new Date().toISOString()
        });

        sendJson(res, 201, { booking: newBooking }, req);
      } catch {
        sendJson(res, 400, { error: 'Invalid body' }, req);
      }
    });
    return;
  }

  if (req.url === '/api/market-bookings/my' && req.method === 'GET') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    const my = bookings.filter((b) => b.userId === user.id);
    sendJson(res, 200, { bookings: my }, req);
    return;
  }

  if (req.url === '/api/market-bookings' && req.method === 'GET') {
    sendJson(res, 200, { bookings }, req);
    return;
  }

  // Orders endpoints
  if (req.url === '/api/orders' && req.method === 'POST') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const listingId = data.listing_id || data.skill_listing_id;
        const price = data.price || data.budget || 0;
        const meetingMethod = data.meeting_method || 'Online';

        let sellerId = data.seller_id || '';
        if (listingId) {
          const l = listings.find((entry) => String(entry.id) === String(listingId));
          if (l) {
            sellerId = l.userId;
          }
        }

        const newOrder = {
          id: crypto.randomUUID(),
          buyer_id: user.id,
          seller_id: sellerId,
          listing_id: listingId,
          price: parseFloat(price),
          status: 'completed', // immediately mark completed to increase seller's wallet balance
          meeting_method: meetingMethod,
          requested_at: new Date().toISOString()
        };
        orders.push(newOrder);

        // log user activity
        activities.push({
          id: crypto.randomUUID(),
          userId: user.id,
          action: 'order_created',
          metadata: { price, listingId },
          created_at: new Date().toISOString()
        });

        sendJson(res, 201, { order: newOrder }, req);
      } catch {
        sendJson(res, 400, { error: 'Invalid body' }, req);
      }
    });
    return;
  }

  if (req.url === '/api/orders/my' && req.method === 'GET') {
    const user = getUserByToken(req);
    if (!user) {
      sendJson(res, 401, { error: 'Not authenticated' }, req);
      return;
    }
    const my = orders.filter((o) => o.buyer_id === user.id || o.seller_id === user.id);
    sendJson(res, 200, { orders: my }, req);
    return;
  }

  sendJson(res, 404, { error: 'Route not found.' }, req);
});

server.listen(PORT, () => {
  console.log(`Auth backend running on http://localhost:${PORT}`);
});
