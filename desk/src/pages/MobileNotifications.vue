<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs
        :items="[
          { label: __('Notifications'), route: { name: 'Notifications' } },
        ]"
      />
    </template>
    <template #right-header>
      <Tooltip :text="__('Mark all as read')">
        <div>
          <Button
            :label="__('Mark all as read')"
            @click="() => notificationStore.clear.submit()"
          >
            <template #prefix>
              <LucideCheckCheck class="h-4 w-4" />
            </template>
          </Button>
        </div>
      </Tooltip>
    </template>
  </LayoutHeader>
  <div v-if="notificationStore.data.length" class="divide-y text-base">
    <RouterLink
      v-for="n in notificationStore.data"
      :key="n.name"
      class="flex cursor-pointer items-start gap-3.5 px-5 py-2.5 hover:bg-gray-100"
      :to="notificationRoute(n)"
      @click="() => markRead(n)"
    >
      <div
        v-if="n.notification_type === 'WhatsApp'"
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600"
      >
        <WhatsAppIcon class="h-4 w-4" />
      </div>
      <UserAvatar v-else :name="n.user_from" />
      <div>
        <div class="mb-2 leading-5">
          <span class="space-x-1 text-gray-700">
            <span
              v-if="
                (n.notification_type !== 'Reaction' || !n.message) &&
                !['Task', 'WhatsApp'].includes(n.notification_type)
              "
              class="font-medium text-gray-900"
              >{{ n.user_from }}</span
            >
            <span v-if="n.notification_type === 'Mention'">{{
              __("mentioned you in ticket")
            }}</span>
            <span v-if="n.notification_type === 'Assignment'">{{
              __("assigned you a ticket")
            }}</span>
            <span v-if="n.notification_type === 'Reaction'">{{
              n.message || __("has reopened the ticket")
            }}</span>
            <span
              v-if="['WhatsApp', 'Task'].includes(n.notification_type)"
              class="text-sm text-gray-600"
              >{{ n.message }}</span
            >
            <span v-if="n.reference_ticket" class="font-medium text-gray-900">{{
              n.reference_ticket
            }}</span>
          </span>
        </div>
        <div class="flex items-center gap-2">
          <div class="text-sm text-gray-600">
            {{ dayjs.tz(n.creation).fromNow() }}
          </div>
          <div v-if="!n.read" class="h-1.5 w-1.5 rounded-full bg-blue-400" />
        </div>
      </div>
    </RouterLink>
  </div>
  <div v-else class="flex flex-1 flex-col items-center gap-2">
    <LucideBell class="h-20 w-20 text-gray-300" />
    <div class="text-lg font-medium text-gray-500">
      {{ __("No new notifications") }}
    </div>
  </div>
  <!-- Push opt-in: the desktop bell panel has the same block; without it a
       phone never asks for permission and never subscribes to push. -->
  <div
    v-if="
      notificationStore.pushSupported &&
      notificationStore.pushPermissionStatus !== 'granted'
    "
    class="border-t px-5 py-3"
  >
    <div
      v-if="notificationStore.pushPermissionStatus === 'denied'"
      class="text-center text-xs text-gray-500"
    >
      {{ __("Notifications blocked. Enable them in your browser settings to receive mobile alerts.") }}
    </div>
    <Button
      v-else
      class="w-full"
      :label="__('Enable mobile notifications')"
      @click="notificationStore.requestPushPermission()"
    />
  </div>
</template>
<script setup lang="ts">
import { Breadcrumbs, Tooltip } from "frappe-ui";
import LayoutHeader from "@/components/LayoutHeader.vue";
import { useNotificationStore } from "@/stores/notification";
import { ref } from "vue";
import { onClickOutside } from "@vueuse/core";
import { dayjs } from "@/dayjs";
import { Notification } from "@/types";
import { UserAvatar } from "@/components";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon.vue";
import { notificationRoute } from "@/utils/notificationRoute";
import LucideBell from "~icons/lucide/bell";
import { __ } from "@/translation";
const notificationStore = useNotificationStore();
const target = ref(null);
onClickOutside(
  target,
  () => {
    if (notificationStore.visible) {
      notificationStore.toggle();
    }
  },
  {
    ignore: ["#notifications-btn"],
  }
);

function markRead(n: Notification) {
  if (n.read) return;
  if (n.notification_type === "Task") notificationStore.readByName(n.name);
  else notificationStore.read(n.reference_ticket);
}
</script>
