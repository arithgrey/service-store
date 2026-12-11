<template>
  <div>
    <CalendarNavigation
      :current-month="currentMonth"
      @previous-month="previousMonth"
      @next-month="nextMonth"
      @go-to-today="goToToday"
    />

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
      <CalendarMonth
        :month-date="currentMonth"
        :min-date="minDate"
        :selected-date="selectedStartDay"
        @date-selected="handleDayClick"
      />
      <CalendarMonth
        :month-date="nextMonthDate"
        :min-date="minDate"
        :selected-date="selectedStartDay"
        @date-selected="handleDayClick"
      />
    </div>

    <div v-if="mode === 'range' && rangeStart && !rangeEnd" class="mt-3 text-sm text-blue-700">
      Ahora selecciona la fecha de fin del servicio
    </div>

    <div v-if="selectionSummary" class="mt-3 p-3 bg-blue-50 rounded-md text-sm text-blue-800">
      {{ selectionSummary }}
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import CalendarMonth from '@/components/Calendar/CalendarMonth.vue';
import CalendarNavigation from '@/components/Calendar/CalendarNavigation.vue';

export default {
  name: 'DeliveryDatePicker',

  components: {
    CalendarMonth,
    CalendarNavigation
  },

  props: {
    mode: {
      type: String,
      required: true,
      validator: (v) => ['single', 'range'].includes(v)
    },
    minDays: {
      type: Number,
      default: 1
    },
    // Venta manual (admin): permite registrar fechas pasadas (Decisión #1 del plan).
    allowPast: {
      type: Boolean,
      default: false
    }
  },

  emits: ['date-selected'],

  data() {
    return {
      currentMonth: moment(),
      rangeStart: null,
      rangeEnd: null
    };
  },

  computed: {
    minDate() {
      if (this.allowPast) return null;
      return moment().add(this.minDays, 'days');
    },
    nextMonthDate() {
      return moment(this.currentMonth).add(1, 'month');
    },
    selectedStartDay() {
      if (!this.rangeStart) return null;
      return { date: moment(this.rangeStart) };
    },
    selectionSummary() {
      if (this.mode === 'single' && this.rangeStart) {
        return `Fecha de entrega: ${moment(this.rangeStart).format('dddd D [de] MMMM [de] YYYY')}`;
      }
      if (this.mode === 'range' && this.rangeStart && this.rangeEnd) {
        return `Del ${moment(this.rangeStart).format('D [de] MMMM')} al ${moment(this.rangeEnd).format('D [de] MMMM [de] YYYY')}`;
      }
      return null;
    }
  },

  mounted() {
    moment.locale('es');
  },

  methods: {
    handleDayClick(day) {
      if (this.mode === 'single') {
        this.rangeStart = day.date;
        this.rangeEnd = null;
        this.$emit('date-selected', {
          start: day.date.format('YYYY-MM-DD'),
          end: null
        });
        return;
      }

      // Modo range
      if (!this.rangeStart || (this.rangeStart && this.rangeEnd)) {
        // Primer click o reinicio
        this.rangeStart = day.date;
        this.rangeEnd = null;
      } else {
        // Segundo click — verificar orden
        if (day.date.isBefore(this.rangeStart, 'day')) {
          // Si eligió antes del inicio, intercambiar
          this.rangeEnd = moment(this.rangeStart);
          this.rangeStart = day.date;
        } else {
          this.rangeEnd = day.date;
        }
        this.$emit('date-selected', {
          start: this.rangeStart.format('YYYY-MM-DD'),
          end: this.rangeEnd.format('YYYY-MM-DD')
        });
      }
    },

    previousMonth() {
      this.currentMonth = moment(this.currentMonth).subtract(1, 'month');
    },
    nextMonth() {
      this.currentMonth = moment(this.currentMonth).add(1, 'month');
    },
    goToToday() {
      this.currentMonth = moment();
    }
  }
};
</script>
