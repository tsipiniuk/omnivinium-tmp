<script setup>
import { useLayout } from '@/layout/composables/layout';
const version = __APP_VERSION__;
const currentYear = new Date().getFullYear();

</script>

<template>
    <div class="layout-footer">
        <div class="footer-copyright">
            © {{ currentYear  }}
        </div>
        <span class="footer-version">Version {{ version }}</span>
    </div>
</template>

