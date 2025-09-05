<template>
    <div>
        <div v-if="loadError">
            <p class="text-red-500">Не удалось загрузить студентов</p>
            <PButton
                label="Попробовать снова"
                icon="pi pi-refresh"
                @click="loadGetTableData"
            />
        </div>

        <div v-else>
            <StudentsTable :students="gradesStore.students" />
        </div>
    </div>
</template>

<script setup>
import { useGradesStore } from '@/store/grades.js';
import StudentsTable from '@/components/students/StudentsTable.vue';
import LoadTableData from '@/components/base/LoadTableData.vue';

const gradesStore = useGradesStore();
const { load, loadError } = LoadTableData(() => gradesStore.getStudents());

load();

const loadGetTableData = load;
</script>
