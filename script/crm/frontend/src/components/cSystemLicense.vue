<template>
  <div class="text-caption text-center q-pa-sm" style="margin: 0; padding: 2px 0;">
    <q-badge align="middle" color="primary">
      {{ $t('assinatura.license') }}
      <q-icon color="positive" name="check_circle" />
    </q-badge>
    <q-tooltip>
      {{ $t('assinatura.licenseStatusLabel') }} {{ $t('assinatura.licenseActive') }}
    </q-tooltip>
  </div>
</template>
