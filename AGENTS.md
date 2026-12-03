# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

- Don't move the QRZ/HamQTH credential files back to `/app` as symlinks or file bind mounts:
  upstream unlinks them on sign-out, which removes a symlink and leaves the file on the volume,
  and fails on a bind-mounted file. The `Dockerfile` rewrites their paths to `/data` instead.
- Keep each Online Accounts login a Disabled/Enabled union, not two optional fields: upstream
  uses an account only when both halves are set.
- Don't set `API_WRITE_KEY` to protect writes: upstream's web UI never sends it, so settings
  sync from the dashboard would stop working. The proxy's basic auth is the protection.
