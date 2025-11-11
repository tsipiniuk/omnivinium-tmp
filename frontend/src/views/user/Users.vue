<template>
  <div class="p-2">
    <div class="flex justify-between items-center mb-2">
      <Headline :title="$t('user.title')" :description="$t('user.layout_description')"/>
      <div class="flex space-x-2">
        <Button
            :label="$t('user.add_user')"
            icon="pi pi-plus"
            style="float: right"
            @click="$router.push('/users/new')"
        />
      </div>
    </div>
    <div>
      <DataTable
          v-model:filters="filters"
          :value="users"
          responsive-layout="scroll"
          :paginator="true"
          :rows="20"
          :loading="loading"
          :global-filter-fields="[
          'first_name',
          'middle_name',
          'middle_name',
          'email',
        ]"
      >
        <template #empty>
          <div class="text-center font-semibold">{{ $t('nodata') }}</div>
        </template>
        <template #header>
          <div class="flex justify-between">
            <IconField>
              <InputIcon>
                <i class="pi pi-search"/>
              </InputIcon>
              <InputText v-model="filters['global'].value" :placeholder="$t('search')"/>
            </IconField>
          </div>
        </template>

        <Column
            field="name"
            :header="$t('user.full_name_short')"
            :sortable="true"
        >
          <template #body="slotProps">
            {{ slotProps.data.first_name }}
            {{ slotProps.data.middle_name }}
            {{ slotProps.data.last_name }}
          </template>
        </Column>
        <Column field="email" header="Email" :sortable="true"></Column>
        <Column field="created_at" :header="$t('created_at')">
          <template #body="prop">
            {{ $d(new Date(prop.data.created_at), 'short') }}
          </template>
        </Column>
        <Column class="text-right">
          <template #body="slotProps">
            <Button
                icon="pi pi-trash"
                class="p-button-rounded p-button-secondary p-button-text"
                @click="confirmDeleteObject(slotProps.data)"
            />
            <Button
                icon="pi pi-pencil"
                class="p-button-rounded p-button-secondary p-button-text"
                @click="editUser(slotProps.data)"
            />
          </template>
        </Column>
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import UserService from '../../services/UserService'
import {useRouter} from 'vue-router'
import {FilterMatchMode} from '@primevue/core/api'
import {useConfirm} from 'primevue/useconfirm'
import {useI18n} from 'vue-i18n'

const router = useRouter()
const {t} = useI18n({useScope: 'global'})
const loading = ref(false)
const users = ref(null)
const params = ref({})
const confirm = useConfirm()

onMounted(() => {
  loadData()
})

const loadData = async () => {
  loading.value = true
  await new UserService()
      .getUsers(params)
      .then((res) => {
        users.value = res.data
      })
      .finally(() => (loading.value = false))
}

const editUser = (user) => {
  router.push({name: 'user-edit', params: {id: user.uuid}})
}

const filters = ref({
  global: {value: null, matchMode: FilterMatchMode.CONTAINS},
})

const confirmDeleteObject = (object) => {
  confirm.require({
    message: t('confirmation_remove'),
    icon: 'pi pi-info-circle',
    acceptClass: 'p-button-danger',
    acceptLabel: t('yes'),
    rejectLabel: t('no'),
    accept: () => {
      new UserService().deleteUser(object.uuid).then(() => {
        users.value = users.value.filter((val) => val.uuid !== object.uuid)
      })
    },
  })
}
</script>
