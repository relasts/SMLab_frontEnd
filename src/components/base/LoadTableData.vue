<script>
import { ref } from 'vue';

export default function LoadTableData(asyncFn) {
    const loadError = ref(false);

    async function load() {
        loadError.value = false;
        try {
            await asyncFn();
        } catch (e) {
            console.error('Ошибка загрузки:', e);
            loadError.value = true;
        }
    }

    return { load, loadError };
}
</script>
