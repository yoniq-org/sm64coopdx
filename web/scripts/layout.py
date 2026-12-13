"""Resolve all paths from the checkout, independently of the caller's directory."""
from pathlib import Path

WEB = Path(__file__).resolve().parents[1]
PORT = WEB.parent
GEO = WEB / 'geo'
WORK = WEB / '.work'
BUILD = WEB / 'build'
DIST = BUILD / 'dist'
OUT = DIST / 'assets'
CACHE = BUILD / 'compressed'
