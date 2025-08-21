<template>
  <div class="funnel-calendar" v-if="(userProfile === 'admin' || pageAllowed)">
    <div class="calendar-header">
      <q-btn flat icon="chevron_left" @click="mudarMes(-1)" />
      <div class="calendar-title">
        {{ mesAtualFormatado }}
      </div>
      <q-btn flat icon="chevron_right" @click="mudarMes(1)" />
      <q-select
        v-model="limiteLocal"
        :options="opcoesLimite"
        :label="$t('funil.limiteRegistros')"
        outlined
        dense
        emit-value
        map-options
        clearable
        class="q-ml-md"
        style="width: 150px"
      />
    </div>

    <div class="calendar-grid">
      <!-- Cabeçalho dos dias da semana -->
      <div class="calendar-weekdays">
        <div v-for="dia in diasSemana" :key="dia" class="weekday">
          {{ dia }}
        </div>
      </div>

      <!-- Grid do calendário -->
      <div class="calendar-days">
        <div
          v-for="(dia, index) in diasDoMes"
          :key="index"
          class="calendar-day"
          :class="{
            'other-month': !dia.pertenceAoMes,
            'has-opportunities': dia.opportunities?.length > 0,
            'selected': diaSelecionado === dia.data
          }"
          @click="selecionarDia(dia)"
        >
          <div class="day-number">{{ dia.numero }}</div>
          <div v-if="dia.opportunities?.length > 0" class="opportunity-count">
            {{ dia.opportunities.length }}
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de oportunidades do dia selecionado -->
    <q-dialog v-model="dialogAberto" persistent maximized>
      <q-card class="opportunities-modal">
        <div class="list-header">
          <h3 v-if="diaSelecionado">{{ formatarData(diaSelecionado) }}</h3>
          <div class="header-actions">
            <div style="display: inline-block; position: relative;">
              <q-btn
                color="primary"
                icon="add"
                :label="$t('funil.novaOportunidade')"
                @click="abrirOportunidade()"
                class="q-mr-sm"
                :disable="isDataPassada"
              />
              <q-tooltip v-if="isDataPassada">
                {{ $t('funil.dataAnteriorNaoPermitida') }}
              </q-tooltip>
            </div>
            <q-btn flat icon="close" @click="fecharDialog" />
          </div>
        </div>
        <div class="opportunities-grid">
          <OpportunityCard
            v-for="opp in oportunidadesDoDiaSelecionado"
            :key="opp.id"
            :oportunidade="opp"
            @click="abrirOportunidade(opp)"
          />
        </div>
      </q-card>
    </q-dialog>

    <OpportunityForm
      v-if="showOpportunityForm"
      :oportunidade="oportunidadeSelecionada"
      :pipelines="pipelines"
      :stages="stages"
      :responsaveis="responsaveis"
      :contatos="[]"
      @close="fecharOportunidade"
      @saved="onOportunidadeSalva"
    />
  </div>
</template>

<script>
import { ListarPipelines } from 'src/service/funil'
import { ListarStages } from 'src/service/estagio'
import { ListarOpportunities } from 'src/service/oportunidade'
import { ListarUsuarios } from 'src/service/user'
import OpportunityForm from './OpportunityForm.vue'
import OpportunityCard from './OpportunityCard.vue'

