<template>
  <q-page class="q-pa-md" v-if="userProfile === 'superadmin'">
    <q-tabs
      v-model="tab"
      class="text-primary"
      active-color="primary"
      indicator-color="primary"
      align="justify"
      narrow-indicator
    >
      <q-tab name="colors" :label="$t('customizar.tabs.colors')" />
      <q-tab name="branding" :label="$t('customizar.tabs.branding')" />
      <q-tab name="tutorials" label="Tutoriais" />
    </q-tabs>

    <q-tab-panels v-model="tab" animated>
      <!-- Tab de Cores -->
      <q-tab-panel name="colors">
        <q-card flat bordered class="my-card compact-card">
          <q-card-section>
            <div class="text-center q-pa-xs">
              {{ $t('customizar.chooseColors') }}
            </div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-xs justify-start items-start compact-row">
              <div style="margin: 15px;" class="col-6 col-sm-4 col-md-2 col-lg-1 flex justify-center" v-for="(label, key) in $t('customizar.colors')" :key="key">
                <div class="color-title text-center q-mb-xs">{{ label }}</div>
                <q-color v-model="colors[key]" class="color-picker-compact" />
              </div>
            </div>
          </q-card-section>
          <q-card-actions align="right" class="q-pa-md">
            <q-btn color="primary" @click="saveColorsToBackend">{{ $t('customizar.saveColors') }}</q-btn>
            <q-btn color="negative" @click="applyColors">{{ $t('customizar.applyColors') }}</q-btn>
          </q-card-actions>
        </q-card>
      </q-tab-panel>

      <!-- Tab de Branding -->
      <q-tab-panel name="branding">
        <div class="row q-col-gutter-sm">
          <!-- Card para Logo -->
          <q-card flat bordered class="my-card col-12 col-md-3">
            <q-card-section class="q-pa-sm">
              <div class="text-center">
                {{ $t('customizar.logo.title') }}
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <div class="text-center" style="height: 60px;">
                <q-img :src="logoUrl" spinner-color="primary" style="height: 40px; width: 100px" />
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <q-input filled dense style="width: 100%;">
                <template v-slot:prepend>
                  <q-icon name="image" />
                </template>
                <template v-slot:append>
                  <q-btn @click="triggerLogoFileInput" :label="$t('customizar.logo.chooseFile')" color="primary" flat dense />
                </template>
                <input ref="logoFileInput" type="file" @change="handleLogoFileUpload" style="display: none;" accept=".jpg,.jpeg,.png" />
              </q-input>
            </q-card-section>
            <q-card-actions align="right" class="q-pa-sm">
              <q-btn color="primary" @click="uploadLogoFile" :disable="!selectedLogoFile" flat dense>{{ $t('customizar.logo.upload') }}</q-btn>
            </q-card-actions>
          </q-card>

          <!-- Card para Favicon -->
          <q-card flat bordered class="my-card col-12 col-md-3">
            <q-card-section class="q-pa-sm">
              <div class="text-center">
                {{ $t('customizar.favicon.title') }}
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <div class="text-center" style="height: 60px;">
                <q-img :src="iconUrl" spinner-color="primary" style="height: 16px; width: 16px" />
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <q-input filled dense style="width: 100%;">
                <template v-slot:prepend>
                  <q-icon name="favorite" />
                </template>
                <template v-slot:append>
                  <q-btn @click="triggerIconFileInput" :label="$t('customizar.favicon.chooseFile')" color="primary" flat dense />
                </template>
                <input ref="iconFileInput" type="file" @change="handleIconFileUpload" style="display: none;" accept=".ico" />
              </q-input>
            </q-card-section>
            <q-card-actions align="right" class="q-pa-sm">
              <q-btn color="primary" @click="uploadIconFile" :disable="!selectedIconFile" flat dense>{{ $t('customizar.favicon.upload') }}</q-btn>
            </q-card-actions>
          </q-card>

          <!-- Card para Vídeo -->
          <q-card flat bordered class="my-card col-12 col-md-3">
            <q-card-section class="q-pa-sm">
              <div class="text-center">
                {{ $t('customizar.video.title') }}
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <div class="text-center" style="height: 60px;">
                <video v-if="videoUrl" :src="videoUrl" controls style="max-width: 100%; max-height: 50px;"></video>
                <div v-else class="text-grey">No hay vídeos seleccionados</div>
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <q-input filled dense style="width: 100%;">
                <template v-slot:prepend>
                  <q-icon name="movie" />
                </template>
                <template v-slot:append>
                  <q-btn @click="triggerVideoFileInput" :label="$t('customizar.video.chooseFile')" color="primary" flat dense />
                </template>
                <input ref="videoFileInput" type="file" @change="handleVideoFileUpload" style="display: none;" accept=".mp4" />
              </q-input>
            </q-card-section>
            <q-card-actions align="right" class="q-pa-sm">
              <q-btn color="primary" @click="uploadVideoFile" :disable="!selectedVideoFile" flat dense>{{ $t('customizar.video.upload') }}</q-btn>
            </q-card-actions>
          </q-card>

          <!-- Card para Nome do Aplicativo -->
          <q-card flat bordered class="my-card col-12 col-md-3">
            <q-card-section class="q-pa-sm">
              <div class="text-center">
                {{ $t('customizar.appName.title') }}
              </div>
            </q-card-section>
            <q-card-section class="q-pa-sm">
              <q-input
                v-model="appName"
                :label="$t('customizar.appName.label')"
                filled
                dense
                style="width: 100%;"
              >
                <template v-slot:prepend>
                  <q-icon name="edit" />
                </template>
              </q-input>
            </q-card-section>
            <q-card-actions align="right" class="q-pa-sm">
              <q-btn color="primary" @click="updateAppName" flat dense>{{ $t('customizar.appName.update') }}</q-btn>
            </q-card-actions>
          </q-card>
        </div>
      </q-tab-panel>

      <!-- Tab de Tutoriais -->
      <q-tab-panel name="tutorials">
        <q-card flat bordered class="my-card q-mb-md">
          <q-card-section>
            <q-item tag="label" v-ripple class="responsive-item">
            <!-- Texto do Item -->
            <q-item-section class="text-section">
              <q-item-label>{{ $t('configuracoesGerais.labels.postmanLink') }}</q-item-label>
              <q-item-label caption>{{ $t('configuracoesGerais.captions.postmanLink') }}</q-item-label>
            </q-item-section>

            <!-- Input Responsivo -->
            <q-item-section avatar class="input-section">
              <q-input
                v-model="postmanLink"
                type="text"
                dense
                outlined
                debounce="700"
                @input="alterarTenantPostmanLink('postmanLink')"
              />
            </q-item-section>
          </q-item>
          </q-card-section>
        </q-card>
        <ConfiguracoesTutoriais />
      </q-tab-panel>
    </q-tab-panels>

    <!-- Rodapé com Botões de Ação -->
    <div class="row justify-end q-mt-md">
      <q-card flat bordered class="my-card col-12">
        <div class="text-center q-pa-sm">
          <div v-if="loadingBar" class="q-mb-sm">
            <div>{{ $t('customizar.frontend.rebuildMessage') }}</div>
            <div class="loading-bar">
              <div class="bar"></div>
            </div>
          </div>
          <q-banner class="bg-yellow text-black q-mb-sm" inline-actions>{{ $t('customizar.frontend.warning') }}</q-banner>
          <q-btn style="margin-top: 10px; margin-bottom: 20px; margin-left:10px; margin-right: 10px" color="negative" @click="buildFrontend" :disabled="loadingBar">
            {{ $t('customizar.frontend.rebuildButton') }}
          </q-btn>
        </div>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { UploadLogo, UploadIcon, UpdateName, Build, UploadVideo } from 'src/service/customizar';
