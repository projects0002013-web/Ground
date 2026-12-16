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
        page.route("https://drive.google.com/**", lambda route: route.fulfill(status=200, content_type="text/html", body="<p>Official preview fixture</p>"))
        page.route("https://daryn.kz/**", lambda route: route.fulfill(status=200, content_type="text/html", body="<p>Official preview fixture</p>"))
        page.on("dialog", lambda d: d.accept())
        page.goto(f"http://127.0.0.1:{server.server_port}/exam-library.html")
        page.locator("#start1").click()
        assert page.locator("#pdfFrame").is_visible()
        assert page.locator("#pdfFrame").get_attribute("src") == "https://drive.google.com/file/d/12SomepsWZTbVXwqxOS8QVHd4gwAPPI0R/preview"
        assert page.locator("#openPdf").get_attribute("href").endswith("/view")
        page.locator("#lang").select_option("kk")
        assert "1uKnT6K3mswXU7rS40PQAbk0sn-V2KyvW/preview" in page.locator("#pdfFrame").get_attribute("src")
        page.locator("#lang").select_option("ru")
        page.locator("input[name=q1][value=D] + span").click()
        page.locator("#pdfLabel").click()
        page.locator("#pdf").set_input_files({"name": "example.pdf", "mimeType": "application/pdf", "buffer": b"%PDF-1.4\n%%EOF"})
        assert page.locator("#openPdf").get_attribute("href").startswith("blob:")
        page.locator("#submit").click()
        assert "1 / 80" in page.locator("#result").inner_text()
        page.reload()
        page.locator("#start1").click()
        assert "1 / 80" in page.locator("#result").inner_text()
        page.locator("#back").click()
        page.locator("#start2").click()
        assert "1ZCo6C2r6wCsPANAo0tt0mwvvvj3O6Pi_/preview" in page.locator("#pdfFrame").get_attribute("src")
        page.set_viewport_size({"width": 1280, "height": 800})
        assert page.locator(".reader").bounding_box()["y"] == page.locator(".answer-panel").bounding_box()["y"]
        assert page.locator(".answer-panel").evaluate("(e) => e.scrollHeight > e.clientHeight")
        page.set_viewport_size({"width": 390, "height": 844})
        page.locator('[id="ans-3.1"]').fill("2")
        page.locator("#submit").click()
        assert "1 / 52.5" in page.locator("#result").inner_text()
        page.locator("#lang").select_option("kk")
        assert "Автоматты нәтиже" in page.locator("#result").inner_text()
        assert "1HJa9gspRgmOJtF3VqOlnPNoKQV1sywCG/preview" in page.locator("#pdfFrame").get_attribute("src")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        page.locator("#back").click()
        page.locator("#grade").select_option("9")
        assert page.locator("#round2").is_hidden()
        page.locator("#year").select_option("2023")
        assert page.locator("#rounds").is_hidden()
        page.locator("#grade").select_option("10")
        page.locator("#lang").select_option("ru")
        assert page.locator("#rounds").is_visible()
        assert "bio10.pdf#page=14" in page.locator("#source").get_attribute("href")
        page.locator("#start1").click()
        assert page.locator('input[name=q100][value=E]').count() == 1
        assert "bio10.pdf#page=14" in page.locator("#pdfFrame").get_attribute("src")
        assert page.locator("#timer").inner_text()
        page.locator("input[name=q5][value=E] + span").click()
        page.locator("#submit").click()
        assert "1 / 100" in page.locator("#result").inner_text()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.locator("#back").click()
        page.locator("#start2").click()
        page.locator('[id="ans-1b.1"]').fill("E D B")
        page.locator("#submit").click()
        assert "0.5 / 114" in page.locator("#result").inner_text()
        assert "145" in page.locator("#result").inner_text()
        page.locator("#lang").select_option("kk")
        assert "2bio10.pdf#page=1" in page.locator("#sourcePaper").get_attribute("href")
        assert "2bio10.pdf#page=1" in page.locator("#pdfFrame").get_attribute("src")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.locator("#back").click()
        page.locator("#year").select_option("2024")
        page.locator("#start1").click()
        assert "1 / 80" in page.locator("#result").inner_text()
        page.locator("#back").click()
        page.locator("#year").select_option("2022")
        assert page.locator("#rounds").is_hidden()
        assert not errors, errors
        page.locator("#practiceLink").click()
        assert page.locator("#language").input_value() == "kk"
        page.locator("#language").select_option("ru")
        page.locator("#practiceStart1").click()
        assert page.locator(".question").count() == 40
        page.locator("#question-1-1 input[value='1']").check()
        page.locator("#question-1-1 .flag").click()
        assert "1 / 40" in page.locator("#progressText").inner_text()
        assert page.locator("#numbers button").first.evaluate("(e)=>e.classList.contains('marked')")
        page.locator("#singleMode").click()
        assert page.locator(".question").count() == 1
        page.locator("#next").click()
        assert page.locator("#question-1-2").count() == 1
        page.locator("#allMode").click()
        assert page.locator(".question").count() == 40
        page.reload()
        page.locator("#practiceStart1").click()
        assert page.locator("#question-1-1 input[value='1']").is_checked()
        page.locator("#finish").click()
        assert "1 / 40" in page.locator("#result").inner_text()
        assert page.locator("#question-1-1 .feedback").is_visible()
        page.locator("#reviewFilter").click()
        assert page.locator(".question").count() == 39
        page.locator("#back").click()
        page.locator("#practiceStart2").click()
        assert page.locator(".question").count() == 12
        page.locator("#answer-2-1").fill("16")
        page.locator("#question-2-4 input[value='0']").check()
        page.locator("#question-2-4 input[value='2']").check()
        page.locator("#language").select_option("kk")
        assert page.locator("#answer-2-1").input_value() == "16"
        assert page.locator("#question-2-4 input[value='0']").is_checked()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.locator("#finish").click()
        assert "4 / 24" in page.locator("#result").inner_text()
        assert not errors, errors
        browser.close()
        print("Exam archive and interactive practice browser checks passed")
finally:
    server.shutdown()


