<template>
    <div>
        <div v-if="loadError">
            <p class="text-red-500">Не удалось загрузить журналы</p>
            <PButton
                label="Попробовать снова"
                icon="pi pi-refresh"
                @click="loadGetTableData"
            />
        </div>

        <div v-else>
            <JournalsTable
                :students="gradesStore.students"
                :journals="gradesStore.journals"
                @save="handleSave"
            />
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';
import { useGradesStore } from '@/store/grades.js';
import JournalsTable from '@/components/journal/JournalTable.vue';

export default {
    name: 'JournalsView',
    components: {
        JournalsTable,
    },
    setup() {
        const gradesStore = useGradesStore();
        const loadError = ref(false);

        async function loadGetTableData() {
            loadError.value = false;
            try {
                await gradesStore.getStudents();
                await gradesStore.getJournals();
            } catch (e) {
                console.error('Ошибка загрузки студентов ', e);
                loadError.value = true;
            }
        }
        function handleSave(newList) {
            gradesStore.journals = newList;
        }

        loadGetTableData();

        return {
            gradesStore,
            loadError,
            loadGetTableData,
            handleSave,
        };
    },
};
</script>
