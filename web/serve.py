#!/usr/bin/env python3
"""Serve the campus build on 0.0.0.0:3009.

Browsers ignore COOP on plain HTTP to a raw IP, so SharedArrayBuffer (and the
wasm workers) never start. HTTPS makes this origin trustworthy. A plaintext
request on the same port is redirected to HTTPS.
"""
import os
import socket
import ssl
import subprocess
import threading
from http.server import BaseHTTPRequestHandler, SimpleHTTPRequestHandler

HOST = "0.0.0.0"
PORT = 3009
HERE = os.path.dirname(os.path.abspath(__file__))
CERT = os.path.join(HERE, "cert.pem")
KEY = os.path.join(HERE, "key.pem")


def ensure_cert():
    if os.path.exists(CERT) and os.path.exists(KEY):
        return
    subprocess.check_call(
        [
            "openssl", "req", "-x509", "-newkey", "rsa:2048", "-sha256",
            "-days", "825", "-nodes",
            "-keyout", KEY, "-out", CERT,
            "-subj", f"/CN={HOST}",
            "-addext", f"subjectAltName=IP:{HOST}",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


class State:
    server_address = (HOST, PORT)


class FileHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, request, client_address, server):
        super().__init__(request, client_address, server, directory=HERE)

    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):
        print(f"{self.address_string()} {fmt % args}", flush=True)


class RedirectHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        loc = f"https://{HOST}:{PORT}{self.path}"
        body = (
            f"<!doctype html><meta charset=utf-8>"
            f"<title>Georgia Tech</title>"
            f"<p>This game needs HTTPS so the browser can start its threads.</p>"
            f"<p><a href=\"{loc}\">Continue to {loc}</a></p>"
        ).encode()
        self.send_response(301)
        self.send_header("Location", loc)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_HEAD(self):
        loc = f"https://{HOST}:{PORT}{self.path}"
        self.send_response(301)
        self.send_header("Location", loc)
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def log_message(self, fmt, *args):
        print(f"{self.address_string()} {fmt % args}", flush=True)


def handle(conn, addr):
    try:
        conn.settimeout(15)
        first = conn.recv(1, socket.MSG_PEEK)
        if not first:
            conn.close()
            return
        if first == b"\x16":
            tls = TLS.wrap_socket(conn, server_side=True)
            FileHandler(tls, addr, State)
        else:
            RedirectHandler(conn, addr, State)
    except Exception as exc:
        print(f"{addr[0]} client closed: {exc}", flush=True)
        try:
            conn.close()
        except Exception:
            pass


def main():
    global TLS
    os.chdir(HERE)
    ensure_cert()
    TLS = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    TLS.minimum_version = ssl.TLSVersion.TLSv1_2
    TLS.load_cert_chain(CERT, KEY)
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    sock.bind((HOST, PORT))
    sock.listen(128)
    print(f"serving https://{HOST}:{PORT}", flush=True)
    while True:
        conn, addr = sock.accept()
        threading.Thread(target=handle, args=(conn, addr), daemon=True).start()


if __name__ == "__main__":
    main()
