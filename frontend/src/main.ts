import '@/assets/styles.scss';
import '@/assets/tailwind.css';
import 'tailwindcss-primeui';

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { definePreset } from '@primevue/themes';
import Aura from '@primevue/themes/aura';
import PrimeVue from 'primevue/config';
import { createPinia } from 'pinia'
import { i18n } from '@/plugins/i18n'
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import registerGlobalComponents from '@/plugins/global-components'
import EmptyLayout from "@/layout/EmptyLayout.vue";
import AppLayout from "@/layout/AppLayout.vue";

const pinia = createPinia()
const app = createApp(App);

app.use(pinia)
app.use(router);

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{blue.50}',
            100: '{blue.100}',
            200: '{blue.200}',
            300: '{blue.300}',
            400: '{blue.400}',
            500: '{blue.500}',
            600: '{blue.600}',
            700: '{blue.700}',
            800: '{blue.800}',
            900: '{blue.900}',
            950: '{blue.950}'
        }
    }
});
app.use(PrimeVue, {
    ripple: true,
    theme: {
        preset: MyPreset,
        options: {
            darkModeSelector: '.app-dark'
        }
    }
});

app.use(i18n)
app.use(ToastService);
app.use(ConfirmationService);
registerGlobalComponents(app)

app.component('DefaultLayout', AppLayout)
app.component('EmptyLayout', EmptyLayout)

app.mount('#app')
