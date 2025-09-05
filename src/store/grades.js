import { defineStore } from 'pinia';
import api from '@/api/api';

export const useGradesStore = defineStore('grades', {
    state: () => ({
        students: [],
        journals: [],
    }),

    actions: {
        async getStudents() {
            if (!this.students.length) {
                this.students = await api.student.getStudents();
            }
        },
        addStudent(data) {
            this.students.push(data);
        },
        saveStudent(code, data) {
            const index = this.students.findIndex((s) => s.code === code);
            if (index !== -1) {
                this.students[index] = { ...data };
            }
            console.log(this.students);
        },
        deleteStudent(code) {
            this.students = this.students.filter(
                (student) => student.code !== code
            );
        },

        async getJournals() {
            // this.journals = await api.journal.getJournals();
        },
        setJournals(list) {
            this.journals = list;
        },
        deleteJournalWithCode(code) {
            this.journals = this.journals.filter(
                (journal) => journal.studentCode !== code
            );
        },
    },
});
