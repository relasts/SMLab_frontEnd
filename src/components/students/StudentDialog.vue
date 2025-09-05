<template>
    <PDialog
        v-model:visible="visible"
        :header="t('primeVue.app.editStudent')"
        modal
        :style="{ width: '25rem' }"
        :closable="false"
    >
        <div class="dialogEditBlock">
            <div>
                <label for="code">{{ t('primeVue.app.code') }}</label>
                <InputText
                    id="code"
                    v-model="formData.code"
                    :invalid="!!codeError.code"
                    @input="() => (codeError.code = '')"
                />
                <small
                    v-if="codeError.code"
                    class="p-error"
                    >{{ codeError.code }}</small
                >
            </div>
            <div>
                <label for="fullName">{{ t('primeVue.app.fio') }}</label>
                <InputText
                    id="fullName"
                    v-model="formData.fullName"
                    :invalid="!!codeError.fullName"
                    @input="() => (codeError.fullName = '')"
                />
                <small
                    v-if="codeError.fullName"
                    class="p-error"
                    >{{ codeError.fullName }}</small
                >
            </div>
            <div>
                <label for="datetime">{{ t('primeVue.app.date') }}</label>
                <PDatePicker
                    id="datetime"
                    v-model="datetimeAsDate"
                    :invalid="!!codeError.datetime"
                    date-format="dd.mm.yy"
                    @input="() => (codeError.datetime = '')"
                />
                <small
                    v-if="codeError.datetime"
                    class="p-error"
                    >{{ codeError.datetime }}</small
                >
            </div>
        </div>

        <template #footer>
            <PButton
                :label="t('primeVue.cancel')"
                icon="pi pi-times"
                text
                @click="onCancel"
            />
            <PButton
                :label="t('primeVue.save')"
                icon="pi pi-check"
                @click="onSave"
            />
        </template>
    </PDialog>
</template>

<script setup>
import { watch, ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import InputText from 'primevue/inputtext';
import Formatter from '@/utils/Formatter';
import { useGradesStore } from '@/store/grades';

const props = defineProps({
    modelValue: Boolean,
    student: Object,
});

const { t } = useI18n();
const gradesStore = useGradesStore();
const emit = defineEmits(['update:modelValue', 'save']);

const visible = ref(props.modelValue);
const formData = ref({ ...props.student });
const codeError = ref({
    code: '',
    fullName: '',
    datetime: '',
});

watch(
    () => props.modelValue,
    (val) => {
        visible.value = val;
        if (val) {
            codeError.value = { code: '', fullName: '', datetime: '' };
        }
    }
);
watch(
    () => props.student,
    (newStudent) => {
        if (newStudent) formData.value = { ...newStudent };
    }
);

watch(visible, (val) => emit('update:modelValue', val));

const datetimeAsDate = computed({
    get() {
        return formData.value.datetime
            ? new Date(formData.value.datetime)
            : null;
    },
    set(date) {
        formData.value.datetime = date ? date.getTime() : null;
    },
});

function onCancel() {
    visible.value = false;
    formData.value = {};
}

function onSave() {
    const data = formData.value;
    codeError.value.code = Formatter.studentValidCode(data.code);
    codeError.value.fullName = Formatter.studentValidFullName(data.fullName);
    codeError.value.datetime = Formatter.studentValidDatetime(data.datetime);

    if (props.student === null && !codeError.value.code) {
        data.code = parseInt(data.code);
        const duplicate = gradesStore.students.find(
            (s) => s.code === data.code
        );
        if (duplicate) {
            codeError.value.code = 'Студент с таким кодом уже существует';
        }
    }
    if (
        codeError.value.code ||
        codeError.value.fullName ||
        codeError.value.datetime
    )
        return;

    emit('save', {
        code: props.student?.code,
        data: formData.value,
    });
    visible.value = false;
    formData.value = {};
}
</script>

<style scoped>
.dialogEditBlock {
    display: grid;
    gap: 1rem;
}

.dialogEditBlock > div {
    display: grid;
}

.dialogEditBlock label {
    margin-bottom: 0.3rem;
    color: #555;
}
.p-error {
    color: red;
    margin-top: 0.3rem;
    margin-left: 0.2rem;
}
</style>
