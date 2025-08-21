<template>
  <q-dialog :value="true" @hide="$emit('close')" persistent>
    <q-card class="opportunity-form__modal">
      <q-inner-loading :showing="loading">
        <q-spinner-dots size="50px" color="primary" />
      </q-inner-loading>
      <q-card-section>
        <div class="text-h6 text-primary">
          {{ oportunidade && oportunidade.id ? $t('funil.editarOportunidade') : $t('funil.criarOportunidade') }}
          <q-btn round
            class="q-ml-md"
            color="negative"
            icon="mdi-close"
            @click="$emit('close')" />
        </div>
      </q-card-section>
      <q-card-section>
        <form @submit.prevent="salvar">
          <div class="form-group">
            <label>{{ $t('funil.nome') }}</label>
            <q-input v-model="form.name" :label="$t('funil.nome')" outlined dense required />
          </div>
          <div class="form-group">
            <label>{{ $t('funil.pipeEtapa') }}</label>
            <q-select
              v-model="form.stageId"
              :options="stagesCombinados.map(stage => ({
                label: pipelineNome(stage.pipelineId) + ' > ' + stage.name,
                value: stage.id
              }))"
              :label="$t('funil.pipeEtapa')"
              emit-value
              map-options
              required
              clearable
            />
          </div>
          <div class="form-group">
            <label>{{ $t('funil.responsavel') }}</label>
            <q-select v-model="form.responsibleId" :options="responsaveisCombinados" :label="$t('funil.responsavel')" clearable emit-value map-options />
          </div>
          <div class="form-group">
            <label>{{ $t('funil.contato') }}</label>
            <q-select
              v-model="contatoSelecionado"
              :options="contatosCombinados"
              :loading="loading"
              :disable="!!oportunidade?.id"
              :class="{ 'disabled-input': !!oportunidade?.id }"
              input-debounce="700"
              @filter="localizarContato"
              @input="onContatoSelecionado"
              use-input
              hide-selected
              fill-input
              clearable
              option-label="name"
              option-value="id"
              :label="$t('common.search')"
              :hint="$t('atendimentoChat.forwardHint')"
            >
              <template v-slot:option="scope">
                <q-item v-bind="scope.itemProps" v-on="scope.itemEvents" v-if="scope.opt.name">
                  <q-item-section>
                    <q-item-label>{{ scope.opt.name }}</q-item-label>
                    <q-item-label caption>{{ scope.opt.number }}</q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>
          <div class="form-group">
            <label>{{ $t('funil.previsaoFechamento') }}</label>
            <q-input
              v-model="form.closingForecast"
              filled
              type="date"
              :rules="dateRules"
              :hint="$t('funil.selecioneData')"
            />
          </div>
          <div class="form-group">
            <label>{{ $t('funil.valor') }}</label>
            <q-input v-model.number="form.value" type="number" min="0" step="0.01" :label="$t('funil.valor')" outlined dense />
          </div>
          <div class="form-group">
            <label>{{ $t('funil.descricao') }}</label>
            <q-input v-model="form.description" type="textarea" :label="$t('funil.descricao')" outlined dense autogrow />
          </div>
          <div class="form-group">
            <label>{{ $t('funil.status') }}</label>
            <q-select v-model="form.status" :options="statusOptions" :label="$t('funil.status')" emit-value map-options clearable />
          </div>
          <div class="opportunity-form__actions">
            <q-btn flat :label="$t('funil.cancelar')" color="negative" @click="$emit('close')" />
            <q-btn flat :label="$t('funil.salvar')" color="primary" type="submit" />
          </div>
        </form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script>
import { CriarOpportunity, AlterarOpportunity } from 'src/service/oportunidade'
import { ListarPipelines } from 'src/service/funil'
import { ListarStages } from 'src/service/estagio'
import { ListarUsuarios } from 'src/service/user'
import { ListarContatos, ObterContato } from 'src/service/contatos'