import { MostrarCores, AtualizarCores } from 'src/service/empresas';
import ConfiguracoesTutoriais from 'src/pages/configuracoes/ConfiguracoesTutoriais.vue';
import { AlterarTenantPostmanLink } from 'src/service/tenants';

export default {
  components: {
    ConfiguracoesTutoriais
  },
  data() {
    return {
      tab: 'colors',
      userProfile: 'user',
      loadingBar: false,
      appName: '',
      logoUrl: '/logo.png',
      iconUrl: '/favicon.ico',
      videoUrl: '/assets/110694.mp4',
      selectedLogoFile: null,
      selectedIconFile: null,
      selectedVideoFile: null,
      colors: {},
      postmanLink: 'https://www.postman.com/spaceflight-engineer-225373/crm-whatsapp/documentation/rzgfp5q/postman-v3',
    };
  },
  created() {
    this.loadColorsFromBackend();
  },
  mounted() {
    this.userProfile = localStorage.getItem('profile');
    this.usuario = JSON.parse(localStorage.getItem('usuario'))
  },
  methods: {
    applyColors() {
      const root = document.documentElement;
      root.style.setProperty("--q-neutral", this.colors.neutral);
      root.style.setProperty("--q-primary", this.colors.primary);
      root.style.setProperty("--q-secondary", this.colors.secondary);
      root.style.setProperty("--q-accent", this.colors.accent);
      root.style.setProperty("--q-warning", this.colors.warning);
      root.style.setProperty("--q-negative", this.colors.negative);
      root.style.setProperty("--q-positive", this.colors.positive);
      root.style.setProperty("--q-light", this.colors.light);
    },
    async loadColorsFromBackend() {
      try {
        const response = await MostrarCores();
        if (response.status === 200) {
          const companyData = response.data[0];
          const colorsArray = companyData.systemColors;
          this.colors = colorsArray.reduce((acc, colorObj) => {
            const key = colorObj.label.toLowerCase();
            acc[key] = colorObj[key]; // Use a chave correta aqui
            return acc;
          }, {});

          this.applyColors();
        } else {
          console.error('Error al cargar colores');
        }
      } catch (error) {
        console.error('Error al cargar colores:', error);
      }
    },
    async saveColorsToBackend() {
      try {
        const colorsArray = Object.keys(this.colors).map(key => ({
          label: key.charAt(0).toUpperCase() + key.slice(1),
          [key]: this.colors[key]
        }));

        // Remover aspas dos valores
        const fixedColorsArray = colorsArray.map(color => {
          const newColor = {};
          Object.keys(color).forEach(key => {
            if (typeof color[key] === 'string') {
              newColor[key] = color[key].replace(/"/g, ''); // Remover aspas dos valores
            } else {
              newColor[key] = color[key];
            }
          });
          return newColor;
        });

        const response = await AtualizarCores(fixedColorsArray);
        if (response.status === 200) {
          console.log(this.$t('customizar.notifications.successSaveColors'));
        } else {
          console.error(this.$t('customizar.notifications.errorSaveColors'));
        }
      } catch (error) {
        console.error(this.$t('customizar.notifications.errorSaveColors'), error);
      }
    },
    triggerLogoFileInput() {
      this.$refs.logoFileInput.click();
    },
    handleLogoFileUpload(event) {
      const target = event.target;
      if (target.files && target.files.length > 0) {
        const file = target.files[0];
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const allowedExtensions = ['jpg', 'jpeg', 'png'];
        
        if (!allowedTypes.includes(file.type) || !allowedExtensions.includes(fileExtension)) {
          this.$q.notify({
            type: 'negative',
            message: this.$t('customizar.notifications.errorLogo')
          });
          target.value = '';
          return;
        }
        
        this.selectedLogoFile = file;
      }
    },
    async uploadLogoFile() {
      if (!this.selectedLogoFile) return;

      const formData = new FormData();
      formData.append('file', this.selectedLogoFile);

      try {
        const response = await UploadLogo(formData);
        if (response.status === 200) {
          this.logoUrl = URL.createObjectURL(this.selectedLogoFile);
          console.log(this.$t('customizar.notifications.successUploadLogo'));
        } else {
          console.error(this.$t('customizar.notifications.errorUploadLogo'));
        }
      } catch (error) {
        console.error(this.$t('customizar.notifications.errorUploadLogo'), error);
      }
    },
    triggerIconFileInput() {
      this.$refs.iconFileInput.click();
    },
    handleIconFileUpload(event) {
      const target = event.target;
      if (target.files && target.files.length > 0) {
        const file = target.files[0];
        const fileExtension = file.name.split('.').pop().toLowerCase();
        
        if (fileExtension !== 'ico') {
          this.$q.notify({
            type: 'negative',
            message: this.$t('customizar.notifications.errorIcon')
          });
          target.value = '';
          return;
        }
        
        this.selectedIconFile = file;
      }
    },
    async uploadIconFile() {
      if (!this.selectedIconFile) return;

      const formData = new FormData();
      formData.append('file', this.selectedIconFile);

      try {
        const response = await UploadIcon(formData);
        if (response.status === 200) {
          this.iconUrl = URL.createObjectURL(this.selectedIconFile);
          console.log(this.$t('customizar.notifications.successUploadIcon'));
        } else {
          console.error(this.$t('customizar.notifications.errorUploadIcon'));
        }
      } catch (error) {
        console.error(this.$t('customizar.notifications.errorUploadIcon'), error);
      }
    },
    triggerVideoFileInput() {
      this.$refs.videoFileInput.click();
    },
    handleVideoFileUpload(event) {
      const target = event.target;
      if (target.files && target.files.length > 0) {
        const file = target.files[0];
        const fileExtension = file.name.split('.').pop().toLowerCase();
        
        if (fileExtension !== 'mp4') {
          this.$q.notify({
            type: 'negative',
            message: this.$t('customizar.notifications.errorVideo')
          });
          target.value = '';
          return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB
          this.$q.notify({
            type: 'negative',
            message: this.$t('customizar.notifications.errorVideoSize')
          });
          target.value = '';
          return;
        }
        
        this.selectedVideoFile = file;
        this.videoUrl = URL.createObjectURL(file);
      }
    },
    async uploadVideoFile() {
      if (!this.selectedVideoFile) return;

      const formData = new FormData();
      formData.append('file', this.selectedVideoFile);

      try {
        const response = await UploadVideo(formData);
        if (response.status === 200) {
          this.$q.notify({
            type: 'positive',
            message: this.$t('customizar.notifications.successUploadVideo')
          });
        } else {
          this.$q.notify({
            type: 'negative',
            message: this.$t('customizar.notifications.errorUploadVideo')
          });
        }
      } catch (error) {
        this.$q.notify({
          type: 'negative',
          message: this.$t('customizar.notifications.errorUploadVideo')
        });
      }
    },
    async buildFrontend() {
      this.loadingBar = true
      try {
        const response = await Build();
        if (response.status === 200) {
          console.log(this.$t('customizar.notifications.successRebuildFrontend'));
        } else {
          console.error(this.$t('customizar.notifications.errorRebuildFrontend'));
        }
      } catch (error) {
        console.error(this.$t('customizar.notifications.errorRebuildFrontend'), error);
      }
      setTimeout(() => {
        this.loadingBar = false;
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }, 20000);
    },
    async updateAppName() {
      if (!this.appName) {
        return;
      }

      try {
        const response = await UpdateName({ newAppName: this.appName });
        if (response.status === 200) {
          console.log(this.$t('customizar.notifications.successUpdateAppName'));
        } else {
          console.error(this.$t('customizar.notifications.errorUpdateAppName'));
        }
      } catch (error) {
        console.error(this.$t('customizar.notifications.errorUpdateAppName'), error);
      }
    },
    async alterarTenantPostmanLink(){
      try {
        await AlterarTenantPostmanLink({
          id: this.usuario.tenantId,
          postmanLink: this.postmanLink,
        })
        this.$q.notify({
          type: 'positive',
          message: this.$t('common.notifications.success'),
          progress: true,
          actions: [{ icon: 'close', round: true, color: 'white' }],
        })
      } catch (error) {
        console.error('error - AlterarConfiguracao', error)
        this.$notificarErro(this.$t('common.notifications.error'), error)
      } 
    },
  }
};
</script>

<style scoped>
.color-title {
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 4px;
}
.compact-card {
  padding: 0 8px;
}
.compact-row {
  margin-left: 0;
  margin-right: 0;
}
.color-picker-compact {
  min-width: 70px;
  max-width: 250px;
  min-height: 90px;
  margin: 0 auto;
  box-shadow: 0 1px 4px rgba(0,0,0,0.07);
}

.my-card {
  margin: 0 auto;
  margin-top: 10px;
  transition: all 0.3s ease;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.my-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.q-card-section {
  padding: 12px;
}

.q-card-section:first-child {
  background: rgba(var(--q-primary-rgb), 0.05);
  padding: 0.8rem 1rem;
}

.q-card-actions {
  padding: 8px 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.95);
}

.loading-bar {
  width: 100%;
  height: 4px;
  background-color: rgba(0, 0, 0, 0.06);
  position: relative;
  border-radius: 4px;
  overflow: hidden;
}

.loading-bar .bar {
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, var(--q-primary), var(--q-secondary));
  position: absolute;
  top: 0;
  left: 0;
  animation: loadingAnimation 1.5s ease-in-out infinite;
  border-radius: 4px;
}

