import { createRouter, createWebHashHistory } from 'vue-router';
import { useLayoutStore } from '@/store/layout';
import AppLayout from '@/layout/AppLayout.vue';
import HomeView from '@/views/HomeView.vue';
import JournalsView from '@/views/JournalsView.vue';

const HomeRouteItem = {
    path: '/',
    name: 'HomeView',
    component: HomeView,
};

const JournalsRouteItem = {
    path: '/journals',
    name: 'JournalsView',
    component: JournalsView,
};

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: '/:catchAll(.*)',
            redirect: '/',
        },
        {
            path: '/',
            component: AppLayout,
            children: [
                HomeRouteItem,
                JournalsRouteItem,
                //add views
            ],
        },
        // {
        //     path: '/journals',
        //     component: AppLayout,
        //     children: [
        //         //add views
        //     ],
        // },
    ],
});

router.afterEach((to) => {
    const layoutStore = useLayoutStore();
    // Скрыть меню, если не домашняя страница
    // layoutStore.visibleMenu = to.name === HomeRouteItem.name;
});

export default router;
