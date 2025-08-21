<template>
  <div v-if="userProfile === 'superadmin'">
    <q-page padding>
      <q-card flat bordered class="q-pa-md">
        <q-card-section class="text-center">
          <div class="text-h5 text-primary">{{ $t('assinatura.pageTitle') }}</div>
          <div class="text-subtitle1 q-mt-sm">{{ $t('assinatura.pageSubtitle') }}</div>
        </q-card-section>

        <q-separator spaced />

        <q-card-section class="q-pa-md">
          <q-list separator>
            <q-item>
              <q-item-section avatar>
                <q-icon name="verified" color="primary" size="md" />
              </q-item-section>
              <q-item-section>
                <q-item-label caption>{{ $t('assinatura.licenseStatusLabel') }}
                  <q-chip
                    outline
                    :color="license === 'enabled' ? 'positive' : 'negative'"
                  >
                    {{ license === 'enabled' ? $t('assinatura.licenseActive') : $t('assinatura.licenseValidating') }}
                  </q-chip>
                </q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
                <q-icon name="mdi-key-variant" color="primary" size="md" />
              </q-item-section>
              <q-item-section>
                <q-item-label class='blur-effect' caption>{{ $t('assinatura.license_code') }}
                  {{ license_code ? '*'.repeat(license_code.length) : '' }} 
                </q-item-label>
              </q-item-section>
            </q-item>

            
          </q-list>
        </q-card-section>

        <q-card-actions align="center">
          <q-btn
            :label="$t('assinatura.updateLicenseButton')"
            color="primary"
            icon="edit"
            push
            @click="openEmailModal"
          />
        </q-card-actions>
      </q-card>

      <q-dialog v-model="isEmailModalOpen" persistent>
        <q-card>
          <q-card-section>
            <div class="text-h6 text-primary">{{ $t('assinatura.modalTitle') }}</div>
            <div class="text-subtitle2 q-mt-sm">{{ $t('assinatura.modalSubtitle') }}</div>
          </q-card-section>

          <q-card-section>
            <q-input
              v-model="email"
              :label="$t('assinatura.emailFieldLabel')"
              outlined
              dense
              :rules="[val => !!val || $t('assinatura.emailFieldError')]"
            />
          </q-card-section>

          <q-card-actions align="right">
            <q-btn
              flat
              :label="$t('assinatura.cancelButton')"
              color="negative"
              @click="closeEmailModal"
            />
            <q-btn
              flat
              :label="$t('assinatura.saveButton')"
              color="positive"
              @click="saveEmail"
              :loading="loading"
            />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </q-page>
  </div>
</template>

<script>
import { ListarTenants, AlterarEmail, ListarTenantsLs  } from "src/service/tenants";
import { MostrarCores, ValidarVersao } from "src/service/empresas";
import packageEnv from 'src/../package.json'

export default {
  name: "Assinaturas",
  data() {
    return {
      versionInfo: null,
      isEmailModalOpen: false,
      email: "",
      license: "disabled",
      license_code: "",
      license_expiry: "",
      is_blocked: false,
      colors: {},
      userProfile: "user",
      loading: false,
    };
  },
  computed: {
    cVersion () {
      return packageEnv.version
    }
  },
  methods: {
    async validarVersao(){
      const cachedData = localStorage.getItem('versionInfo');
      const cachedTimestamp = localStorage.getItem('versionInfoTimestamp');
      
      if (cachedData && cachedTimestamp) {
        const now = new Date().getTime();
        const cacheAge = now - parseInt(cachedTimestamp);
        const twelveHoursInMs = 12 * 60 * 60 * 1000;
        
        if (cacheAge < twelveHoursInMs) {
          this.versionInfo = JSON.parse(cachedData);
          return;
        }
      }
      
      const resp = await ValidarVersao();
      this.versionInfo = resp.data;
      
      // Salvar no localStorage com timestamp
      localStorage.setItem('versionInfo', JSON.stringify(resp.data));
      localStorage.setItem('versionInfoTimestamp', new Date().getTime()?.toString());
    },
    formatarDataBR(dataISO) {
      if (!dataISO) return "Sin fecha fijada";

      const data = new Date(dataISO);
      return data.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    },
    async listarTenants() {
      const { data } = await ListarTenants();
      this.email = data[0].tenantEmail;
      this.license = data[0].tenantLicense;
      const response = await ListarTenantsLs(data[0].tenantEmail)
      this.license_code = response.data.license_code
      this.license_expiry = response.data.license_expiry
      this.is_blocked = response.data.is_blocked
    },
    openEmailModal() {
      this.isEmailModalOpen = true;
      this.email = '';
    },
    closeEmailModal() {
      this.isEmailModalOpen = false;
    },
    async saveEmail() {
      try {
        this.loading = true;
        await AlterarEmail({ tenantEmail: this.email });
        this.$q.notify({ type: "positive", message: this.$t("assinatura.successMessage")});
        this.closeEmailModal();
        this.listarTenants();
      } catch (error) {
        if(error.data.error === 'ERR_LIMIT_MAX'){
          this.$q.notify({
            type: 'negative',
            message: this.$t("assinatura.errorLimitExceeded"),
            position: 'top',
            progress: true
          })
        }
        console.error(error);
        // this.$q.notify({ type: "negative", message: "Erro ao atualizar o e-mail." });
      } finally {
        this.loading = false;
      }
    },
    async loadColors() {
      try {
        const response = await MostrarCores();
        if (response.status === 200) {
          const companyData = response.data[0];
          const colorsArray = companyData.systemColors;

          this.colors = colorsArray.reduce((acc, colorObj) => {
            const key = colorObj.label.toLowerCase();
            acc[key] = colorObj[key]; // Ajuste das cores
            return acc;
          }, {});

          const root = document.documentElement;
          root.style.setProperty("--q-neutral", this.colors.neutral);
          root.style.setProperty("--q-primary", this.colors.primary);
          root.style.setProperty("--q-secondary", this.colors.secondary);
          root.style.setProperty("--q-accent", this.colors.accent);
          root.style.setProperty("--q-warning", this.colors.warning);
          root.style.setProperty("--q-negative", this.colors.negative);
          root.style.setProperty("--q-positive", this.colors.positive);
          root.style.setProperty("--q-light", this.colors.light);
        } else {
          console.error("Error al cargar colores");
        }
      } catch (error) {
        console.error("Error al cargar colores:", error);
      }
    },
  },
  mounted() {
    this.listarTenants();
    this.validarVersao()
    this.userProfile = localStorage.getItem("profile");
    const storedColors = localStorage.getItem('storedColors');
    if (storedColors) {
      const colors = JSON.parse(storedColors).reduce((acc, colorObj) => {
        const key = colorObj.label.toLowerCase();
        acc[key] = colorObj[key];
        return acc;
      }, {});

      const root = document.documentElement;
      Object.keys(colors).forEach(key => {
        root.style.setProperty(`--q-${key}`, colors[key]);
      });
    } else {
      console.warn('No hay colores almacenados en localStorage');
    }
    // this.loadColors();
  },
};
</script>

