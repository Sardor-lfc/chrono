export const kanban = {
  header: {
    title: 'Канбан-доска',
    subtitle: 'Перетаскивайте задачи между колонками для изменения статуса.',
  },

  loading: {
    general: 'Загрузка...',
    projects: 'Загрузка проектов...',
  },

  auth: {
    loginRequired: 'Войдите, чтобы получить доступ к канбан-доске.',
    goToLogin: 'Войти',
  },

  project: {
    select: 'Выберите проект',
    noProjects: 'Проекты не найдены',
    noProjectsHint: 'Проекты не найдены. Сначала создайте проект.',
    selectToView: 'Выберите проект для просмотра канбан-доски.',
  },

  board: {
    taskCount: '{count} задача',
    taskCountPlural: '{count} задач',
    addTask: 'Добавить задачу',
  },

  columns: {
    todo: 'К выполнению',
    inProgress: 'В работе',
    blocked: 'Заблокировано',
    done: 'Готово',
  },

  card: {
    edit: 'Редактировать',
    delete: 'Удалить',
    atRisk: 'Под угрозой',
    subtask: '{count} подзадача',
    subtaskPlural: '{count} подзадач',
    dependsOn: 'Зависит от {count} задач(и)',
    dep: 'зав',
  },

  column: {
    noTasks: 'Нет задач',
    dropHere: 'Перетащите сюда',
  },

  modal: {
    newTask: 'Новая задача',
    editTask: 'Редактировать задачу',
    titleLabel: 'Название *',
    titlePlaceholder: 'Название задачи',
    descriptionLabel: 'Описание',
    descriptionPlaceholder: 'Необязательное описание',
    statusLabel: 'Статус',
    estimatedHoursLabel: 'Оценка часов',
    assigneeLabel: 'Исполнитель',
    assigneePlaceholder: 'Кто работает над этим?',
    startDateLabel: 'Дата начала',
    dueDateLabel: 'Срок',
    cancel: 'Отмена',
    create: 'Создать',
    update: 'Сохранить',
    saving: 'Сохранение...',
  },

  messages: {
    taskMoved: 'Задача перемещена в {column}',
    statusUpdated: 'Статус обновлён',
    taskCreated: 'Задача создана',
    taskUpdated: 'Задача обновлена',
    taskDeleted: 'Задача удалена',
    updateFailed: 'Не удалось обновить статус задачи',
    statusUpdateFailed: 'Не удалось обновить статус',
    createFailed: 'Не удалось создать задачу',
    updateTaskFailed: 'Не удалось обновить задачу',
    deleteFailed: 'Не удалось удалить задачу. Возможно, у неё есть подзадачи или зависимости.',
    deleteConfirm: 'Вы уверены, что хотите удалить эту задачу?',
  },
}
