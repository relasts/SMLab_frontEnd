import router from '@/router';

/** @type {import('primevue/menuitem').MenuItem[]} */
export default [
    {
        label: 'Главная страница',
        key: 'home',
        icon: 'pi shield',
        command: () => router.push('/'),
    },
    {
        label: 'Журнал',
        key: 'journals',
        icon: 'pi shield',
        command: () => router.push('/journals'),
    },
];
