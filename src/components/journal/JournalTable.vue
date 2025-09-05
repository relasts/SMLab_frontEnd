<template>
    <div class="table-up-search">
        <div>
            <label for="month">{{ t('primeVue.month') }}</label>
            <PSelect
                id="month"
                v-model="selectedMonth"
                :options="months"
                option-value="value"
                option-label="label"
            />
        </div>

        <div>
            <label for="year">{{ t('primeVue.year') }}</label>
            <PSelect
                id="year"
                v-model="selectedYear"
                option-value="value"
                option-label="label"
                :options="years"
            />
        </div>

        <PButton
            :label="t('primeVue.show')"
            icon="pi pi-search"
            @click="rebuildTable"
        />
    </div>

    <div v-if="currentDaysInMonth">
        <div class="table-data">
            <PDataTable
                :value="studentsWithGrades"
                paginator
                show-gridlines
                :rows="tableRows"
                :rows-per-page-options="[5, 10, 20, 50]"
                responsive-layout="scroll"
                size="small"
            >
                <PColumnGroup type="header">
                    <PRow>
                        <PColumn
                            :header="t('primeVue.app.fio')"
                            :rowspan="2"
                            header-class="table-text-center"
                        />
                        <PColumn
                            :header="currentMonth"
                            :colspan="currentDaysInMonth"
                            header-class="table-text-center"
                        />
                    </PRow>

                    <PRow>
                        <PColumn
                            v-for="day in currentDaysInMonth"
                            :key="'head-' + day"
                            :header="day"
                            header-class="table-text-center"
                            :header-style="{
                                minWidth: '36px',
                                width: '36px',
                                textAlign: 'center',
                            }"
                        />
                    </PRow>
                </PColumnGroup>

                <PColumn field="fullName" />

                <PColumn
                    v-for="day in currentDaysInMonth"
                    :key="'col-' + day"
                    :body-style="{ padding: 0, height: '40px' }"
                >
                    <template #body="slotProps">
                        <PInputNumber
                            v-model="slotProps.data.days[day]"
                            :min="2"
                            :max="5"
                            class="input-table"
                        />
                    </template>
                </PColumn>
            </PDataTable>
        </div>
        <div class="add-button-up-table">
            <PButton
                class="p-mt-3"
                :label="t('primeVue.save')"
                icon="pi pi-save"
                @click="saveGrades"
            />
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    students: {
        type: Array,
        required: true,
    },
    journals: {
        type: Array,
        required: true,
    },
});

const studentsWithGrades = ref([]);
console.log(studentsWithGrades, props.students, props.journals);
import { computed, toRaw, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useGradesStore } from '@/store/grades';
import { useToast } from 'primevue/usetoast';

const { t, tm } = useI18n();
const store = useGradesStore();
const toast = useToast();

const emit = defineEmits(['save']);

const tableRows = ref(10);
const selectedMonth = ref(new Date().getMonth() + 1);
const selectedYear = ref(new Date().getFullYear());

const months = computed(() => {
    const monthNames = tm('primeVue.monthNames');
    if (!Array.isArray(monthNames)) return [];

    return monthNames.map((label, index) => ({
        label,
        value: index + 1,
    }));
});

const years = Array.from({ length: 5 }, (_, i) => {
    const y = new Date().getFullYear();
    return { label: y - 2 + i, value: y - 2 + i };
});

const currentDaysInMonth = ref(0);
const currentMonth = ref('');
function rebuildTable() {
    const targetMonth = selectedMonth.value;
    const targetYear = selectedYear.value;

    const daysInMonth = new Date(targetYear, targetMonth, 0).getDate();

    studentsWithGrades.value = props.students.map((student) => {
        const days = {};
        for (let i = 1; i <= daysInMonth; i++) days[i] = '';

        props.journals
            .filter((j) => {
                const date = new Date(j.date * 1000);
                return (
                    j.studentCode === student.code &&
                    date.getMonth() + 1 === targetMonth &&
                    date.getFullYear() === targetYear
                );
            })
            .forEach((j) => {
                const day = new Date(j.date * 1000).getDate();
                days[day] = j.grade;
            });

        return {
            studentCode: student.code,
            fullName: student.fullName,
            days,
        };
    });
    console.log(studentsWithGrades.value, '***', props.students);
    currentDaysInMonth.value = daysInMonth;
    currentMonth.value =
        months.value.find((m) => m.value === targetMonth)?.label || '';
}

function saveGrades() {
    console.log(props.journals);
    const updated = props.journals;

    for (const s of toRaw(studentsWithGrades.value)) {
        for (const [dayStr, grade] of Object.entries(s.days)) {
            if (grade !== '' && grade !== null && grade !== undefined) {
                const dateObj = new Date(
                    selectedYear.value,
                    selectedMonth.value - 1,
                    Number(dayStr)
                );
                const timestamp = Math.floor(dateObj.getTime() / 1000);
                console.log('-----------', s, dayStr, grade);

                const existing = updated.find(
                    (j) =>
                        j.studentCode === s.studentCode && j.date === timestamp
                );

                if (existing) {
                    existing.grade = grade;
                } else {
                    updated.push({
                        studentCode: s.studentCode,
                        date: timestamp,
                        grade,
                    });
                }
            }
        }
    }

    try {
        emit('save', updated);
        store.setJournals(updated);

        toast.add({
            severity: 'success',
            summary: 'Успех',
            detail: 'Журнал успешно сохранён',
            life: 3000,
        });
    } catch (e) {
        toast.add({
            severity: 'error',
            summary: 'Ошибка',
            detail: 'Не удалось сохранить журнал',
            life: 4000,
        });
        console.error(e);
    }
}
</script>

<style scoped>
:deep(.table-text-center) > div {
    text-align: center;
    justify-content: center;
}
:deep(.input-table) {
    height: 100%;
    display: flex;
    align-items: stretch;
}

:deep(.input-table input) {
    height: 100%;
    padding: 0.5rem;
    box-sizing: border-box;
    width: 36px;
    text-align: center;
    border: none;
}
</style>