export default {
  name: 'FunnelCalendar',
  components: {
    OpportunityForm,
    OpportunityCard
  },
  data() {
    return {
      userProfile: 'user',
      pageAllowed: true,
      dataAtual: new Date(),
      diaSelecionado: null,
      dialogAberto: false,
      pipelines: [],
      stages: [],
      responsaveis: [],
      oportunidades: [],
      showOpportunityForm: false,
      oportunidadeSelecionada: null,
      limiteLocal: 1000,
      opcoesLimite: [10, 20, 30, 50, 100, 1000, 5000, { label: 'Todos', value: 0 }]
    }
  },
  computed: {
    diasSemana() {
      return ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sáb']
    },
    mesAtualFormatado() {
      return this.dataAtual.toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
      })
    },
    diasDoMes() {
      const ano = this.dataAtual.getFullYear()
      const mes = this.dataAtual.getMonth()
      
      const primeiroDia = new Date(ano, mes, 1)
      const ultimoDia = new Date(ano, mes + 1, 0)
      
      const dias = []
      
      // Adiciona dias do mês anterior
      const primeiroDiaSemana = primeiroDia.getDay()
      for (let i = primeiroDiaSemana - 1; i >= 0; i--) {
        const data = new Date(ano, mes, -i)
        dias.push({
          data: data,
          numero: data.getDate(),
          pertenceAoMes: false,
          opportunities: []
        })
      }
      
      // Adiciona dias do mês atual
      for (let i = 1; i <= ultimoDia.getDate(); i++) {
        const data = new Date(ano, mes, i)
        dias.push({
          data: data,
          numero: i,
          pertenceAoMes: true,
          opportunities: this.oportunidadesDoDia(data)
        })
      }
      
      // Adiciona dias do próximo mês
      const ultimoDiaSemana = ultimoDia.getDay()
      for (let i = 1; i < 7 - ultimoDiaSemana; i++) {
        const data = new Date(ano, mes + 1, i)
        dias.push({
          data: data,
          numero: data.getDate(),
          pertenceAoMes: false,
          opportunities: []
        })
      }
      
      return dias
    },
    oportunidadesDoDia() {
      return (data) => {
        return this.oportunidades.filter(opp => {
          const dataOpp = new Date(opp.closingForecast)
          return this.mesmaDataUTC(dataOpp, data)
        })
      }
    },
    oportunidadesDoDiaSelecionado() {
      if (!this.diaSelecionado) return []
      return this.oportunidades.filter(opp => {
        const dataOpp = new Date(opp.closingForecast)
        return this.mesmaDataUTC(dataOpp, this.diaSelecionado)
      })
    },
    isDataPassada() {
      if (!this.diaSelecionado) return false;
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);
      const dataSel = new Date(this.diaSelecionado);
      dataSel.setHours(0, 0, 0, 0);
      return dataSel < hoje;
    }
  },
  watch: {
    limiteLocal(newVal) {
      this.carregarDados()
    }
  },
  async created() {
    await this.carregarDados()
  },
  methods: {
    mesmaDataUTC(date1, date2) {
      if (!date1 || !date2) return false;
      return (
        date1.getUTCFullYear() === date2.getUTCFullYear() &&
        date1.getUTCMonth() === date2.getUTCMonth() &&
        date1.getUTCDate() === date2.getUTCDate()
      );
    },
    async carregarDados() {
      try {
        // Calcula o primeiro e último dia do mês selecionado
        const primeiroDia = new Date(this.dataAtual.getFullYear(), this.dataAtual.getMonth(), 1)
        const ultimoDia = new Date(this.dataAtual.getFullYear(), this.dataAtual.getMonth() + 1, 0)
        
        // Ajusta para o início e fim do dia em UTC
        primeiroDia.setUTCHours(0, 0, 0, 0)
        ultimoDia.setUTCHours(23, 59, 59, 999)
        
        // Formata as datas para o formato ISO
        const dataInicio = primeiroDia.toISOString()
        const dataFim = ultimoDia.toISOString()

        // Primeiro, busca todas as oportunidades do mês sem limite
        const [resOpp, resStages, resPipes, resUsers] = await Promise.all([
          ListarOpportunities({
            page: 1,
            limit: 1000, // Busca todas as oportunidades do mês
            dataInicio,
            dataFim
          }),
          ListarStages({
            page: 1,
            limit: 100
          }),
          ListarPipelines({
            page: 1,
            limit: 100
          }),
          ListarUsuarios()
        ])

        // Filtra as oportunidades para garantir que estão no mês correto
        let oportunidadesFiltradas = resOpp.data.data.filter(opp => {
          const dataOpp = new Date(opp.closingForecast)
          return dataOpp >= primeiroDia && dataOpp <= ultimoDia
        })

        // Aplica o limite local após filtrar
        if (this.limiteLocal && this.limiteLocal > 0) {
          oportunidadesFiltradas = oportunidadesFiltradas.slice(0, this.limiteLocal)
        }

        this.oportunidades = oportunidadesFiltradas.map(o => ({
          ...o,
          stageId: Number(o.stageId),
          pipelineId: Number(o.pipelineId),
          value: Number(o.value),
          status: o.status ? o.status.toLowerCase() : ''
        }))

        this.stages = resStages.data.data
        this.pipelines = resPipes.data.data
        this.responsaveis = (resUsers.data.users || [])
          .filter(user => user.profile !== 'superadmin')
          .map(user => ({
            label: user.name,
            value: user.id
          }))
      } catch (error) {
        console.error('Error al cargar datos:', error)
        this.$q.notify({
          type: 'negative',
          message: this.$t('funil.loadError')
        })
      }
    },
    mudarMes(incremento) {
      const novoMes = new Date(this.dataAtual)
      novoMes.setMonth(novoMes.getMonth() + incremento)
      this.dataAtual = novoMes
      this.carregarDados() // Recarrega os dados ao mudar o mês
    },
    selecionarDia(dia) {
      // Permite abrir o dialog para qualquer data
      this.diaSelecionado = dia.data
      this.dialogAberto = true
    },
    formatarData(data) {
      return data.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    },
    abrirOportunidade(opp = null) {
      if (opp) {
        this.oportunidadeSelecionada = opp
      } else {
        // Se for uma nova oportunidade, inclui a data selecionada
        const dataSelecionada = this.diaSelecionado ? new Date(this.diaSelecionado) : new Date()
        
        // Verifica se a data é anterior ao dia atual
        const hoje = new Date()
        hoje.setHours(0, 0, 0, 0)
        
        if (dataSelecionada < hoje) {
          this.$q.notify({
            type: 'negative',
            message: this.$t('funil.dataAnteriorNaoPermitida')
          })
          return
        }
        
        // Ajusta para o fuso horário local
        const ano = dataSelecionada.getFullYear()
        const mes = String(dataSelecionada.getMonth() + 1).padStart(2, '0')
        const dia = String(dataSelecionada.getDate()).padStart(2, '0')
        
        this.oportunidadeSelecionada = {
          closingForecast: `${ano}-${mes}-${dia}` // Formato YYYY-MM-DD
        }
      }
      this.showOpportunityForm = true
    },
    fecharOportunidade() {
      this.showOpportunityForm = false
      this.oportunidadeSelecionada = null
      // Não fecha o dialog, apenas o formulário
    },
    fecharDialog() {
      this.dialogAberto = false
      this.diaSelecionado = null
    },
    async onOportunidadeSalva() {
      await this.carregarDados()
      this.fecharOportunidade()
      // Não fecha o dialog, apenas atualiza as oportunidades
      if (this.diaSelecionado) {
        // Força a atualização do computed property
        this.$forceUpdate()
      }
    }
  },
  async mounted() {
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
    this.userProfile = localStorage.getItem('profile')
    const menuPermissions = JSON.parse(localStorage.getItem('menuPermissions'))
    this.pageAllowed = menuPermissions?.kanban === true;
  }
}
</script>

