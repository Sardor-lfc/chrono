export const projects = {
  header: {
    title: 'Проекты',
    subtitle: 'Управляйте проектами, отслеживайте прогресс и контролируйте бюджеты',
  },

  loading: 'Загрузка проектов...',
  invalidProjectId: 'Неверный ID проекта',

  buttons: {
    addNewProject: 'Новый проект',
    tryAgain: 'Повторить',
    retry: 'Повторить',
    add: 'Добавить',
    cancel: 'Отмена',
    createProject: 'Создать проект',
    updateProject: 'Сохранить проект',
    refresh: 'Обновить',
    addTask: 'Добавить задачу',
    backToProjects: 'К проектам',
  },

  dialogs: {
    createTitle: 'Создать проект',
    createDescription: 'Заполните данные проекта. Все поля обязательны.',
    editTitle: 'Редактировать проект',
    editDescription: 'Обновите данные проекта.',
    deleteTitle: 'Удалить проект',
    deleteDescription: 'Вы уверены, что хотите удалить этот проект? Это действие нельзя отменить.',
    deleteConfirm: 'Удалить',
  },

  errors: {
    loadingTitle: 'Ошибка загрузки проектов',
    loadFailed: 'Не удалось загрузить задачи. Попробуйте снова.',
  },

  filters: {
    status: 'Статус:',
    client: 'Клиент:',
    allProjects: 'Все проекты',
    inProgress: 'В работе',
    completed: 'Завершено',
    allClients: 'Все клиенты',
    projectCount: '{filtered} из {total} проектов',
  },

  form: {
    projectName: 'Название проекта',
    projectNamePlaceholder: 'Введите название проекта',
    budgetHours: 'Бюджет часов',
    budgetHoursPlaceholder: 'Всего часов в бюджете',
    client: 'Клиент',
    clientPlaceholder: 'Имя клиента',
    hourlyRate: 'Ставка ($/час)',
    hourlyRatePlaceholder: 'Ставка в час',
    team: 'Команда',
    teamPlaceholder: 'Выберите команду',
    status: 'Статус',
    statusPlaceholder: 'Выберите статус',
    tasks: 'Задачи',
    taskPlaceholder: 'Выберите задачу',
    noTasksAdded: 'Задачи ещё не добавлены',
    clickToRemove: 'Нажмите, чтобы удалить задачу',
  },

  table: {
    project: 'Проект',
    status: 'Статус',
    team: 'Команда',
    client: 'Клиент',
    time: 'Время',
    budget: 'Бюджет',
    rate: 'Ставка',
    tasks: 'Задачи',
    lastActivity: 'Активность',
    actions: 'Действия',
    used: 'использовано',
    of: 'из',
    noProjects: 'Проекты не найдены',
    noTasks: 'Нет задач',
    markAsCompleted: 'Нажмите, чтобы отметить завершённым',
    markAsInProgress: 'Нажмите, чтобы вернуть в работу',
    taskPlanning: 'Планирование задач',
  },

  planning: {
    title: '{projectName} - Планирование задач',
    subtitle: 'Разбейте работу на задачи и подзадачи, установите оценки и управляйте зависимостями',
    projectAttachments: 'Вложения проекта',

    stats: {
      totalTasks: 'Всего задач',
      completed: 'Завершено',
      estimatedHours: 'Оценка часов',
      loggedHours: 'Учтено часов',
    },

    taskList: {
      task: 'Задача',
      status: 'Статус',
      estimated: 'Оценка',
      logged: 'Учтено',
      assignee: 'Исполнитель',
      actions: 'Действия',
    },

    empty: 'Задач пока нет. Нажмите "Добавить задачу", чтобы создать первую задачу.',
    loadingTasks: 'Загрузка задач...',
  },

  taskEditor: {
    createTitle: 'Создать задачу',
    editTitle: 'Редактировать задачу',
    createDescription: 'Добавьте новую задачу с оценками и зависимостями',
    editDescription: 'Обновите данные задачи, статус и зависимости',
    saving: 'Сохранение...',
    saveChanges: 'Сохранить',
    createTask: 'Создать задачу',
    cancel: 'Отмена',
    attachments: 'Вложения',
    taskFiles: 'Файлы задачи',
  },

  taskFields: {
    titleLabel: 'Название задачи *',
    titlePlaceholder: 'Введите название задачи',
    descriptionLabel: 'Описание',
    descriptionPlaceholder: 'Введите описание задачи (необязательно)',
    statusLabel: 'Статус',
    startDateLabel: 'Дата начала',
    endDateLabel: 'Дата окончания',
    estimatedHoursLabel: 'Оценка часов',
    assigneeLabel: 'Исполнитель',
    assigneePlaceholder: 'Введите имя исполнителя',
  },

  taskStatus: {
    todo: 'К выполнению',
    inProgress: 'В работе',
    done: 'Готово',
    blocked: 'Заблокировано',
  },

  taskRow: {
    addSubtask: 'Добавить подзадачу',
    editTask: 'Редактировать',
    deleteTask: 'Удалить',
    atRisk: 'Под угрозой',
    scheduleAtRisk: 'Сроки под угрозой',
    dependsOn: 'Зависит от: {tasks}',
    deleteTitle: 'Удалить задачу',
    deleteHasChildren: 'У этой задачи есть подзадачи. Сначала удалите подзадачи.',
    deleteConfirm: 'Вы уверены, что хотите удалить "{taskName}"? Это действие нельзя отменить.',
  },

  dependencies: {
    label: 'Зависимости (эта задача зависит от:)',
    description: 'Выберите задачи, которые должны быть завершены перед началом этой задачи',
    noTasksAvailable: 'Нет других задач для зависимостей',
    ends: 'заканчивается {date}',
    dependentTasks: 'Задачи, зависящие от этой:',
  },

  messages: {
    taskUpdated: 'Задача обновлена',
    taskCreated: 'Задача создана',
    taskDeleted: 'Задача удалена',
    saveFailed: 'Не удалось сохранить задачу',
    deleteFailed: 'Не удалось удалить задачу',
  },
}
