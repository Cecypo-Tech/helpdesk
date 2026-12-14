<template>
  <div class="flex h-screen w-screen">
    <MobileSidebar />
    <div class="flex h-full flex-col flex-1 overflow-auto">
      <MobileAppHeader />
      <slot />
    </div>
    <TaskDueAlertPanel />
  </div>
</template>
<script setup>
import MobileSidebar from "./MobileSidebar.vue";
import MobileAppHeader from "./MobileAppHeader.vue";
import TaskDueAlertPanel from "@/components/TaskDueAlertPanel.vue";
</script>
