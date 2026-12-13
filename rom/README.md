# Super Mario 64 ROM Directory

Place a legally obtained vanilla **Super Mario 64 (US)** ROM file in this directory (`sm64coopdx/rom/`).

The web server (`web/server.mjs`) automatically scans `sm64coopdx/rom/` and verifies the file against the official MD5 hash defined in `src/pc/rom_checker.cpp`:

- **US (`us`)**: `20b854b239203baf6c961b850a4a51a2` (`.z64`, `.v64`, or `.n64` — byte-swapped formats are normalized automatically)

All ROM files (`*.z64`, `*.n64`, `*.v64`, `*.rom`) are ignored by `.gitignore` and will never be committed to git.
