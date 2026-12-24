import { SOALayout, renderSOA } from "../src/soa";

describe.each([
  [SOALayout.CUSTOMER_PORTAL, "payer"],
  [SOALayout.SCHEDULED_NOTIFICATION, "payer"],
  [SOALayout.VENDOR, "vendor"],
] as const)("%s statement", (layout, party) => {
  const render = (name: string, referenceId?: string) =>
    renderSOA(
      { [party]: { name, referenceId, address: { line1: "First Street" } }, fonts: {} },
      layout
    );

  it("places the escaped reference below the party name", () => {
    const html = render("Sample Company", "001, A&B");
    expect(html).toMatch(/Sample Company[\s\S]*?Reference ID: 001, A&amp;B/);
    expect(html.match(/Reference ID:/g)).toHaveLength(1);
  });

  it("does not leave a label without a name or reference", () => {
    expect(render("Sample Company")).not.toContain("Reference ID:");
    expect(render("", "001")).not.toContain("Reference ID:");
  });
});
