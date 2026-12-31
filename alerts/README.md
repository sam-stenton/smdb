# The Den alerts

A small sender that puts an alert on someone's phone when a person in their family sends them a film or series in The Den, or answers one.

It runs on Cloudflare's free plan. There are no keys or addresses in here: it makes its own signing key the first time it runs and keeps it to itself. Every request has to carry a Den login, and the family's own database rules decide what that login may see.

It also starts the sport and TV listings jobs on time, every half hour, and every ten minutes just after a match so highlights turn up sooner. For that it needs a GitHub key that can only run this repository's Actions, saved in Cloudflare as a secret called GITHUB_KEY. Without the key, that part does nothing.