export default {
  name: 'OpportunityForm',
  props: {
    oportunidade: Object,
    pipelines: {
      type: Array,
      default: () => []
    },
    stages: {
      type: Array,
      default: () => []
    },
    responsaveis: {
      type: Array,
      default: () => []
    },
    contatos: {
      type: Array,
      default: () => []
    },
    ticketFocado: Object
  },
  data() {
    return {
      form: {
        name: '',
        stageId: '',
        responsibleId: '',
        contactId: '',
        closingForecast: '',
        value: 0,
        description: '',
        status: 'open'
      },
      statusOptions: [
        { label: this.$t('funil.aberto'), value: 'open' },
        { label: this.$t('funil.ganho'), value: 'win' },
        { label: this.$t('funil.perdido'), value: 'lose' }
      ],
      dateRules: [
        val => !!val || this.$t('funil.dataObrigatoria'),
        val => {
          const selectedDate = new Date(val)
          const today = new Date()
          return selectedDate >= today || this.$t('funil.dataFutura')
        }
      ],
      pipelinesLocal: [],
      stagesLocal: [],
      responsaveisLocal: [],
      loading: false,
      contatoSelecionado: null,
      contatosLocal: []
    }
  },
  computed: {
    pipelinesCombinados() {
      return this.pipelines.length ? this.pipelines : this.pipelinesLocal
    },
    stagesCombinados() {
      return this.stages.length ? this.stages : this.stagesLocal
    },
    responsaveisCombinados() {
      return this.responsaveis.length ? this.responsaveis : this.responsaveisLocal
    },
    contatosCombinados() {
      return this.contatos.length ? this.contatos : this.contatosLocal
    }
  },
  watch: {
    ticketFocado: {
      immediate: true,
      async handler(val) {
        if (val?.contact?.id) {
          this.form.contactId = val.contact.id;
          if (val.contact.name) {
            this.contatoSelecionado = {
              id: val.contact.id,
              name: val.contact.name,
              number: val.contact.number
            };
            this.contatosLocal = [this.contatoSelecionado];
          } else {
            await this.carregarDadosContato(val.contact.id);
          }
        } else if (val?.contact?.name) {
          this.contatoSelecionado = {
            id: val.contact.id,
            name: val.contact.name,
            number: val.contact.number
          };
          this.contatosLocal = [this.contatoSelecionado];
        }
      }
    },
    oportunidade: {
      immediate: true,
      async handler(val) {
        if (val) {
          let closingForecast = val.closingForecast
          if (closingForecast) {
            closingForecast = closingForecast.split('T')[0]
          }
          
          this.form = { 
            ...val, 
            closingForecast
          }
          
          if (val.contactId) {
            await this.carregarDadosContato(val.contactId);
          }
        } else {
          this.form = {
            name: '',
            stageId: '',
            responsibleId: '',
            contactId: this.ticketFocado?.contact?.id || '',
            closingForecast: '',
            value: 0,
            description: '',
            status: 'open'
          }
        }
      }
    }
  },
  methods: {
    async carregarDados() {
      if (this.pipelines.length && this.stages.length && this.responsaveis.length) {
        return;
      }

      this.loading = true;
      try {
        const [resStages, resPipes, resUsers] = await Promise.all([
          ListarStages(),
          ListarPipelines(),
          ListarUsuarios()
        ]);

        this.stagesLocal = resStages.data.data || [];
        this.pipelinesLocal = resPipes.data.data || [];
        this.responsaveisLocal = (resUsers.data.users || [])
          .filter(user => user.profile !== 'superadmin')
          .map(user => ({
            label: user.name,
            value: user.id
          }));
      } catch (error) {
        console.error('Error al cargar datos:', error);
        this.$q.notify({
          type: 'negative',
          message: this.$t('funil.loadError')
        });
      } finally {
        this.loading = false;
      }
    },
    pipelineNome(pipelineId) {
      const pipeline = this.pipelinesCombinados.find(p => p.id === pipelineId)
      return pipeline ? pipeline.name : ''
    },
    async salvar() {
      const stage = this.stagesCombinados.find(s => s.id === this.form.stageId)
      const pipelineId = stage ? stage.pipelineId : null

      const payload = {
        ...this.form,
        pipelineId,
        closingForecast: this.form.closingForecast ? new Date(this.form.closingForecast).toISOString() : null
      }

      try {
        if (this.form.id) {
          await AlterarOpportunity(payload)
          this.$q.notify({
            type: 'positive',
            message: this.$t('funil.oportunidadeAtualizada')
          })
        } else {
          await CriarOpportunity(payload)
          this.$q.notify({
            type: 'positive',
            message: this.$t('funil.oportunidadeCriada')
          })
        }
        this.$emit('saved')
        this.$emit('close')
      } catch (error) {
        console.error('Erro ao salvar oportunidade:', error)
        this.$q.notify({
          type: 'negative',
          message: this.$t('funil.erroSalvar')
        })
      }
    },
    async localizarContato(search, update, abort) {
      if (search.length < 2) {
        if (this.contatosLocal.length) {
          update(() => {
            this.contatosLocal = [...this.contatosLocal]
          })
        }
        abort()
        return
      }

      this.loading = true
      try {
        const { data } = await ListarContatos({
          searchParam: search,
        })

        update(() => {
          if (data.contacts.length) {
            this.contatosLocal = data.contacts
          } else {
            this.contatosLocal = []
          }
        })
      } catch (error) {
        console.error('Error al buscar contactos:', error)
        this.$q.notify({
          type: 'negative',
          message: this.$t('funil.contactError')
        })
      } finally {
        this.loading = false
      }
    },
    onContatoSelecionado(contato) {
      if (contato) {
        this.form.contactId = contato.id
      } else {
        this.form.contactId = ''
      }
    },
    async carregarDadosContato(contactId) {
      try {
        const { data } = await ObterContato(contactId);
        if (data) {
          this.contatoSelecionado = data;
          this.contatosLocal = [data];
        }
      } catch (error) {
        console.error('Error al cargar datos de contacto:', error);
      }
    }
  },
  async mounted() {
    await this.carregarDados()

  }
}
</script>

