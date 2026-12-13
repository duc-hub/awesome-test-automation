# ⚡ Performance Testing

Performance testing answers: **how fast, how much, and for how long** can the system handle traffic before it slows down or breaks?

## Types of performance tests

| Type | Load shape | Goal |
|---|---|---|
| **Smoke** | 1-5 users, short | Script works, system is up |
| **Load** | Expected normal/peak traffic | Meets response-time goals (SLOs) |
| **Stress** | Ramp beyond peak | Find the breaking point and how it fails |
| **Spike** | Sudden jump | Survives flash traffic (sales, launches) |
| **Soak / Endurance** | Normal load for hours | Memory leaks, slow degradation |
| **Breakpoint** | Ramp until failure | Max capacity |

## Key metrics

- **Response time**: report **percentiles** (p95, p99), not just the average
- **Throughput**: requests per second (RPS)
- **Error rate**: % of failed requests
- **Concurrent users / VUs**: virtual users at once
- **Resource usage**: CPU, memory, DB connections, on the server side

> Averages hide pain. If p50 = 200 ms but p99 = 4 s, 1 in 100 users waits 4 seconds.

## 🚀 k6 (JavaScript, CLI-first)

Install from [grafana.com/docs/k6](https://grafana.com/docs/k6/latest/set-up/install-k6/), then save as `load-test.js`:

```js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },  // ramp up to 20 users
    { duration: '1m',  target: 20 },  // stay
    { duration: '30s', target: 0 },   // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500 ms
    http_req_failed:   ['rate<0.01'], // under 1% errors
  },
};

export default function () {
  const res = http.get('https://test.k6.io');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1); // think time between user actions
}
```

```bash
k6 run load-test.js
```

`thresholds` make k6 exit non-zero when a goal is missed, so the CI build fails automatically.

## ☕ Apache JMeter (GUI + CLI)

1. Build a **Test Plan** in the GUI: Thread Group → HTTP Request samplers → Assertions → Listeners.
2. Save as `plan.jmx`.
3. Run in CLI mode (never load-test from the GUI):

```bash
jmeter -n -t plan.jmx -l results.jtl -e -o report/
```

`-e -o report/` generates an HTML dashboard.

## Other tools

| Tool | Language | Good for |
|---|---|---|
| [Gatling](https://gatling.io) | Scala / Java / Kotlin / JS | High load from one machine, code-based |
| [Locust](https://locust.io) | Python | Python teams, distributed |
| [Artillery](https://www.artillery.io) | YAML / JS | Node.js teams, quick configs |
| [Lighthouse](https://developer.chrome.com/docs/lighthouse) | - | Front-end page performance |

## ✅ Tips

- Test in an environment **sized like production**, or results don't mean much.
- Agree on goals first ("p95 < 500 ms at 200 RPS"), then test against them.
- Add **think time**; real users pause.
- Use realistic, varied test data, or caches make everything look fast.
- Monitor the server (APM, Grafana) during the test, not only the client numbers.
- Never load-test a system you don't own or have permission to test.

## 📚 Learn more

- [k6 docs](https://grafana.com/docs/k6/latest/)
- [JMeter user manual](https://jmeter.apache.org/usermanual/index.html)
- [Gatling docs](https://docs.gatling.io)
