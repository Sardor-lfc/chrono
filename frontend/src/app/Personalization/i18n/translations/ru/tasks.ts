export const tasks = {
  header: {
    title: 'Управление задачами',
    subtitle: 'Управляйте и отслеживайте задачи проекта',
  },

  buttons: {
    addNewTask: 'Добавить задачу',
    addFirstTask: 'Добавить первую задачу',
    refresh: 'Обновить',
    createTask: 'Создать задачу',
    updateTask: 'Сохранить',
    cancel: 'Отмена',
    deleteTask: 'Удалить задачу',
    creating: 'Создание...',
    updating: 'Сохранение...',
  },

  labels: {
    taskName: 'Название задачи',
    hoursToSpend: 'Часов на выполнение',
    budgetHours: 'Бюджет часов',
    project: 'Проект',
    team: 'Команда',
    description: 'Описание',
    status: 'Статус',
    source: 'Источник',
    filters: 'Фильтры:',
    actions: 'Действия',
  },

  tableHeaders: {
    taskName: 'Название задачи',
    project: 'Проект',
    team: 'Команда',
    hours: 'Часы (План/Бюджет)',
    status: 'Статус',
    actions: 'Действия',
  },

  status: {
    all: 'Все статусы',
    inProgress: 'В процессе',
    completed: 'Завершено',
  },

  source: {
    all: 'Все источники',
    manual: 'Ручной ввод',
    voice: 'Голосовой ввод',
  },

  project: {
    all: 'Все проекты',
  },

  placeholders: {
    taskName: 'Введите название задачи',
    selectProject: 'Выберите проект',
    selectTeam: 'Выберите команду',
    hours: '0.0',
    description: 'Введите описание задачи...',
  },

  messages: {
    noTasks: 'Задачи не найдены',
    noTasksFiltered: 'Попробуйте изменить фильтры или создайте новую задачу',
    noTasksEmpty: 'Начните с создания первой задачи',
    tasksCount: '{filtered} из {total} задач',
  },

  dialogs: {
    createTitle: 'Создать задачу',
    createDescription: 'Добавьте новую задачу в проект. Заполните все необходимые данные.',
    editTitle: 'Редактировать задачу',
    editDescription: 'Обновите данные задачи. Все изменения будут сохранены автоматически.',
    deleteTitle: 'Удалить задачу',
    deleteConfirm: 'Вы уверены, что хотите удалить "{taskName}"? Это действие нельзя отменить.',
  },

  validation: {
    taskNameRequired: 'Название задачи обязательно',
    hoursRequired: 'Поле {field} обязательно',
    minimumHours: 'Минимум {min} часов',
  },

  actions: {
    markComplete: 'Отметить выполненной',
    markInProgress: 'Вернуть в работу',
    complete: 'Завершить',
    inProgress: 'В работу',
    editTask: 'Редактировать',
    cannotEditVoice: 'Нельзя редактировать голосовую запись',
    deleteTask: 'Удалить',
  },

  sourceTooltips: {
    voice: 'Голосовой ввод',
    manual: 'Ручной ввод',
  },
}
