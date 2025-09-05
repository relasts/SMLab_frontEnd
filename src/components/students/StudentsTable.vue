<template>
    <div class="add-button-up-table">
        <PButton
            :label="t('primeVue.app.addStudent')"
            icon="pi pi-user-plus"
            @click="openDialog(null)"
        />
    </div>
    <div class="table-data">
        <PDataTable
            :value="students"
            paginator
            :rows="tableRows"
            :rows-per-page-options="[5, 10, 20, 50]"
            responsive-layout="scroll"
        >
            <PColumn
                field="code"
                :header="t('primeVue.app.code')"
                sortable
            ></PColumn>
            <PColumn
                field="fullName"
                :header="t('primeVue.app.fio')"
                sortable
            ></PColumn>
            <PColumn
                field="datetime"
                :header="t('primeVue.app.date')"
                sortable
            >
                <template #body="slotProps">
                    <AppFormatDate :value="slotProps.data.datetime" />
                </template>
            </PColumn>
            <PColumn
                :header="t('primeVue.edit')"
                style="width: 1%"
            >
                <template #body="slotProps">
                    <div style="text-align: center">
                        <PButton
                            icon="pi pi-pencil"
                            severity="info"
                            text
                            @click="openDialog(slotProps.data)"
                        />
                    </div>
                </template>
            </PColumn>
            <PColumn
                :header="t('primeVue.delete')"
                style="width: 1%"
            >
                <template #body="slotProps">
                    <div style="text-align: center">
                        <PButton
                            icon="pi pi-trash"
                            severity="danger"
                            text
                            @click="deleteStudent(slotProps.data.code)"
                        />
                    </div>
                </template>
            </PColumn>
        </PDataTable>

        <StudentDialog
            v-model="editDialogVisible"
            :student="selectedStudent"
            @save="onSaveStudent"
        />

        <PConfirmDialog />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useGradesStore } from '@/store/grades.js';
import AppFormatDate from '@/components/formats/AppFormatDate.vue';
import { useConfirm } from 'primevue/useconfirm';
import StudentDialog from '@/components/students/StudentDialog.vue';

const props = defineProps({
    students: {
        type: Array,
        required: true,
    },
});

const { t } = useI18n();
const gradesStore = useGradesStore();
const confirm = useConfirm();

const editDialogVisible = ref(false);
const selectedStudent = ref(null);
const tableRows = ref(10);

function openDialog(student) {
    selectedStudent.value = student ? { ...student } : null;
    editDialogVisible.value = true;
    console.log(gradesStore.students);
}

function onSaveStudent(student) {
    if (student.code) {
        gradesStore.saveStudent(student.code, student.data);
    } else {
        gradesStore.addStudent(student.data);
    }
}
const deleteStudent = (code) => {
    confirm.require({
        message: 'Удалить этого студента?',
        header: 'Подтверждение удаления',
        icon: 'pi pi-exclamation-triangle',
        acceptLabel: 'Да',
        rejectLabel: 'Нет',
        accept: () => {
            gradesStore.deleteStudent(code);
            gradesStore.deleteJournalWithCode(code);
        },
    });
};
</script>
