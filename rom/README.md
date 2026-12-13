# Super Mario 64 ROM Directory

Place a valid US Super Mario 64 ROM file (any `.z64`, `.n64`, `.v64`, or `.rom` filename) in this folder before running or building the Georgia Tech WebGL port.

Verified US ROM hashes required by `src/pc/rom_checker.cpp` and `sm64.us.sha1`:
- **MD5**: `20b854b239203baf6c961b850a4a51a2`
- **SHA-1**: `9bef1128717f958171a4afac3ed78ee2bb4e86ce`

The web server (`web/server.mjs`) automatically scans `rom/` for a file matching those hashes. All ROM files are ignored by `.gitignore`.
