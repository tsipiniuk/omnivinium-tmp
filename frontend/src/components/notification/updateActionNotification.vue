<template>
  <Dialog
    v-model:visible="isShow"
    :header="$t('notifications.new_features')"
    :breakpoints="{ '960px': '45vw', '640px': '100vw' }"
    :style="{ width: '30vw' }"
    :closable="false"
  >
    <p class="p-m-0">
      {{ $t('notifications.transfer_feature.line1') }}
      <b
        ><a href="/transfers">{{ $t('nav.transfers') }}</a></b
      >
      <br />
      {{ $t('notifications.transfer_feature.line2') }}
    </p>
    <template #footer>
      <Button :label="$t('ok')" icon="pi pi-check" autofocus @click="onSave" />
    </template>
  </Dialog>
</template>

<script>
  import { ref } from 'vue'

  export default {
    setup(props, { emit }) {
      const isShow = ref(false)

      const onOpenModal = () => {
        isShow.value = true
      }

      const onSave = () => {
        isShow.value = false
      }

      const onCloseModal = () => {
        isShow.value = false
      }

      return {
        isShow,
        onCloseModal,
        onOpenModal,
        onSave,
      }
    },
  }
</script>
