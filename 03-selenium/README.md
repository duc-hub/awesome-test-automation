# 🌐 Selenium

[Selenium](https://www.selenium.dev) is the most widely used browser automation project. It implements the **W3C WebDriver** standard and has official bindings for Java, Python, C#, JavaScript and Ruby. Huge community, every browser, and the backbone of many enterprise frameworks.

## Components

| Component | Purpose |
|---|---|
| **WebDriver** | Library that drives a real browser |
| **Selenium Manager** | Downloads the right browser driver automatically (Selenium 4.6+) |
| **Selenium Grid** | Runs tests in parallel across machines and browsers |
| **Selenium IDE** | Browser extension to record and replay |

## 🚀 Quick start (Java + Maven + JUnit 5)

`pom.xml` dependencies:

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>LATEST_VERSION</version>
</dependency>
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>LATEST_VERSION</version>
  <scope>test</scope>
</dependency>
```

> Check the latest versions on [Maven Central](https://central.sonatype.com/artifact/org.seleniumhq.selenium/selenium-java).

```java
import org.junit.jupiter.api.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;
import static org.junit.jupiter.api.Assertions.*;

class SearchTest {
    WebDriver driver;
    WebDriverWait wait;

    @BeforeEach
    void setUp() {
        driver = new ChromeDriver();   // Selenium Manager fetches chromedriver
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test
    void addsTodo() {
        driver.get("https://demo.playwright.dev/todomvc/");
        WebElement input = wait.until(
            ExpectedConditions.visibilityOfElementLocated(By.cssSelector(".new-todo")));
        input.sendKeys("Learn Selenium", Keys.ENTER);

        WebElement item = driver.findElement(By.cssSelector("[data-testid='todo-title']"));
        assertEquals("Learn Selenium", item.getText());
    }

    @AfterEach
    void tearDown() {
        driver.quit();
    }
}
```

## 🐍 Python version

```bash
pip install selenium pytest
```

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def test_adds_todo():
    driver = webdriver.Chrome()
    try:
        driver.get("https://demo.playwright.dev/todomvc/")
        box = WebDriverWait(driver, 10).until(
            EC.visibility_of_element_located((By.CSS_SELECTOR, ".new-todo")))
        box.send_keys("Learn Selenium", Keys.ENTER)
        title = driver.find_element(By.CSS_SELECTOR, "[data-testid='todo-title']")
        assert title.text == "Learn Selenium"
    finally:
        driver.quit()
```

## ⏱️ Waits: the #1 source of Selenium flakiness

| Wait | Use it? |
|---|---|
| `Thread.sleep()` / `time.sleep()` | ❌ Never. Slow and still flaky |
| Implicit wait | ⚠️ Avoid mixing with explicit waits |
| **Explicit wait** (`WebDriverWait` + `ExpectedConditions`) | ✅ Yes. Waits for a specific condition |
| Fluent wait | ✅ Explicit wait with custom polling and ignored exceptions |

## 📄 Page Object Model

```java
public class LoginPage {
    private final WebDriver driver;
    private final By username = By.id("username");
    private final By password = By.id("password");
    private final By submit   = By.cssSelector("button[type='submit']");

    public LoginPage(WebDriver driver) { this.driver = driver; }

    public DashboardPage loginAs(String user, String pass) {
        driver.findElement(username).sendKeys(user);
        driver.findElement(password).sendKeys(pass);
        driver.findElement(submit).click();
        return new DashboardPage(driver);
    }
}
```

Tests call `new LoginPage(driver).loginAs("user", "pass")` and never touch locators directly. See [08-framework-design](../08-framework-design).

## 🕸️ Selenium Grid with Docker

```bash
docker run -d -p 4444:4444 --shm-size="2g" selenium/standalone-chrome:latest
```

```java
WebDriver driver = new RemoteWebDriver(
    new URL("http://localhost:4444"), new ChromeOptions());
```

Open http://localhost:4444 to watch the Grid console.

## Locator priority

1. `id` (if stable and unique)
2. `name`
3. A dedicated `data-testid` attribute via CSS: `[data-testid='submit']`
4. Short CSS selectors
5. XPath only when needed (text matching, walking up the tree)

## 📚 Learn more

- [Selenium documentation](https://www.selenium.dev/documentation/)
- [Selenium on GitHub](https://github.com/SeleniumHQ/selenium)
- [docker-selenium](https://github.com/SeleniumHQ/docker-selenium)
