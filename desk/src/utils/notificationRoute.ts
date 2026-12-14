import type { Notification } from "@/types";

// Shared by the desktop bell panel and the mobile Notifications page.
export function notificationRoute(n: Notification) {
  switch (n.notification_type) {
    case "Mention":
      return {
        name: "TicketAgent",
        params: {
          ticketId: n.reference_ticket,
        },
        hash: "#comment-" + n.reference_comment,
      };
    case "Assignment":
      return {
        name: "TicketAgent",
        params: {
          ticketId: n.reference_ticket,
        },
      };
    case "Reaction":
      return {
        name: "TicketAgent",
        params: {
          ticketId: n.reference_ticket,
        },
        hash: n.reference_comment
          ? "#comment-" + n.reference_comment
          : undefined,
      };
    case "WhatsApp":
      // WA Line conversations mostly have no ticket, so routing to TicketAgent
      // unconditionally would navigate to an undefined ticket id. Open the
      // conversation itself when that is what the notification refers to.
      if (n.reference_wa_jid && n.reference_wa_line) {
        return {
          name: "WhatsAppChat",
          params: { lineName: n.reference_wa_line },
          query: { jid: n.reference_wa_jid },
        };
      }
      return {
        name: "TicketAgent",
        params: {
          ticketId: n.reference_ticket,
        },
      };
    case "Task":
      return {
        name: "TasksAgent",
        query: { view: "team-health" },
      };
  }
}
