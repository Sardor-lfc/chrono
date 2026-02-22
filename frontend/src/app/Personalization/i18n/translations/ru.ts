export const ru = {
  // Home page / Calendar
  home: {
    calendar: {
      views: {
        day: 'День',
        week: 'Неделя',
        month: 'Месяц',
        gantt: 'Гант',
      },
      today: 'Сегодня',
      exportPdf: 'Экспорт PDF',
      prevPeriod: 'Предыдущий период',
      nextPeriod: 'Следующий период',
      jumpToToday: 'Перейти к сегодня',
      switchToView: 'Переключить на {view}',
      exportCalendar: 'Экспорт календаря в PDF',
    },

    tabs: {
      activity: 'Активность',
      clients: 'Клиенты',
      projects: 'Проекты',
      tasks: 'Задачи',
      sessions: 'Сессии',
    },

    menu: {
      addActivity: 'Добавить активность',
      addClientMeeting: 'Добавить встречу с клиентом',
      newClientCall: 'Новый звонок клиенту',
      addProjectTask: 'Добавить задачу проекта',
      projectReview: 'Обзор проекта',
      addTask: 'Добавить задачу',
      quickTask: 'Быстрая задача',
      addSession: 'Добавить сессию',
      addPlannedSession: 'Добавить запланированную сессию',
      addPlanSchedule: 'Добавить план расписания',
      refreshSchedule: 'Обновить расписание',
      clearSchedule: 'Очистить расписание',
    },

    forms: {
      common: {
        date: 'Дата',
        startTime: 'Время начала',
        endTime: 'Время окончания',
        description: 'Описание',
        cancel: 'Отмена',
        loading: 'Загрузка...',
        selectOption: 'Выберите опцию',
      },

      activity: {
        addTitle: 'Добавить активность',
        editTitle: 'Редактировать активность',
        addButton: 'Добавить активность',
        updateButton: 'Обновить активность',
        whatToDo: 'Чем вы планируете заняться?',
        selectCategory: 'Выберите категорию',
        customActivity: 'Своя активность (необязательно)',
      },

      session: {
        addTitle: 'Добавить сессию',
        editTitle: 'Редактировать сессию',
        addButton: 'Добавить сессию',
        updateButton: 'Обновить сессию',
        sessionType: 'Тип сессии',
        selectSessionType: 'Выберите тип сессии',
        customSessionType: 'Свой тип сессии (необязательно)',
      },

      client: {
        addTitle: 'Добавить запись клиента',
        editTitle: 'Редактировать запись клиента',
        addButton: 'Добавить запись',
        updateButton: 'Обновить запись',
        client: 'Клиент',
        selectClient: 'Выберите клиента',
        customClient: 'Имя клиента (необязательно)',
        descriptionPlaceholder: 'Опишите встречу или звонок с клиентом...',
      },

      project: {
        addTitle: 'Добавить запись проекта',
        editTitle: 'Редактировать запись проекта',
        addButton: 'Добавить запись',
        updateButton: 'Обновить запись',
        project: 'Проект',
        selectProject: 'Выберите проект',
        customProject: 'Название проекта (необязательно)',
        descriptionPlaceholder: 'Опишите задачу или активность проекта...',
      },

      task: {
        addTitle: 'Добавить задачу',
        editTitle: 'Редактировать задачу',
        addButton: 'Добавить задачу',
        updateButton: 'Обновить задачу',
        task: 'Задача',
        selectTask: 'Выберите задачу',
        customTask: 'Название задачи (необязательно)',
        hoursToSpend: 'Часов на выполнение',
        budgetHours: 'Бюджет часов',
        team: 'Команда',
        teamPlaceholder: 'Название команды...',
        status: 'Статус',
        selectStatus: 'Выберите статус',
        descriptionPlaceholder: 'Опишите детали задачи...',
      },

      plannedSession: {
        title: 'Добавить запланированную сессию',
        sessionTitle: 'Название',
        titlePlaceholder: 'Введите название сессии...',
        addButton: 'Добавить сессию',
      },

      planSchedule: {
        title: 'Добавить план расписания',
        scheduleDescription: 'Описание расписания',
        descriptionPlaceholder: 'Опишите ваш план расписания...',
        addButton: 'Добавить план',
      },

      status: {
        pending: 'Ожидает',
        inProgress: 'В процессе',
        completed: 'Завершено',
        onHold: 'Приостановлено',
        cancelled: 'Отменено',
        notStarted: 'Не начато',
      },
    },

    modals: {
      confirm: 'Подтвердить',
      cancel: 'Отмена',
      delete: 'Удалить',
      deleteEvent: 'Удалить событие',
      deleteConfirmMessage: 'Вы уверены, что хотите удалить {eventType}? Это действие нельзя отменить.',
      deleted: 'Удалено',
      deleteSuccess: '{eventType} успешно удалён',
      error: 'Ошибка',
      deleteFailed: 'Не удалось удалить {eventType}',
      ok: 'ОК',
      operationSuccess: 'Операция выполнена успешно!',
      savedAt: 'Сохранено:',
      id: 'ID:',
    },

    pdf: {
      generateReport: 'Создать PDF отчёт',
      generateDescription: 'Создайте подробный PDF отчёт о вашей активности.',
      activitiesCount: 'Активностей: {count}',
      clientsCount: 'Записей клиентов: {count}',
      projectsCount: 'Записей проектов: {count}',
      tasksCount: 'Задач: {count}',
      sessionsCount: 'Сессий: {count}',
      generating: 'Создание...',
      generate: 'Создать отчёт',
      reportTitle: 'Отчёт об активности',
      generatedOn: 'Создан: {date}',
      summary: 'Сводка',
      totalActivities: 'Всего активностей: {count}',
      totalClients: 'Всего клиентов: {count}',
      totalProjects: 'Всего проектов: {count}',
      totalTasks: 'Всего задач: {count}',
      totalSessions: 'Всего сессий: {count}',
      sections: {
        activities: 'Активности',
        clientEntries: 'Записи клиентов',
        projectEntries: 'Записи проектов',
        taskEntries: 'Задачи',
        sessions: 'Сессии',
      },
      columns: {
        activity: 'Активность',
        project: 'Проект',
        startTime: 'Начало',
        endTime: 'Конец',
        duration: 'Длительность',
        clientName: 'Имя клиента',
        maxHours: 'Макс. часов',
        hourlyRate: 'Ставка в час',
        team: 'Команда',
        status: 'Статус',
        projectName: 'Название проекта',
        client: 'Клиент',
        budget: 'Бюджет',
        timeSpent: 'Потрачено времени',
        taskName: 'Название задачи',
        budgetHours: 'Бюджет часов',
      },
      success: 'PDF отчёт успешно создан.',
      failed: 'Не удалось создать PDF отчёт. Попробуйте ещё раз.',
    },

    calendarView: {
      eventsCount: '{count} событие',
      eventsCountPlural: '{count} событий',
      noEvents: 'Нет событий на этот день',
      untitled: 'Без названия',
      event: 'событие',
    },

    gantt: {
      timeline: 'Временная шкала',
      itemsCount: '{count} элементов',
      today: 'Сегодня',
      filters: 'Фильтры',
      searchPlaceholder: 'Поиск...',
      groupByType: 'По типу',
      groupByProject: 'По проекту',
      groupByDate: 'По дате',
      show: 'Показать:',
      details: 'Детали',
      date: 'Дата',
      time: 'Время',
      duration: 'Длительность',
      project: 'Проект',
      status: 'Статус',
      description: 'Описание',
      timeRange: {
        oneDay: '1 День',
        oneWeek: '1 Неделя',
        oneMonth: '1 Месяц',
      },
      rowHeight: {
        compact: 'Компактный',
        normal: 'Обычный',
        wide: 'Широкий',
        extraWide: 'Очень широкий',
      },
    },
  },

  // Sidebar navigation
  sidebar: {
    home: 'Главная',
    dashboard: 'Панель',
    projects: 'Проекты',
    kanban: 'Канбан',
    tasks: 'Задачи',
    team: 'Команда',
    analytics: 'Аналитика',
    voiceEntry: 'Голосовой ввод',
    aiCopilot: 'AI Cortex',
    wellness: 'Здоровье',
    clientPortal: 'Клиентский портал',
    gamification: 'Геймификация',
    personalization: 'Персонализация',
    settings: 'Настройки',
    timeIntelligence: 'Умное Время',
  },

  // Tab labels
  tabs: {
    themes: 'Темы',
    accessibility: 'Доступность',
    shortcuts: 'Сочетания',
    insights: 'Аналитика',
    language: 'Язык',
  },

  // Headers
  headers: {
    themeCustomization: 'Настройка темы',
    accessibilityFeatures: 'Функции доступности',
    keyboardShortcuts: 'Сочетания клавиш',
    productivityInsights: 'Аналитика продуктивности',
    languageLocalization: 'Язык и локализация',
    additionalThemeSettings: 'Дополнительные настройки темы',
    regionalSettings: 'Региональные настройки',
    translationStatus: 'Статус перевода',
    selectLanguage: 'Выберите язык',
    quickActions: 'Быстрые действия',
    performanceTrends: 'Показатели эффективности',
    weeklyGoals: 'Цели на неделю',
    keyboardNavigationTips: 'Советы по навигации',
    generalNavigation: 'Основная навигация',
    advancedTips: 'Продвинутые советы',
  },

  // Buttons
  buttons: {
    on: 'Вкл',
    off: 'Выкл',
    enabled: 'Включено',
    enable: 'Включить',
    customize: 'Настроить',
    apply: 'Применить',
    learnMore: 'Подробнее',
    dismiss: 'Скрыть',
    createTheme: 'Создать тему',
    resetDefault: 'Сбросить',
    advancedSettings: 'Расширенные настройки',
    exportShortcuts: 'Экспорт',
    resetAll: 'Сбросить все',
    insightSettings: 'Настройки аналитики',
    increaseTextSize: 'Увеличить текст',
    highContrast: 'Высокий контраст',
    reduceMotion: 'Уменьшить анимацию',
  },

  // Labels
  labels: {
    animations: 'Анимации',
    animationsDesc: 'Включить плавные переходы',
    soundEffects: 'Звуковые эффекты',
    soundDesc: 'Звуковая обратная связь',
    fontSize: 'Размер шрифта',
    dateFormat: 'Формат даты',
    timeFormat: 'Формат времени',
    currency: 'Валюта',
    current: 'Текущий',
    interfaceTranslation: 'Перевод интерфейса',
    helpDocumentation: 'Документация',
    emailTemplates: 'Шаблоны писем',
    primary: 'Основной',
    secondary: 'Вторичный',
    accent: 'Акцент',
    focusScore: 'Показатель фокуса',
    timeManagement: 'Управление временем',
    workLifeBalance: 'Баланс работы и жизни',
    done: 'Готово',
    inProgress: 'В процессе',
    pending: 'Ожидает',
  },

  // Messages
  messages: {
    translationNote: 'Некоторые функции могут отображаться на английском до завершения перевода.',
    chooseLanguage: 'Выберите предпочтительный язык интерфейса',
    commonAccessibilityAdjustments: 'Частые настройки доступности',
  },

  // Shortcut categories
  shortcutCategories: {
    navigation: 'Навигация',
    actions: 'Действия',
    editing: 'Редактирование',
    views: 'Представления',
  },

  // Weekly goals
  weeklyGoals: {
    completeFocusedWork: 'Выполнить 40 часов сфокусированной работы',
    takeBreaks: 'Делать перерывы каждые 90 минут',
    limitMeetings: 'Ограничить встречи до 4 часов в день',
  },

  // Navigation tips
  navigationTips: {
    useTab: 'Используйте Tab для перемещения между элементами',
    useShiftTab: 'Используйте Shift+Tab для перемещения назад',
    useEnterSpace: 'Используйте Enter или Space для активации кнопок',
    useEscape: 'Используйте Escape для закрытия диалогов',
    holdCtrl: 'Удерживайте Ctrl для множественного выбора',
    useArrowKeys: 'Используйте стрелки в списках и меню',
    typeToSearch: 'Введите текст для поиска в выпадающих меню',
    useF6: 'Используйте F6 для переключения между секциями',
  },

  // Impact levels
  impact: {
    low: 'Низкое влияние',
    medium: 'Среднее влияние',
    high: 'Высокое влияние',
  },

  // Toast messages
  toasts: {
    themeDeleted: 'Тема удалена',
    themeDeletedDesc: 'была удалена из ваших тем.',
    cannotDeleteLast: 'Невозможно удалить последнюю тему!',
    cannotDeleteLastDesc: 'Должна быть хотя бы одна доступная тема.',
    cannotDeleteActive: 'Невозможно удалить активную тему',
    cannotDeleteActiveDesc: 'Сначала выберите другую тему.',
    themeCreated: 'Тема создана',
    themeCreatedDesc: 'была добавлена в ваши темы.',
    themesReset: 'Темы сброшены',
    themesResetDesc: 'Все пользовательские темы удалены, настройки по умолчанию восстановлены.',
    preferenceSaved: 'Настройки темы сохранены',
    preferenceFailed: 'Не удалось сохранить настройки',
    loadFailed: 'Не удалось загрузить настройки темы',
    createFailed: 'Не удалось создать тему',
    deleteFailed: 'Не удалось удалить тему',
    loginRequired: 'Войдите для создания пользовательских тем',
    tryAgainLater: 'Попробуйте позже.',
  },

  // Client Portal
  clientPortal: {
    header: {
      title: 'Портал клиентов',
      subtitle: 'Комплексное управление клиентами и отслеживание проектов',
      messages: 'Сообщения',
    },

    tabs: {
      projects: 'Проекты',
      timesheets: 'Табели',
      milestones: 'Этапы',
      invoices: 'Счета',
      activeClients: 'Активные клиенты',
      archivedClients: 'Архивные клиенты',
    },

    loading: {
      projects: 'Загрузка проектов...',
      timesheets: 'Загрузка табелей...',
      milestones: 'Загрузка этапов...',
      general: 'Загрузка...',
    },

    errors: {
      loadingProjects: 'Ошибка загрузки проектов',
      loadingTimesheets: 'Ошибка загрузки табелей',
      loadingMilestones: 'Ошибка загрузки этапов',
    },

    projects: {
      progress: 'Прогресс',
      budget: 'Бюджет',
      spent: 'Потрачено',
      nextMilestone: 'Следующий этап',
      team: 'Команда',
      viewDetails: 'Подробнее',
      messageTeam: 'Написать команде',
      more: 'ещё',
    },

    timesheets: {
      title: 'Согласование табелей',
      pending: 'ожидает',
      addTimesheet: 'Добавить табель',
      noTimesheets: 'Табелей пока нет',
      noTimesheetsDesc: 'На данный момент нет табелей для отображения.',
      submittedBy: 'Отправил',
      timeBreakdown: 'Разбивка времени',
      approve: 'Одобрить',
      addComment: 'Комментарий',
      reject: 'Отклонить',
      teamDiscussion: 'Обсуждение команды',
      active: 'Активно',
      discussionHint: 'Нажмите "Комментарий" выше, чтобы открыть систему совместных комментариев',
      downloadPdf: 'Скачать PDF',
      generateInvoice: 'Создать счёт',
    },

    addTimesheetForm: {
      title: 'Новый табель',
      description: 'Создайте новый табель для учёта времени проекта',
      week: 'Неделя',
      weekPlaceholder: 'напр., 8-14 янв, 2024',
      project: 'Проект',
      selectProject: 'Выберите проект',
      hourlyRate: 'Ставка ($/час)',
      submittedBy: 'Отправитель',
      timeBreakdown: 'Разбивка времени',
      addEntry: 'Добавить запись',
      date: 'Дата',
      hours: 'Часы',
      task: 'Задача',
      taskPlaceholder: 'Описание задачи',
      totalHours: 'Всего часов:',
      totalAmount: 'Итого:',
      cancel: 'Отмена',
      createTimesheet: 'Создать табель',
    },

    milestones: {
      title: 'Этапы проектов',
      addMilestone: 'Добавить этап',
      editMilestone: 'Редактировать этап',
      deleteMilestone: 'Удалить этап',
      noMilestones: 'Этапов пока нет',
      noMilestonesHint: 'Добавьте первый этап для отслеживания прогресса',
      retry: 'Повторить',
      createMilestone: 'Создать этап',
      saveChanges: 'Сохранить',
      milestoneTitle: 'Название',
      titlePlaceholder: 'напр., Завершение дизайна',
      milestoneDescription: 'Описание',
      descriptionPlaceholder: 'Дополнительные детали',
      dueDate: 'Срок',
      cancel: 'Отмена',
      delete: 'Удалить',
      deleteConfirm: 'Вы уверены? Это нельзя отменить.',
      markComplete: 'Отметить выполненным',
      reopen: 'Открыть заново',
    },

    invoices: {
      title: 'Счета',
      pendingApproval: 'ожидает одобрения',
      total: 'всего',
      due: 'Срок',
      invoiceItems: 'Позиции счёта',
      hours: 'часов',
      viewDetails: 'Подробнее',
      downloadPdf: 'Скачать PDF',
      approve: 'Одобрить',
      discuss: 'Обсудить',
      payNow: 'Оплатить',
    },

    activeClients: {
      title: 'Управление активными клиентами',
      subtitle: 'Управляйте клиентами и отслеживайте проекты',
      listTitle: 'Активные клиенты',
      noClients: 'Активных клиентов нет. Добавьте первого клиента.',
    },

    archivedClients: {
      title: 'Управление архивными клиентами',
      subtitle: 'Просмотр и управление архивными клиентами',
      listTitle: 'Архивные клиенты',
      noClients: 'Архивных клиентов нет. Все клиенты активны.',
    },

    stats: {
      activeClients: 'Активные клиенты',
      totalRevenue: 'Общий доход',
      hoursTracked: 'Учтено часов',
      avgRate: 'Сред. ставка',
    },

    clientCard: {
      unnamedClient: 'Без имени',
      projects: 'Проекты:',
      rate: 'Ставка:',
      maxHours: 'Макс. часов:',
      editClient: 'Редактировать',
      archiveClient: 'В архив',
      restoreClient: 'Восстановить',
      deleteClient: 'Удалить',
    },

    addClientForm: {
      addNewClient: 'Новый клиент',
      clientName: 'Имя клиента',
      clientNamePlaceholder: 'Введите имя клиента',
      maxHours: 'Максимум часов',
      hourlyRate: 'Ставка ($/час)',
      projects: 'Проекты',
      selectProjects: 'Выберите проекты',
      available: 'доступно',
      noProjects: 'Нет доступных проектов',
      assignTeam: 'Назначить команду',
      selectTeam: 'Выберите команду',
      cancel: 'Отмена',
      createClient: 'Создать клиента',
    },

    editClientForm: {
      title: 'Редактировать клиента',
      clientName: 'Имя клиента',
      clientNamePlaceholder: 'Введите имя клиента',
      maxHours: 'Максимум часов',
      hourlyRate: 'Ставка ($/час)',
      projects: 'Проекты',
      selectProjects: 'Выберите проекты',
      available: 'доступно',
      noProjects: 'Нет доступных проектов',
      assignTeam: 'Назначить команду',
      selectTeam: 'Выберите команду',
      cancel: 'Отмена',
      updateClient: 'Сохранить',
    },

    confirmDialog: {
      deleteClient: 'Удалить клиента',
      client: 'Клиент:',
      cancel: 'Отмена',
    },

    commentModal: {
      timesheetDiscussion: 'Обсуждение табеля',
      invoiceDiscussion: 'Обсуждение счёта',
      projectTeamChat: 'Чат команды проекта',
    },
  },

  // Team Dashboard page
  teamDashboard: {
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
  },

  // Advanced Analytics page
  advancedAnalytics: {
    header: {
      title: 'Бизнес-аналитика',
      subtitle: 'Узнайте, насколько прибыльны ваши проекты и на что команда тратит время. Все данные поступают из системы управления проектами.',
      exportReport: 'Экспорт отчёта',
    },

    timeRange: {
      week: 'Эта неделя',
      month: 'Этот месяц',
      quarter: 'Этот квартал',
      year: 'Этот год',
    },

    metrics: {
      totalProjects: 'Всего проектов',
      currentlyActive: 'сейчас активно',
      totalHoursWorked: 'Всего часов',
      acrossAllProjects: 'По всем проектам',
      avgHourlyRate: 'Средняя ставка',
      perHour: 'В час',
      totalProfit: 'Общая прибыль',
      profitMargin: 'маржа прибыли',
    },

    projectOverview: {
      title: 'Статус проектов',
      subtitle: 'Краткий обзор всех статусов проектов',
      completedProjects: 'Завершённые проекты',
      activeProjects: 'Активные проекты',
      totalProjects: 'Всего проектов',
      completionRate: 'Процент завершения',
      projectsFinished: 'из {total} проектов завершено',
      quickInsight: 'Быстрый анализ',
      noProjects: 'Проектов пока нет. Начните с добавления первого проекта!',
      highCompletion: 'Отличная работа! Большинство проектов завершено. Команда справляется хорошо.',
      halfDone: 'Хороший прогресс. Около половины проектов завершено. Так держать!',
      manyActive: 'Много активных проектов. Возможно, стоит завершить текущие, прежде чем начинать новые.',
      gettingStarted: 'Начало работы с проектами. Сосредоточьтесь на стабильном завершении.',
    },

    projectCard: {
      client: 'Клиент:',
      finished: 'Завершён',
      active: 'Активен',
      profit: 'прибыль',
      plannedIncome: 'План. доход:',
      actualCost: 'Факт. затраты:',
      profitLoss: 'Прибыль/Убыток:',
      timeUsed: 'Время:',
      of: 'из',
      hourlyRate: 'Ставка:',
    },

    profitability: {
      title: 'Показатели по проектам',
      description: 'Каждый проект показывает, сколько денег мы планировали заработать и сколько фактически потратили. Зелёная маржа — хорошая прибыль, красная — требует внимания.',
      loading: 'Загрузка финансовых данных...',
      errorPrefix: 'Не удалось загрузить данные:',
      noData: 'Данных пока нет',
      noDataHint: 'Создайте проекты для просмотра финансовой аналитики',
    },

    timeCategories: {
      title: 'Распределение времени',
      loading: 'Загрузка данных о времени...',
      noData: 'Нет данных об учёте времени',
      noDataHint: 'Начните отслеживать время, чтобы увидеть распределение',
      analysis: 'Анализ времени',
      viewReport: 'Подробный отчёт',
      startTracking: 'Начать отслеживание',
    },

    budget: {
      noBudget: 'Бюджет не задан',
      overBudget: 'превышение бюджета',
      underBudget: 'в рамках бюджета',
    },

    insights: {
      highMeetingTime: 'Много времени на встречи ({percentage}%). Проверьте, все ли они необходимы.',
      focusedOnCategory: 'Больше всего времени на {category} ({percentage}%). Хороший фокус, если это соответствует приоритетам.',
      wellBalanced: 'Сбалансированное распределение времени между задачами.',
    },
  },

  // Tasks page
  tasks: {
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
  },

  // Projects page
  projects: {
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
  },

  // Kanban page
  kanban: {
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
  },

  // Dashboard page
  dashboard: {
    header: {
      title: 'Панель управления',
      subtitle: 'Отслеживайте продуктивность и распределение времени',
    },

    periods: {
      today: 'Сегодня',
      week: 'Неделя',
      month: 'Месяц',
    },

    metrics: {
      todayFocus: 'Фокус сегодня',
      totalWork: 'Всего работы',
      efficiency: 'Эффективность',
      weeklyFocus: 'Фокус за неделю',
    },

    charts: {
      timeDistribution: 'Распределение времени',
      weeklyProgress: 'Прогресс за неделю',
      clientDistribution: 'Распределение по клиентам',
      productivityTrends: 'Тренды продуктивности',
    },

    quickActions: {
      title: 'Быстрые действия',
      startTimer: 'Запустить таймер',
      startTimerDesc: 'Начать отслеживание времени',
      viewReports: 'Отчёты',
      viewReportsDesc: 'Детальная аналитика',
      settings: 'Настройки',
      settingsDesc: 'Настроить отслеживание',
    },

    messages: {
      loadingWeekly: 'Загрузка данных за неделю...',
      loadingProductivity: 'Загрузка данных о продуктивности...',
      loadingClient: 'Загрузка данных о клиентах...',
      noClientData: 'Нет данных о клиентах',
      errorPrefix: 'Ошибка: ',
      retry: 'Повторить',
      unableToLoad: 'Не удалось загрузить сводку за неделю',
    },

    chartLabels: {
      workTime: 'Рабочее время (час)',
      freeTime: 'Свободное время (час)',
      focusHours: 'Часы фокуса',
      unfocusedHours: 'Часы без фокуса',
      hoursByClient: 'Часы по клиентам',
      maxHoursByClient: 'Макс. часов по клиентам',
    },

    weeklySummary: {
      title: 'Сводка за неделю',
      aiPowered: 'ИИ-анализ',
      totalHours: 'Всего часов',
      focusTime: 'Время фокуса',
      meetings: 'Встречи',
      ofTotal: 'от общего',
      vsLastWeek: 'по сравнению с прошлой неделей',

      stats: {
        totalHours: 'Всего часов',
        focusTime: 'Время фокуса',
        efficiency: 'Эффективность',
        meetings: 'Встречи',
      },

      timeByProject: 'Время по проектам',
      dailyHours: 'Часы по дням',
      metTarget: 'Цель 8ч достигнута',
      belowTarget: 'Ниже цели',

      productivityPatterns: 'Ваши паттерны продуктивности',
      peak: 'Пик',
      good: 'Хорошо',
      low: 'Низкий',

      aiInsights: 'ИИ-инсайты',
      aiGenerated: 'Создано ИИ',

      achievements: 'Достижения за неделю',
      rarity: {
        common: 'обычное',
        rare: 'редкое',
        epic: 'эпическое',
        legendary: 'легендарное',
      },

      streak: {
        title: 'Ваша серия',
        streakType: 'серия',
        longest: 'Рекорд',
        days: 'дней',
        daysThisWeek: 'дней на этой неделе',
      },

      teamComparison: {
        title: 'Сравнение с командой',
        hours: 'Часы',
        efficiency: 'Эффективность',
        aboveAvg: 'выше среднего',
        belowAvg: 'ниже среднего',
      },
    },
  },

  // Settings page
  settings: {
    title: 'Настройки',
    subtitle: 'Управление настройками аккаунта и приложения',
    export: 'Экспорт',
    import: 'Импорт',

    tabs: {
      profile: 'Профиль',
      security: 'Безопасность',
      notifications: 'Уведомления',
      billing: 'Оплата',
      dataPrivacy: 'Данные и конфиденциальность',
    },

    profile: {
      loading: 'Загрузка профиля...',
      authRequired: 'Требуется авторизация',
      authRequiredDesc: 'Войдите в систему для просмотра и редактирования профиля.',
      signIn: 'Войти',
      errorLoading: 'Ошибка загрузки профиля',
      tryAgain: 'Повторить',
      profileInfo: 'Информация профиля',
      fullName: 'Полное имя',
      email: 'Электронная почта',
      jobTitle: 'Должность',
      jobTitlePlaceholder: 'напр. Инженер-программист',
      company: 'Компания',
      companyPlaceholder: 'напр. Tech Corp Inc.',
      phone: 'Номер телефона',
      phonePlaceholder: '+7 (999) 123-4567',
      joinedDate: 'Дата регистрации',
      timezone: 'Часовой пояс',
      bio: 'О себе',
      bioPlaceholder: 'Расскажите о себе...',
      saveChanges: 'Сохранить',
      saving: 'Сохранение...',
      joined: 'Присоединился',
      noJobTitle: 'Должность не указана',
    },

    security: {
      title: 'Настройки безопасности',
      twoFactor: 'Двухфакторная аутентификация',
      twoFactorDesc: 'Дополнительный уровень защиты',
      setupTwoFactor: 'Настройка двухфакторной аутентификации',
      scanQrCode: 'Отсканируйте QR-код:',
      enterSecretManually: 'Или введите секрет вручную:',
      enterCode: 'Введите 6-значный код',
      verify: 'Подтвердить',
      verifying: 'Проверка...',
      twoFactorDisabled: 'Двухфакторная аутентификация отключена.',
      scanToFinish: 'Отсканируйте QR-код и подтвердите для завершения.',
      twoFactorEnabled: 'Двухфакторная аутентификация включена.',
      enterCodeFromApp: 'Введите 6-значный код из приложения аутентификации.',
      invalidCode: 'Неверный код',
      passwordOptions: 'Пароль и параметры безопасности',
      loginAlerts: 'Оповещения о входе',
      loginAlertsDesc: 'Уведомления о новых входах',
      trustDevice: 'Доверять устройству',
      trustDeviceDesc: 'Пропускать 2FA на этом устройстве',
      password: 'Пароль',
      lastChanged: 'Последнее изменение:',
      changePassword: 'Изменить пароль',
      currentPassword: 'Текущий пароль',
      currentPasswordPlaceholder: 'Введите текущий пароль',
      newPassword: 'Новый пароль',
      newPasswordPlaceholder: 'Введите новый пароль',
      confirmPassword: 'Подтвердите пароль',
      confirmPasswordPlaceholder: 'Подтвердите новый пароль',
      allFieldsRequired: 'Все поля обязательны',
      passwordsNotMatch: 'Пароли не совпадают',
      passwordTooWeak: 'Пароль слишком слабый. Выполните минимум 3 требования.',
      changingPassword: 'Изменение пароля...',
      cancel: 'Отмена',
      activeSessions: 'Активные сессии',
      loadingSessions: 'Загрузка сессий...',
      noSessions: 'Активные сессии не найдены',
      currentSession: 'Текущая',
      ip: 'IP:',
      lastActive: 'Последняя активность:',
      revoke: 'Отозвать',
    },

    notifications: {
      preferences: 'Настройки уведомлений',
      frequency: 'Частота уведомлений',
      email: 'Email-уведомления',
      projectUpdates: 'Обновления проектов',
      projectUpdatesDesc: 'Уведомления об изменениях и этапах проектов',
      timeReminders: 'Напоминания о времени',
      timeRemindersDesc: 'Напоминания о начале/остановке учёта времени',
      teamInvitations: 'Приглашения в команду',
      teamInvitationsDesc: 'Уведомления о приглашениях и обновлениях команды',
      weeklyReports: 'Еженедельные отчёты',
      weeklyReportsDesc: 'Еженедельные сводки по учёту времени',
      securityAlerts: 'Оповещения безопасности',
      securityAlertsDesc: 'Важные уведомления о безопасности',
      push: 'Push-уведомления',
      timerAlerts: 'Оповещения таймера',
      timerAlertsDesc: 'Оповещения о старте, остановке и лимитах таймера',
      breakReminders: 'Напоминания о перерывах',
      breakRemindersDesc: 'Напоминания о перерывах во время работы',
      taskDeadlines: 'Сроки задач',
      taskDeadlinesDesc: 'Уведомления о приближающихся дедлайнах',
      teamMessages: 'Сообщения команды',
      teamMessagesDesc: 'Сообщения от участников команды',
      inApp: 'Уведомления в приложении',
      mentions: 'Упоминания',
      mentionsDesc: 'Когда вас упоминают в комментариях',
      comments: 'Комментарии',
      commentsDesc: 'Новые комментарии к проектам или задачам',
      approvals: 'Согласования',
      approvalsDesc: 'Одобрение и отклонение записей времени',
      milestones: 'Этапы',
      milestonesDesc: 'Завершение этапов проекта',
    },

    billing: {
      currentPlan: 'Текущий план',
      renewsOn: 'Продлевается',
      currentPlanBadge: 'Текущий план',
      projects: 'Проекты',
      unlimited: 'Без ограничений',
      teamMembers: 'Участники команды',
      storage: 'Хранилище',
      availablePlans: 'Доступные планы',
      mostPopular: 'Популярный',
      selectPlan: 'Выбрать план',
      paymentMethod: 'Способ оплаты',
      addCard: 'Добавить карту',
      loadingPayment: 'Загрузка способов оплаты...',
      noPaymentMethod: 'Способ оплаты не добавлен',
      addPaymentMethod: 'Добавить способ оплаты',
      primary: 'Основной',
      expires: 'Истекает',
      update: 'Обновить',
      remove: 'Удалить',
      removePaymentMethod: 'Удалить способ оплаты',
      removeConfirm: 'Вы уверены, что хотите удалить',
      cardEndingIn: 'карту, заканчивающуюся на',
      cannotUndo: 'Это действие нельзя отменить.',
      removeCard: 'Удалить карту',
      removing: 'Удаление...',
      billingHistory: 'История платежей',
      paid: 'Оплачено',
      pending: 'Ожидается',
      overdue: 'Просрочено',
      download: 'Скачать',
    },

    dataPrivacy: {
      title: 'Настройки конфиденциальности',
      usageAnalytics: 'Аналитика использования',
      usageAnalyticsDesc: 'Помогите улучшить сервис данными об использовании',
      crashReports: 'Отчёты об ошибках',
      crashReportsDesc: 'Отправлять отчёты для исправления ошибок',
      usageDataCollection: 'Сбор данных',
      usageDataCollectionDesc: 'Сбор анонимной статистики',
      marketingEmails: 'Маркетинговые письма',
      marketingEmailsDesc: 'Получать обновления и предложения',
      autoDeleteData: 'Автоудаление данных',
      autoDeleteDataDesc: 'Автоматически удалять старые данные через',
      days: 'дней',
      dataRetention: 'Срок хранения данных (дней)',
      days90: '90 дней',
      days180: '180 дней',
      year1: '1 год',
      years2: '2 года',
      years3: '3 года',
      neverDelete: 'Никогда не удалять',
      backupSync: 'Резервное копирование и синхронизация',
      automaticBackup: 'Автоматическое резервное копирование',
      automaticBackupDesc: 'Автоматически создавать резервные копии',
      cloudSync: 'Облачная синхронизация',
      cloudSyncDesc: 'Синхронизация данных между устройствами',
      backupFrequency: 'Частота резервного копирования',
      daily: 'Ежедневно',
      weekly: 'Еженедельно',
      monthly: 'Ежемесячно',
      backupRetention: 'Хранение резервных копий (дней)',
      days30: '30 дней',
      days60: '60 дней',
      lastBackup: 'Последняя копия',
      never: 'Никогда',
      backupSize: 'Размер копии',
      dataExport: 'Экспорт данных и управление аккаунтом',
      exportYourData: 'Экспорт данных',
      exportYourDataDesc: 'Скачать копию всех ваших данных',
      exportData: 'Экспортировать',
      deleteAccount: 'Удалить аккаунт',
      deleteAccountDesc: 'Полностью удалить аккаунт и все данные',
    },

    deleteAccount: {
      title: 'Удаление аккаунта',
      confirmQuestion: 'Вы уверены, что хотите удалить аккаунт навсегда?',
      willPermanently: 'Это навсегда:',
      deleteProfile: 'Удалит ваш профиль и личные данные',
      removeProjects: 'Удалит все проекты, задачи и активности',
      deleteTimeRecords: 'Удалит все записи учёта времени',
      removeFromTeams: 'Удалит вас из всех команд',
      cannotUndo: 'Это действие нельзя отменить!',
      yesDelete: 'Да, удалить аккаунт',
      deletingAccount: 'Удаление аккаунта...',
      inProgress: 'Удаление аккаунта',
      willBeDeleted: 'Ваш аккаунт будет удалён через:',
      seconds: 'секунд',
      changedMind: 'Передумали? Нажмите кнопку ниже, чтобы остановить удаление.',
      stopDeleting: 'Остановить удаление',
      pleaseWait: 'Подождите, пока мы удаляем ваши данные',
      cancelled: 'Удаление отменено',
      cancelledSuccess: 'Удаление аккаунта успешно остановлено!',
      accountSafe: 'Ваш аккаунт и все данные в безопасности. Процесс удаления отменён.',
      okGotIt: 'Хорошо, понятно',
    },
  },

  // Time Intelligence page
  timeIntelligence: {
    title: 'Умное Время',
    subtitle: 'Автоматически обнаруженные паттерны из вашего учёта времени',
    tabs: {
      suggestions: 'Предложения',
      patterns: 'Паттерны',
      stats: 'Аналитика',
    },
  },

  // Gamification page
  gamification: {
    header: {
      title: 'Центр геймификации',
      subtitle: 'Прокачай свою продуктивность',
      totalXp: 'Всего XP',
      teamRank: 'Ранг в команде',
      dayStreak: 'Дней подряд',
    },

    tabs: {
      overview: 'Обзор',
      achievements: 'Достижения',
      challenges: 'Челленджи',
      streaks: 'Серии',
      leaderboard: 'Рейтинг',
    },

    loading: {
      session: 'Загрузка сессии…',
      overview: 'Загрузка данных…',
      achievements: 'Загрузка достижений…',
      challenges: 'Загрузка челленджей…',
      team: 'Загрузка данных команды...',
    },

    messages: {
      emailRequired: 'Укажите email аккаунта или установите NEXT_PUBLIC_GAMIFICATION_DEFAULT_EMAIL для просмотра данных.',
      streakUnavailable: 'Информация о сериях недоступна, пока нет недавней активности.',
    },

    level: {
      title: 'Уровень',
      xpToNext: 'XP до следующего уровня',
      totalXp: 'Всего XP',
      progressTo: 'Прогресс до уровня',
    },

    stats: {
      currentStreak: 'Текущая серия',
      achievements: 'Достижения',
      weeklyScore: 'Очки за неделю',
      productivity: 'Продуктивность',
    },

    recentAchievements: {
      title: 'Последние достижения',
    },

    achievementGallery: {
      title: 'Галерея достижений',
      unlocked: 'Разблокировано',
      inProgress: 'В процессе',
      progress: 'Прогресс',
      unlockedOn: 'Получено',
    },

    rarity: {
      common: 'обычное',
      rare: 'редкое',
      epic: 'эпическое',
      legendary: 'легендарное',
    },

    challenges: {
      title: 'Активные челленджи',
      joinChallenge: 'Присоединиться',
      progress: 'Прогресс',
      type: 'Тип',
      expiresIn: 'Истекает через',
      reward: 'Награда',
      expired: 'Истёк',
      completed: 'Выполнено',
      continueChallenge: 'Продолжить',
      viewDetails: 'Подробнее',
    },

    difficulty: {
      easy: 'лёгкий',
      medium: 'средний',
      hard: 'сложный',
    },

    streaks: {
      title: 'Отслеживание серий',
      currentStreak: 'Текущая серия',
      personalBest: 'Личный рекорд',
      days: 'Дней',
      keepItUp: 'Так держать! Ты в ударе 🔥',
      longestRecord: 'Твой рекорд серии',
      calendar: 'Календарь серий',
      calendarDesc: 'Твой путь продуктивности за 30 дней',
      activeDay: 'Активный день',
      partialDay: 'Частично',
      restDay: 'Отдых',
    },

    leaderboard: {
      title: 'Рейтинг команды',
      hideRankings: 'Скрыть рейтинг',
      showRankings: 'Показать рейтинг',
      privacySettings: 'Настройки приватности',
      errorLoading: 'Ошибка загрузки данных',
      noMembers: 'Участники не найдены',
      noMembersDesc: 'В системе нет участников команды.',
      dayStreak: 'дней подряд',
      thisWeek: 'на этой неделе',
      hidden: 'Рейтинг скрыт',
      hiddenDesc: 'Рейтинг скрыт для приватности. Нажмите "Показать рейтинг".',
    },
  },
}
