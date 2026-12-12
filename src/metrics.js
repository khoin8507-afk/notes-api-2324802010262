const client = require('prom-client');

const register = new client.Registry();

client.collectDefaultMetrics({ register });

const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Thoi gian xu ly yeu cau HTTP',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.25, 0.5, 1, 2, 5],
  registers: [register]
});

function metricsMiddleware(req, res, next) {
  // Khong tinh request scrape vao luu luong API
  if (req.path === '/metrics') {
    return next();
  }

  const end = httpDuration.startTimer();

  res.once('finish', () => {
    let route = 'unmatched';

    if (req.route && typeof req.route.path === 'string') {
      route = req.baseUrl + req.route.path;
    }

    end({
      method: req.method,
      route,
      status: String(res.statusCode)
    });
  });

  next();
}

module.exports = { register, metricsMiddleware };
