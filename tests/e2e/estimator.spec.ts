import { test, expect } from "@playwright/test";

const TIERS = [
  { label: "Studio", eol: "$300", eolEx: "$272.73", reg: "$225", regEx: "$204.55" },
  { label: "1 bedroom", eol: "$375", eolEx: "$340.91", reg: "$281.25", regEx: "$255.68" },
  { label: "2 bedrooms", eol: "$480", eolEx: "$436.36", reg: "$360", regEx: "$327.27" },
  { label: "3 bedrooms", eol: "$600", eolEx: "$545.45", reg: "$450", regEx: "$409.09" },
  { label: "4 bedrooms", eol: "$800", eolEx: "$727.27", reg: "$600", regEx: "$545.45" },
];

test("estimator shows every property-size tier for each service, ex and incl GST", async ({ page }) => {
  await page.goto("/book-now/");
  const price = page.getByTestId("price");
  const ex = page.getByTestId("price-ex-gst");
  await expect(price).toHaveText("From $360"); // default: regular, 2 bedrooms
  for (const t of TIERS) {
    await page.getByText(t.label, { exact: true }).click();
    await page.getByText("Regular house clean", { exact: true }).click();
    await expect(price).toHaveText(`From ${t.reg}`);
    await expect(ex).toHaveText(`${t.regEx} excluding GST`);
    for (const service of ["Deep clean", "End of lease clean"]) {
      await page.getByText(service, { exact: true }).click();
      await expect(price).toHaveText(`From ${t.eol}`);
      await expect(ex).toHaveText(`${t.eolEx} excluding GST`);
    }
  }
});

test("larger properties are quote only and the estimator links to contact, with no booking or payment", async ({ page }) => {
  await page.goto("/book-now/");
  await page.getByText("5+ bedrooms or larger", { exact: true }).click();
  await expect(page.getByTestId("price")).toHaveText("Quote only");
  await expect(page.getByTestId("price-ex-gst")).toHaveCount(0);
  const cta = page.getByRole("link", { name: "Ask for your quote" });
  await expect(cta).toHaveAttribute("href", /^\/contact\/\?service=regular-cleaning&size=larger$/);
  await expect(page.locator("main")).not.toContainText(/choose a day|time window|live availability/i);
});

test("guarantee note depends on the service", async ({ page }) => {
  await page.goto("/book-now/");
  const note = page.getByTestId("guarantee-note");
  await expect(note).toContainText("Regular house cleaning has no re-clean guarantee.");
  await page.getByText("End of lease clean", { exact: true }).click();
  await expect(note).toContainText("Bond-clean guarantee");
  await expect(note.getByRole("link", { name: "read the conditions" })).toHaveAttribute("href", "/guarantee/");
});

test("pricing table shows all five tiers ex/incl GST", async ({ page }) => {
  await page.goto("/pricing/");
  const table = page.getByTestId("tier-table");
  for (const t of TIERS) {
    const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: t.label, exact: true }) });
    await expect(row).toContainText(`${t.eolEx} / ${t.eol}.00`);
  }
  await expect(table).toContainText("$204.55 / $225.00");
  await expect(table).toContainText("$255.68 / $281.25");
  await expect(table).toContainText("Quote only");
});

test("new service pages show prices and link to a quote enquiry", async ({ page }) => {
  await page.goto("/services/new-build-cleaning/");
  await expect(page.locator("h1")).toHaveText("New build cleaning for developers");
  await expect(page.locator("main")).toContainText("$5 per m² of covered building area");
  await expect(page.getByRole("link", { name: "Ask for a quote" }).first()).toHaveAttribute("href", "/contact/?service=new-build-cleaning");
  await page.goto("/services/pressure-washing/");
  await expect(page.locator("main")).toContainText("a 20 m² driveway is $150 and a 40 m² driveway is $200");
  await expect(page.getByRole("link", { name: "Ask for a quote" }).first()).toHaveAttribute("href", "/contact/?service=pressure-washing");
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
  expect(ld).toContain('"unitCode":"MTK"');
});

test("carpet service quotes the new room rates", async ({ page }) => {
  await page.goto("/services/carpet-steam-cleaning/");
  await expect(page.locator("main")).toContainText("One or two rooms cost $140, three rooms $210 and four rooms $240");
});

for (const [from, to] of [
  ["/services/ndis-cleaning-services/", "/services/"],
  ["/wollongong/ndis-cleaning-services/", "/locations/wollongong/"],
  ["/blog/does-ndis-cover-cleaning/", "/blog/"],
]) {
  test(`retired ${from} redirects permanently to ${to}`, async ({ request }) => {
    const res = await request.get(from, { maxRedirects: 0 });
    expect([301, 308]).toContain(res.status());
    expect(new URL(res.headers()["location"], "http://x").pathname).toBe(to);
    const followed = await request.get(from);
    expect(followed.status()).toBe(200);
  });
}
