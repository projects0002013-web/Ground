from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 390, "height": 844})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("dialog", lambda d: d.accept())
        page.goto(f"http://127.0.0.1:{server.server_port}/exam-library.html")
        page.locator("#start1").click()
        page.locator("input[name=q1][value=D] + span").click()
        page.locator("#pdf").set_input_files({"name": "example.pdf", "mimeType": "application/pdf", "buffer": b"%PDF-1.4\n%%EOF"})
        assert page.locator("#openPdf").get_attribute("href").startswith("blob:")
        page.locator("#submit").click()
        assert "1 / 80" in page.locator("#result").inner_text()
        page.reload()
        page.locator("#start1").click()
        assert "1 / 80" in page.locator("#result").inner_text()
        page.locator("#back").click()
        page.locator("#start2").click()
        page.locator('[id="ans-3.1"]').fill("2")
        page.locator("#submit").click()
        assert "1 / 52.5" in page.locator("#result").inner_text()
        page.locator("#lang").select_option("kk")
        assert "Автоматты нәтиже" in page.locator("#result").inner_text()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        page.locator("#back").click()
        page.locator("#grade").select_option("9")
        assert page.locator("#round2").is_hidden()
        page.locator("#year").select_option("2023")
        assert page.locator("#rounds").is_hidden()
        browser.close()
        print("Exam archive browser checks passed")
finally:
    server.shutdown()