@keyframes loadingAnimation {
  0% {
    width: 0;
    left: -100%;
  }
  50% {
    width: 100%;
    left: 0;
  }
  100% {
    width: 0;
    left: 100%;
  }
}

.q-input {
  transition: all 0.3s ease;
}

.q-input .q-field__control {
  background: rgba(255, 255, 255, 0.7);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.q-input .q-field__control:hover {
  background: rgba(255, 255, 255, 0.9);
}

.q-input.q-field--focused .q-field__control {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.q-btn {
  transition: all 0.3s ease;
  border-radius: 4px;
  font-weight: 500;
  letter-spacing: 0.1px;
  padding: 0.2rem 0.6rem;
  min-height: 24px;
  font-size: 0.85rem;
}

.q-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.my-card .q-btn {
  margin: 0 2px;
}

body.body--dark {
  .q-btn {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  }
  
  .q-btn:hover {
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2);
  }
}

.q-btn .q-icon {
  font-size: 1.1rem;
}

@media (max-width: 1024px) {
  .my-card {
    margin: 10px 0;
    border-radius: 8px;
  }
  
  .q-card-section {
    padding: 8px;
  }

  .q-card-actions {
    padding: 8px;
  }
}

.q-banner {
  border-radius: 8px;
  margin: 8px 0;
  padding: 8px;
  transition: all 0.3s ease;
}

.q-banner.bg-yellow {
  background: #fffbe6 !important;
  color: #222 !important;
  border: 1px solid #ffe58f !important;
  box-shadow: 0 2px 8px rgba(255, 229, 143, 0.2);
}

body.body--dark {
  .q-banner.bg-yellow {
    background: #fffbe6 !important;
    color: #222 !important;
    border: 1px solid #ffe58f !important;
  }

  .my-card {
    background: rgba(30, 30, 30, 0.95);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .q-input .q-field__control {
    background: rgba(255, 255, 255, 0.05);
  }

  .q-input .q-field__control:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  .q-input.q-field--focused .q-field__control {
    background: rgba(255, 255, 255, 0.15);
  }
}

.text-center[style*="height: 60px"] {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 8px;
  margin: 8px 0;
  transition: all 0.3s ease;
}

.text-center[style*="height: 60px"]:hover {
  background: rgba(0, 0, 0, 0.04);
}

.q-color.color-picker-mini {
  min-width: 80px;
  max-width: 120px;
  min-height: 120px;
  max-height: 160px;
}

.q-color {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.q-color:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}
</style>