<style scoped>
.funnel-calendar {
  padding: 12px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  flex-wrap: wrap;
}

.calendar-title {
  font-size: 1rem;
  font-weight: 600;
  text-transform: capitalize;
}

.calendar-grid {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 12px;
  flex: 1;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
}

.weekday {
  text-align: center;
  font-weight: 600;
  color: var(--q-primary);
  padding: 4px;
  font-size: 0.9rem;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.calendar-day {
  height: 40px;
  padding: 4px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }

  &.other-month {
    opacity: 0.5;
  }

  &.has-opportunities {
    background: rgba(0, 163, 0, 0.1);
    border: 1px solid rgba(0, 163, 0, 0.2);
  }

  &.selected {
    background: var(--q-primary);
    color: white;
  }
}

.day-number {
  font-size: 0.85rem;
  font-weight: 500;
  line-height: 1;
}

.opportunity-count {
  position: absolute;
  top: 1px;
  right: 1px;
  background: var(--q-primary);
  color: white;
  font-size: 0.65rem;
  padding: 1px 3px;
  border-radius: 6px;
  line-height: 1;
}

.opportunities-modal {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 24px;
  border-radius: 20px;
  background: rgba(255,255,255,0.98);
  min-height: 300px;
  position: relative;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);

  h3 {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--q-primary);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.funnel-calendar__add-btn {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }
}

@media (max-width: 600px) {
  .opportunities-modal {
    padding: 12px 4px;
    border-radius: 0;
  }
}
</style> 