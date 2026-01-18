
from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    
    # 1. Navigate to Home
    page.goto("http://localhost:3000")
    print("Navigated to Home")
    
    # Verify Home Page content
    expect(page.get_by_role("heading", name="Vítejte v aplikaci Osobní Výdaje")).to_be_visible()
    
    # 2. Navigate to Expenses
    page.get_by_role("link", name="Výdaje").click()
    print("Clicked on Expenses link")
    
    # Verify Expenses Page loaded
    expect(page.get_by_role("heading", name="Výdaje")).to_be_visible()
    
    # 3. Add Expense
    page.get_by_placeholder("Název položky").fill("Káva")
    page.get_by_placeholder("Částka").fill("60")
    page.get_by_role("button", name="Přidat výdaj").click()
    print("Added expense: Káva 60")
    
    # Verify added expense
    expect(page.get_by_text("Káva: 60 Kč")).to_be_visible()
    
    # 4. Check Total (Initial 2000 + 60 = 2060)
    # The initial items are "Nákup potravin: 500" and "Benzín: 1500" -> Total 2000
    expect(page.get_by_text("Celkem: 2060 Kč")).to_be_visible()
    
    # 5. Remove Expense (Remove 'Nákup potravin', id 1)
    # There are multiple "Odebrat" buttons.
    # The first item is "Nákup potravin", so the first button should remove it.
    remove_buttons = page.get_by_role("button", name="Odebrat")
    remove_buttons.first.click()
    print("Removed first expense")
    
    # Verify removal
    expect(page.get_by_text("Nákup potravin")).not_to_be_visible()
    
    # Verify new total (2060 - 500 = 1560)
    expect(page.get_by_text("Celkem: 1560 Kč")).to_be_visible()
    
    # Take screenshot
    page.screenshot(path="verification/expenses_app.png")
    print("Screenshot taken")
    
    browser.close()

with sync_playwright() as playwright:
    run(playwright)
