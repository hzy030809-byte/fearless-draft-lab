#!/usr/bin/env python3
"""Zero-dependency static server for the Fearless Draft Lab demo."""
import http.server
import os
import socketserver

PORT = int(os.environ.get("PORT", "8765"))
os.chdir(os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
        print(f"Fearless Draft Lab at http://localhost:{PORT}")
        httpd.serve_forever()
