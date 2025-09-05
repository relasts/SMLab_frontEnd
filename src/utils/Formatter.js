/**
 * Пример класса для утилитарных методов.
 */
const dtFormatter = new Intl.DateTimeFormat('ru');

export default class Formatter {
    /**
     * Форматирует дату
     * @static
     * @param {string | number | Date} value дата для форматирования (Date или значение для конструктора Date)
     * @return {string} отформатированная дата
     */
    static formatDate(value, type = '') {
        if (!value) return '';
        if (!(value instanceof Date)) value = new Date(value);

        const day = String(value.getDate()).padStart(2, '0');
        const month = String(value.getMonth() + 1).padStart(2, '0');
        const year = value.getFullYear();

        switch (type) {
            case 'dmy':
                return `${day}.${month}.${year}`;
            case 'ymd':
                return `${year}-${month}-${day}`;
            default:
                return dtFormatter.format(value);
        }
    }

    /**
     * Болванка
     * @param {*} value что-нибудь.
     * @return {*}
     */
    static formatSomethingElse(value) {
        return value;
    }

    static studentValidCode(val) {
        if (!val || val === 0 || !parseInt(val)) {
            return 'Введите корректный код';
        } else {
            return '';
        }
    }

    static studentValidFullName(val) {
        if (!val || val.trim().length < 4) {
            return 'Введите корректное ФИО';
        } else {
            return '';
        }
    }

    static studentValidDatetime(val) {
        const date = new Date(val);
        if (!val || isNaN(date.getTime())) {
            return 'Введите корректная дата';
        } else {
            return '';
        }
    }
}