<style scoped>
.opportunity-fo
  rm__modal {
    min-width: 400px;
    max-width: 95vw;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: slideUp 0.3s ease;
  }

.text-h6.text-primary {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 24px;
  letter-spacing: 0.3px;
}

.form-group {
  margin-bottom: 20px;

  label {
    font-weight: 500;
    display: block;
    margin-bottom: 8px;
    color: #2c3e50;
    font-size: 0.95rem;
  }

  input,
  select,
  textarea {
    width: 100%;
    padding: 12px;
    border-radius: 12px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    font-size: 1rem;
    background: rgba(255, 255, 255, 0.7);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.9);
      border-color: rgba(0, 163, 0, 0.2);
    }

    &:focus {
      outline: none;
      border-color: #00a300;
      box-shadow: 0 0 0 3px rgba(0, 163, 0, 0.1);
      background: #fff;
    }
  }

  textarea {
    min-height: 100px;
    resize: vertical;
  }
}

.opportunity-form__actions {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 32px;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

body.body--dark .opportunity-form__modal {
  background: rgba(30, 30, 30, 0.98);
  border: 1px solid rgba(255,255,255,0.08);
  color: #fff;
}

body.body--dark .text-h6.text-primary {
  color: #fff;
}

body.body--dark .form-group label {
  color: #eee;
}

body.body--dark .form-group input,
body.body--dark .form-group select,
body.body--dark .form-group textarea {
  background: rgba(40, 40, 40, 0.85);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.08);
}

body.body--dark .form-group input:focus,
body.body--dark .form-group select:focus,
body.body--dark .form-group textarea:focus {
  border-color: var(--q-primary, #00a300);
  background: #222;
}

body.body--dark .form-group input::placeholder,
body.body--dark .form-group textarea::placeholder {
  color: #bbb;
}

body.body--dark .opportunity-form__modal .q-input .q-field__control,
body.body--dark .opportunity-form__modal .q-select .q-field__control {
  background: rgba(255, 255, 255, 0.05);
}

body.body--dark .opportunity-form__modal .q-input .q-field__control:hover,
body.body--dark .opportunity-form__modal .q-select .q-field__control:hover {
  background: rgba(255, 255, 255, 0.1);
}

body.body--dark .opportunity-form__modal .q-input.q-field--focused .q-field__control,
body.body--dark .opportunity-form__modal .q-select.q-field--focused .q-field__control {
  background: rgba(255, 255, 255, 0.15);
}

body.body--dark :deep(.q-menu__content),
body.body--dark :deep(.q-select__dropdown-content),
body.body--dark :deep(.q-virtual-scroll__content),
body.body--dark :deep(.q-item) {
  background: #222 !important;
  color: #fff !important;
}

body.body--dark :deep(.q-item--active),
body.body--dark :deep(.q-item--highlighted) {
  background: #fff !important;
  color: #222 !important;
}

@media (max-width: 600px) {
  .opportunity-form__modal {
    min-width: 90vw;
    padding: 0.5rem;
    border-radius: 12px;
  }
  
  .q-card-section {
    padding: 0.7rem !important;
  }
}

.disabled-input {
  opacity: 0.7;
  cursor: not-allowed;
  background: rgba(0, 0, 0, 0.05) !important;
}

body.body--dark .disabled-input {
  background: rgba(255, 255, 255, 0.05) !important;
}

.q-select.disabled-input :deep(.q-field__control) {
  background: rgba(0, 0, 0, 0.05) !important;
  cursor: not-allowed;
}

body.body--dark .q-select.disabled-input :deep(.q-field__control) {
  background: rgba(255, 255, 255, 0.05) !important;
}
</style>