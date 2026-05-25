export const teamDashboard = {
  header: {
    title: 'Панель команды',
    subtitle: 'Отслеживание работы и загрузки в реальном времени',
    overview: 'Обзор',
  },

  stats: {
    totalHoursToday: 'Часов сегодня',
    activeProjects: 'Активные проекты',
    teamEfficiency: 'Эффективность',
  },

  activeProjects: {
    title: 'Активные проекты',
    progress: 'Прогресс',
  },

  teamStatus: {
    title: 'Статус команды',
    subtitle: 'Текущая работа каждого участника',
    loading: 'Загрузка участников...',
    noMembers: 'Участников пока нет',
    addFirstMember: 'Добавьте первого участника команды',
  },

  memberCard: {
    noEmail: 'Email не указан',
    noTask: 'Нет текущей задачи',
    unknown: 'Неизвестно',
    lastSeen: 'Был(а)',
    capacity: 'загрузка',
    added: 'Добавлен',
  },

  addMember: {
    button: 'Добавить участника',
    title: 'Новый участник',
    firstName: 'Имя',
    email: 'Email',
    teamOfWork: 'Команда',
    customTeamOfWork: 'Своя команда',
    selectTeamOfWork: 'Выберите команду',
    enterFirstName: 'Введите имя',
    enterEmail: 'Введите email',
    enterCustomTeam: 'Введите название команды',
    cancel: 'Отмена',
    adding: 'Добавление...',
    addMember: 'Добавить',
  },

  editMember: {
    title: 'Редактировать участника',
    currentTask: 'Текущая задача',
    hoursToday: 'Часов сегодня',
    workload: 'Загрузка (%)',
    status: 'Статус',
    selectStatus: 'Выберите статус',
    enterCurrentTask: 'Введите текущую задачу',
    cancel: 'Отмена',
    updating: 'Сохранение...',
    updateMember: 'Сохранить',
  },

  deleteMember: {
    title: 'Удалить участника',
    description: 'Вы уверены, что хотите удалить',
    descriptionSuffix: '? Это действие нельзя отменить.',
    warningTitle: 'Будет удалено навсегда:',
    warningData: 'Все связанные данные и история',
    warningUndo: 'Это действие нельзя отменить',
    cancel: 'Отмена',
    deleting: 'Удаление...',
    delete: 'Удалить',
  },

  teams: {
    backend: 'Backend-разработчик',
    frontend: 'Frontend-разработчик',
    productManager: 'Продакт-менеджер',
    design: 'UI/UX дизайнер',
    devops: 'DevOps-инженер',
    qa: 'Тестировщик',
    other: 'Другое',
  },

  statuses: {
    active: 'Активен',
    break: 'Перерыв',
    offline: 'Офлайн',
  },

  messages: {
    memberAdded: 'Участник успешно добавлен!',
    memberUpdated: 'Участник успешно обновлён!',
    memberDeleted: 'Участник успешно удалён!',
    requiredFields: 'Заполните все обязательные поля',
    invalidEmail: 'Введите корректный email',
    addFailed: 'Не удалось добавить участника. Попробуйте ещё раз.',
    updateFailed: 'Не удалось обновить участника. Попробуйте ещё раз.',
    deleteFailed: 'Не удалось удалить участника. Попробуйте ещё раз.',
  },
}