<style lang="scss" scoped>
.q-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  max-width: 500px;
  margin: 0 auto;

  &:hover {
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }

  .q-card-section {
    padding: 1.2rem 1.5rem;

    .text-h5 {
      color: var(--q-primary);
      font-weight: 600;
      font-size: 1.4rem;
      margin: 0;
    }

    .text-subtitle1 {
      color: var(--q-primary);
      opacity: 0.8;
      font-size: 1rem;
    }
  }

  .q-separator {
    background: rgba(255, 255, 255, 0.1);
  }

  .q-list {
    .q-item {
      padding: 1rem;
      transition: all 0.3s ease;

      &:hover {
        background: rgba(var(--q-primary-rgb), 0.05);
      }

      .q-item__section--avatar {
        min-width: 40px;
      }

      .q-icon {
        font-size: 1.5rem;
        transition: all 0.3s ease;

        &:hover {
          transform: scale(1.1);
        }
      }

      .q-item__label {
        font-size: 0.9rem;
        color: var(--q-primary);
        opacity: 0.9;

        strong {
          color: var(--q-primary);
          font-weight: 600;
        }
      }
    }
  }
}

.q-chip {
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-1px);
  }
}

.q-dialog {
  .q-card {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    min-width: 300px;

    .q-card-section {
      .text-h6 {
        color: var(--q-primary);
        font-weight: 600;
        font-size: 1.2rem;
        margin: 0;
      }

      .text-subtitle2 {
        color: var(--q-primary);
        opacity: 0.8;
        font-size: 0.9rem;
      }
    }

    .q-input {
      .q-field__control {
        background: rgba(255, 255, 255, 0.7);
        border-radius: 8px;
        transition: all 0.3s ease;

        &:hover {
          background: rgba(255, 255, 255, 0.9);
        }
      }

      &.q-field--focused .q-field__control {
        background: rgba(255, 255, 255, 0.95);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
    }
  }
}

.blur-effect {
  filter: blur(0px);
  transition: all 0.3s ease;
}

/* Modo Escuro */
body.body--dark {
  .q-card {
    background: rgba(30, 30, 30, 0.95);
    border-color: rgba(255, 255, 255, 0.1);

    .q-list {
      .q-item {
        &:hover {
          background: rgba(255, 255, 255, 0.05);
        }
      }
    }
  }

  .q-dialog {
    .q-card {
      background: rgba(30, 30, 30, 0.95);
      border-color: rgba(255, 255, 255, 0.1);

      .q-input {
        .q-field__control {
          background: rgba(255, 255, 255, 0.05);

          &:hover {
            background: rgba(255, 255, 255, 0.1);
          }
        }

        &.q-field--focused .q-field__control {
          background: rgba(255, 255, 255, 0.15);
        }
      }
    }
  }
}

/* Responsividade */
@media (max-width: 600px) {
  .q-card {
    margin: 0.5rem;
    border-radius: 12px;

    .q-card-section {
      padding: 1rem;

      .text-h5 {
        font-size: 1.2rem;
      }

      .text-subtitle1 {
        font-size: 0.9rem;
      }
    }

    .q-list {
      .q-item {
        padding: 0.8rem;

        .q-icon {
          font-size: 1.2rem;
        }

        .q-item__label {
          font-size: 0.85rem;
        }
      }
    }
  }

  .q-dialog {
    .q-card {
      width: 95vw !important;
      margin: 1rem;
    }
  }
}
</style>
