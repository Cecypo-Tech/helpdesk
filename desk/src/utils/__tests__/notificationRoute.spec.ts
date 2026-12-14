import { describe, expect, it } from "vitest";

import { notificationRoute } from "../notificationRoute";

const n = (notification_type: string, extra = {}) =>
  ({ notification_type, reference_ticket: "101", ...extra }) as any;

describe("notificationRoute", () => {
  it("routes every type the bell can show (mobile dropped WhatsApp and Task)", () => {
    for (const t of ["Mention", "Assignment", "Reaction", "WhatsApp", "Task"]) {
      expect(notificationRoute(n(t))).toBeTruthy();
    }
  });

  it("opens the WA Line conversation when the notification names one", () => {
    expect(
      notificationRoute(n("WhatsApp", { reference_wa_jid: "j", reference_wa_line: "L" }))
    ).toEqual({ name: "WhatsAppChat", params: { lineName: "L" }, query: { jid: "j" } });
  });

  it("links a mention to its comment", () => {
    expect(notificationRoute(n("Mention", { reference_comment: "c1" })).hash).toBe(
      "#comment-c1"
    );
  });
});
