/**
 * RU/EN: data-i18n, data-i18n-html, data-i18n-placeholder, data-i18n-aria, meta + title by data-page
 */
const STORAGE = 'nl-lang';

const RU = {
  nav_programs: 'Программы',
  nav_support: 'Сопровождение',
  nav_about: 'О проекте',
  nav_contacts: 'Контакты',
  foot_tag: 'Просмотры и тренировки в академиях Европы. Сопровождение и честные ожидания.',
  foot_sections: 'Разделы',
  foot_social: 'Соцсети',
  foot_lang: 'Язык',
  a11y_skip: 'К содержанию',
  a11y_nav: 'Навигация',
  a11y_brand: 'NEXT LEVEL, на главную',
  a11y_menu: 'Меню',
  a11y_social: 'Соцсети',
  a11y_social_foot: 'Соцсети в подвале',
  a11y_open_menu: 'Открыть меню',
  a11y_foot_nav: 'Разделы сайта',
  a11y_wa: 'WhatsApp',
  a11y_ig: 'Instagram',
  a11y_fb: 'Facebook',
  a11y_li: 'LinkedIn',
  a11y_lang: 'Язык: RU / EN',
  meta_home_title: 'NEXT LEVEL — просмотры и тренировки в академиях Европы',
  meta_home_desc: 'Прямой доступ к просмотрам в европейских академиях.',
  meta_programs_title: 'Программа — NEXT LEVEL',
  meta_programs_desc: 'Ход программы, неделя в академиях Испании и Италии, стоимость, распорядок дня.',
  meta_support_title: 'Сопровождение — NEXT LEVEL',
  meta_support_desc: 'Индивидуальное сопровождение: план, специалисты, международный вектор, путь в европейский клуб.',
  meta_about_title: 'О проекте — NEXT LEVEL',
  meta_about_desc: 'NEXT LEVEL: сопровождение молодых футболистов, команда, миссия, как мы работаем.',
  meta_contact_title: 'Контакты — NEXT LEVEL',
  meta_contact_desc: 'Заявка в NEXT LEVEL: WhatsApp, форма, соцсети.',
  home_hero_1: 'Твой шанс попасть в европейскую академию',
  home_hero_2: 'Просмотры и тренировки в Европе',
  home_hero_flags_aria: 'Страны программы: Испания, Италия, Бельгия, Кипр',
  home_cta_programs: 'Записаться на просмотры',
  home_cta_wa: 'Написать в WhatsApp',
  home_features_h: 'NEXT LEVEL — это прямой доступ к просмотру в европейских академиях',
  home_f1h: 'Тренировки в академиях Европы',
  home_f1p: 'Неделя тренировок в составе 2–3 европейских академий',
  home_f2h: 'Просмотры в клубах',
  home_f2p: 'Возможность показать себя и получить опыт в европейских академиях',
  home_f3h: 'Шанс попасть в команду',
  home_f3p: 'Лучшие игроки получают предложения от клубов',
  home_feature_img_alt: 'Тренировка в академии',
  home_video_aria: 'Превью видео',
  home_panels_aria: 'Просмотры в Европе и сопровождение игрока',
  home_panel_programs: 'Просмотры в Европе',
  home_panel_support: 'Индивидуальное сопровождение игрока',
  home_about_t: 'NEXT LEVEL',
  home_about_p:
    'NEXT LEVEL — это прямой доступ к просмотру в европейских академиях. Мы ведём игрока от заявки до выезда: организуем неделю (или больше) в формате тренировок в 2–3 академиях, сопровождаем на просмотрах в клубах и помогаем показать лучшую игру.',
  home_program_t: 'Программа',
  home_program_p1: 'Три шага к опыту европейского уровня — от первой сессии до внимания скаутов. ',
  home_program_p_link: 'Подробно о программе',
  home_pcard1h: 'Тренировки в академиях Европы',
  home_pcard1p: 'Неделя тренировок в составе 2–3 европейских академий',
  home_pcard2h: 'Просмотры в клубах',
  home_pcard2p: 'Возможность показать себя и получить опыт в европейских академиях',
  home_pcard3h: 'Шанс попасть в команду',
  home_pcard3p: 'Лучшие игроки получают предложения от клубов',
  form_h: 'Свяжитесь с нами',
  form_intro_title: 'Заполните форму',
  form_intro_sub: 'Мы свяжемся с вами в течение 24 часов',
  form_section_player: 'Информация об игроке',
  form_section_contact: 'Контакты',
  form_name: 'Имя игрока',
  form_ph_name: 'Дмитрий Иванов',
  form_age: 'Возраст',
  form_ph_age: '15',
  form_position: 'Позиция',
  form_ph_position: 'Например: нападающий',
  form_club: 'Текущий клуб / академия',
  form_ph_club: 'Inter Academy / Без клуба',
  form_who: 'Кто заполняет форму?',
  form_ph_who: 'Игрок / Родитель',
  form_location: 'Местоположение',
  form_ph_location: 'Страна / Город',
  form_trip: 'Когда планируете поездку?',
  form_ph_trip: 'Месяц / Год',
  form_email: 'Email',
  form_ph_email: 'name@mail.com',
  form_phone_wa: 'WhatsApp / телефон',
  form_ph_phone_wa: '+357 99 123456',
  form_notes: 'Комментарий',
  form_ph_notes: 'Дополнительно…',
  form_send: 'Отправить заявку',
  home_cta2_h: 'Сделайте следующий шаг в карьере футболиста',
  home_cta2_p: 'Получите консультацию и узнайте, как выйти на уровень европейских академий.',
  home_cta_wa_btn: 'WhatsApp',
  wa_cta: 'Здравствуйте! Хочу узнать о программе и просмотрах в Европе.',
  wa_form_intro: 'Здравствуйте! Заявка с сайта NEXT LEVEL.',
  wa_form_player: 'Игрок',
  wa_form_age: 'Возраст',
  wa_form_position: 'Позиция',
  wa_form_club: 'Клуб / академия',
  wa_form_who: 'Кто заполняет',
  wa_form_location: 'Локация',
  wa_form_trip: 'Поездка',
  wa_form_notes: 'Комментарий',
};

const EN = {
  nav_programs: 'Programs',
  nav_support: 'Player support',
  nav_about: 'About',
  nav_contacts: 'Contact',
  foot_tag: 'Showcases and training at European academies. Honest expectations and end-to-end support.',
  foot_sections: 'Sections',
  foot_social: 'Social',
  foot_lang: 'Language',
  a11y_skip: 'Skip to content',
  a11y_nav: 'Main navigation',
  a11y_brand: 'NEXT LEVEL, home',
  a11y_menu: 'Menu',
  a11y_social: 'Social networks',
  a11y_social_foot: 'Social in footer',
  a11y_open_menu: 'Open menu',
  a11y_foot_nav: 'Site sections',
  a11y_wa: 'WhatsApp',
  a11y_ig: 'Instagram',
  a11y_fb: 'Facebook',
  a11y_li: 'LinkedIn',
  a11y_lang: 'Language: RU / EN',
  meta_home_title: 'NEXT LEVEL — showcases & training in European academies',
  meta_home_desc: 'Direct access to showcases in European academies.',
  meta_programs_title: 'Program — NEXT LEVEL',
  meta_programs_desc: 'Program flow, a week in Spanish & Italian academies, cost, daily rhythm.',
  meta_support_title: 'Player support — NEXT LEVEL',
  meta_support_desc: '1:1 support: a plan, experts, the international path, a route to a European club.',
  meta_about_title: 'About — NEXT LEVEL',
  meta_about_desc: 'NEXT LEVEL: how we work, the team, the mission, young player support.',
  meta_contact_title: 'Contact — NEXT LEVEL',
  meta_contact_desc: 'Apply to NEXT LEVEL: WhatsApp, form, socials.',
  home_hero_1: 'Your chance to get into a European academy',
  home_hero_2: 'Showcases and training in Europe',
  home_hero_flags_aria: 'Program countries: Spain, Italy, Belgium, Cyprus',
  home_cta_programs: 'Book a showcase',
  home_cta_wa: 'Message on WhatsApp',
  home_features_h: 'NEXT LEVEL is direct access to European academy football',
  home_f1h: 'Training in European academies',
  home_f1p: 'A week of training across 2–3 European academies',
  home_f2h: 'Club showcases',
  home_f2p: 'A chance to be seen and gain experience in European football',
  home_f3h: 'Path to a club',
  home_f3p: 'The strongest players receive offers from clubs',
  home_feature_img_alt: 'Academy training',
  home_video_aria: 'Video preview',
  home_panels_aria: 'Showcases in Europe and player support',
  home_panel_programs: 'Showcases in Europe',
  home_panel_support: 'Individual player support',
  home_about_t: 'NEXT LEVEL',
  home_about_p:
    'NEXT LEVEL is direct access to showcases in European academies. We take you from application to the trip: a week (or more) of training in 2–3 academies, help at club showcases, and support to play your best football.',
  home_program_t: 'The program',
  home_program_p1: 'Three steps to elite-level experience — from the first session to scout attention. ',
  home_program_p_link: 'Full program',
  home_pcard1h: 'Training in European academies',
  home_pcard1p: 'A week of training across 2–3 European academies',
  home_pcard2h: 'Club showcases',
  home_pcard2p: 'A chance to be seen and get experience in European academies',
  home_pcard3h: 'Path to a team',
  home_pcard3p: 'Top players can receive offers from clubs',
  form_h: 'Get in touch',
  form_intro_title: 'Fill in the form',
  form_intro_sub: "We'll get back to you within 24 hours",
  form_section_player: 'Player information',
  form_section_contact: 'Contact',
  form_name: "Player's name",
  form_ph_name: 'John Smith',
  form_age: 'Age',
  form_ph_age: '15',
  form_position: 'Position',
  form_ph_position: 'e.g. forward',
  form_club: 'Current club / academy',
  form_ph_club: 'Inter Academy / No club',
  form_who: 'Who is filling in the form?',
  form_ph_who: 'Player / Parent',
  form_location: 'Location',
  form_ph_location: 'Country / City',
  form_trip: 'When do you plan to travel?',
  form_ph_trip: 'Month / year',
  form_email: 'Email',
  form_ph_email: 'name@mail.com',
  form_phone_wa: 'WhatsApp / phone',
  form_ph_phone_wa: '+357 99 123456',
  form_notes: 'Comment',
  form_ph_notes: 'Anything else…',
  form_send: 'Submit application',
  home_cta2_h: 'Take the next step in your football career',
  home_cta2_p: 'Get a consultation and learn how to reach the level of European academies.',
  home_cta_wa_btn: 'WhatsApp',
  wa_cta: "Hi! I'd like to learn more about the program and showcases in Europe.",
  wa_form_intro: 'Hi! Application from the NEXT LEVEL website.',
  wa_form_player: 'Player',
  wa_form_age: 'Age',
  wa_form_position: 'Position',
  wa_form_club: 'Club / academy',
  wa_form_who: 'Filled by',
  wa_form_location: 'Location',
  wa_form_trip: 'Trip',
  wa_form_notes: 'Comment',
};

// Page-specific: merged at runtime
const RU_EX = {
  fr_ph_label: 'Плейсхолдер',
  pr_page_h1: 'Программа',
  pr_sch_h: 'Ход программы',
  pr_s1: 'Суббота:',
  pr_s1p: 'Встреча в аэропорту представителем агентства. Заселение в спортивную резиденцию.',
  pr_s2: 'Воскресенье:',
  pr_s2p: 'Персональная тренировка под руководством тренера. Оценка стартового уровня. Знакомство с европейским стилем футбола. Индивидуальный подбор клубов для стажировки.',
  pr_s3: 'Понедельник – Пятница:',
  pr_s3p: 'Тренировки с 2–3 клубами разных дивизионов. Одна тренировка в день от 1 до 2 часов — в зависимости от возраста и команды. Участников оценивают тренеры, скауты, спортивные директора и представители агентства. В конце недели — отчёты клубов, отчёт агентства и индивидуальные рекомендации.',
  pr_ben_h: 'Что дает программа',
  pr_l1: 'Просмотры и тренировки в академиях Испании и Италии',
  pr_l2: 'Шанс попасть в европейский клуб',
  pr_l3: 'оценка уровня игрока от профессионалов',
  pr_l4: 'Новый международный опыт',
  pr_l5: 'План развития игрока',
  pr_t1: 'Академии',
  pr_t1p: 'Просмотры и тренировки в академиях Испании и Италии.',
  pr_t2: 'Клуб',
  pr_t2p: 'Шанс заинтересовать европейский клуб, если твой уровень «цепляет» селекцию.',
  pr_t3: 'Оценка',
  pr_t3p: 'Объективная оценка уровня от тех, кто смотрит игроков каждый день.',
  pr_t4: 'Контекст',
  pr_t4p: 'Новый опыт: ритм, требования, среда — как «проба» твоей мобильности в системе.',
  pr_t5: 'Дорожка',
  pr_t5p: 'Индивидуальный план и рекомендации после сбора, не «вчерашний лист на память».',
  pr_t6: 'Сопровождение',
  pr_t6p: 'Представитель агентства на связи: логистика, коммуникация с клубом — без одиночки в чужом городе и «сам в разъезде».',
  pr_where_h: 'Как проходит программа',
  pr_w1:
    '<strong>Место проведения:</strong><br>Испания и Италия одни из ключевых центров европейского<br>футбола, где десятки профессиональных академий ежедневно<br>готовят игроков для Ла Лиги и Серии А.',
  pr_w2:
    '<strong>Продолжительность:</strong><br>7 дней, полностью посвящённых тренировочному<br>процессу, просмотрам и адаптации к европейскому стилю футбола.',
  pr_w3_h: 'Программа недели включает',
  pr_w3_1: 'Тренировки с командами двух-трёх клубов разных дивизионов.',
  pr_w3_2: 'Каждый день – уникальная футбольная среда, новые наставники и уровень игры.',
  pr_w3_3: 'Персональное сопровождение представителя агентства на всех этапах программы.',
  pr_w3_4: 'Общение с тренерами, получение комментариев и индивидуальной обратной связи.',
  pr_w4: '<strong>Цель участия:</strong> Показать себя в реальной среде европейских академий, получить оценку уровня — и при высоких результатах возможность продолжить путь в таких структурах, как CF Damm, RCD Espanyol и других.',
  pr_goal_h: 'Цель участия',
  pr_goal_p:
    'Показать себя в реальной среде европейских академий, получить оценку уровня и — в случае высоких результатов — возможность продолжить путь в таких структурах, как CF Damm или RCD Espanyol и других.',
  pr_gal_aria: 'Иллюстрации: презентация в клубе',
  pr_club_strip_aria: 'Партнёрские и просматриваемые клубы (плейсхолдеры логотипов)',
  pr_flow_title: 'ХОД ПРОГРАММЫ',
  pr_s1a: 'Встреча в аэропорту представителем агентства',
  pr_s1a2: 'Заселение в спортивную резиденцию',
  pr_s2l1: 'Персональная тренировка под руководством тренера',
  pr_s2l2: 'Оценка стартового уровня',
  pr_s2l3: 'Знакомство с европейским стилем футбола',
  pr_s2l4: 'Индивидуальный подбор клубов для стажировки',
  pr_mf1: 'Тренировки с 2–3 клубами разных дивизионов',
  pr_mf2a: 'Одна тренировка в день продолжительностью от 1 до 2',
  pr_mf2b: 'часов — в зависимости от возраста и команды',
  pr_mf3a: 'Участников оценивают тренеры, скауты, спортивные',
  pr_mf3b: 'директора и представители агентства',
  pr_mf4a: 'В конце недели участник получает подробные отчёты',
  pr_mf4b: 'от тренеров клубов, отчёт агентства по итогам недели',
  pr_mf4c: 'и индивидуальные рекомендации',
  pr_meals_html: '📌 Дополнительно: питание (€110/день)',
  pr_dline1: '09:30 — Подъём, завтрак',
  pr_dline2: '10:00–13:00 — Свободное время',
  pr_dline3: '13:00 — Обед',
  pr_dline4: '17:00–20:00 — Тренировки',
  pr_dline5: '21:30 — Ужин',
  pr_price_h: 'Стоимость участия и распорядок дня',
  pr_price_lead: 'Стоимость участия от 5000р',
  pr_includes_h: 'Включает :',
  pr_inc1: 'Полная организация программы',
  pr_inc2: 'Все тренировки и просмотры',
  pr_inc3: 'Трансферы из/в аэропорт',
  pr_inc4: 'Присутствие представителя агентства',
  pr_inc5: 'Обратная связь от тренеров и агентства',
  pr_meals_note: 'Дополнительно: питание (€110/день)',
  pr_pack_h: 'Что обычно в пакет',
  pr_pack_p: 'Организация поездки и программы, все тренировки и просмотры, трансферы аэропорт – база, представитель агентства, обратная связь тренеров и агентства по итогам.',
  pr_day_h: 'День участника',
  pr_d1t: '09:30',
  pr_d1: 'Подъём, завтрак',
  pr_d2t: '10:00–13:00',
  pr_d2: 'Свободное время',
  pr_d3t: '13:00',
  pr_d3: 'Обед',
  pr_d4t: '17:00–20:00',
  pr_d4: 'Тренировки',
  pr_d5t: '21:30',
  pr_d5: 'Ужин',
  pr_day_foot: 'Каждый день — новая команда, новые впечатления!',
  pr_day_foot_html: '⚽ Каждый день — новая команда,<br>новые впечатления!',
  pr_sched_aria: 'Распорядок дня',
  pr_dream_h: 'Сделай свой шаг к мечте',
  pr_dream_p: 'Мы строим индивидуальные программы развития и карьерного продвижения, чтобы молодой футболист выстроил стратегию, получил опыт и уверенно шёл к профи.',
  pr_dream_lead: 'Мы строим индивидуальные программы развития и карьерного продвижения, чтобы молодой футболист:',
  pr_dream_so_h: 'чтобы молодой футболист:',
  pr_dream_li1: 'Выстроил стратегию спортивного роста',
  pr_dream_li2: 'Получил международный опыт',
  pr_dream_li3: 'Уверенно двигался к профессиональной карьере футболиста',
  pr_dream_sub: 'Мы строим индивидуальные программы',
  pr_dream_gal_aria: 'Фото: среда европейских академий',
  su_h1: 'Сопровождение',
  su_hero: 'Вектор развития, команда специалистов и путь к европейскому клубу.',
  su_task_h: 'Наша задача',
  su_task_p: 'Дать игроку чёткий план развития, подобрать лучших специалистов и довести его до профессионального уровня.',
  su_d1: 'Индивидуальный план развития',
  su_d2: 'Анализ текущего уровня игрока',
  su_d3: 'Определение приоритетных направлений для прогресса (техника, физика, психология, мышление)',
  su_d4: 'Создание дорожной карты развития на 2 года',
  su_d5: 'Подбор и координация команды специалистов:',
  su_d5a: 'тренер по технике',
  su_d5b: 'тренер по физподготовке',
  su_d5c: 'спортивный психолог',
  su_d5d: 'игровой аналитик / ментор',
  su_d6: 'Анализ игровых решений, позиционирования и поведения на поле',
  su_d7: 'Примеры от профессионалов и разбор, как применить их в своей игре',
  su_band_h: 'Индивидуальное сопровождение футболиста',
  su_band_1: 'Ведём игрока от оценки уровня до выхода в европейский клуб',
  su_band_2: 'Работаем индивидуально с каждым игроком',
  su_int_dev_h: 'Международное развитие',
  su_id1: 'Организация сборов, просмотров, стажировок за границей',
  su_id2: 'Получение обратной связи от иностранных специалистов и клубов',
  su_id3: 'Подготовка игрока к следующему этапу карьеры, переход на более высокий уровень',
  su_res_h: 'В результате игрок:',
  su_r1: 'Выстраивает стратегию развития',
  su_r2: 'Получает международный опыт',
  su_r3: 'Приближается к профессиональному уровню',
  su_r4: 'Получает шанс попасть в европейский клуб',
  su_sys_h: 'Системный путь в профессиональный футбол',
  su_cta2: 'Получить сопровождение',
  su_line: 'Свяжитесь с нами в WhatsApp или Instagram',
  su_vec_h: 'Направления работы',
  su_v1: 'План',
  su_v1p: 'Индивидуальная стратегия, привязанная к возрасту, позиции и твоим сильным сторонам.',
  su_v2: 'Аналитика',
  su_v2p: 'Текущий уровень, приоритеты: техника, физика, психология, мышление в игре.',
  su_v3: 'Карта на 2 года',
  su_v3p: 'Дорожка с вехами: что закрывать в каком сезоне, без туманных «когда-нибудь».',
  su_v4: 'Команда',
  su_v4p: 'Координация: техника, ОФП, психолог, аналитик / ментор — в одной связке.',
  su_v5: 'Игровой разбор',
  su_v5p: 'Решения, позиционка, зоны, поведение без мяча — с примерами из твоей роли.',
  su_v6: 'Референсы',
  su_v6p: 'Как делают профи на твоей позиции — и что из этого вшиваем в твой шаблон.',
  su_flow_h: 'Как ведём игрока',
  su_flow_p: 'От первого созвона до ситуации, где ты в поле зрения европейского клуба — по шагам, без пустых обещаний.',
  su_fl1: 'Сбор вводных',
  su_fl1p: 'Цель, срок, медиа, фон, медицина — чтобы план стоял на фактах, не на догадках.',
  su_fl2: 'Диагностика',
  su_fl2p: 'Недели тестов, видео, нагрузок — картина «где дыры» и куда в первую очередь копаем.',
  su_fl3: 'Ритм и контроль',
  su_fl3p: 'Микроциклы, регулярные чек-ины, коммуникация с тренером / аналитиком / агентом.',
  su_fl4: 'Выезд и выход',
  su_fl4p: 'Организация просмотров, поездок, сопровождение переговоров — когда цифры и игра сходятся.',
  su_cta1: 'Получить консультацию',
  su_intl_h: 'Международный опыт',
  su_int1: 'Все решения принимаются с учетом возраста, потенциала и долгосрочных целей игрока.',
  su_int2: 'Сборы, просмотры, стажировки за рубежом, обратная связь иностранных тренеров — не ради «галочки», а чтобы срезать угол в понимании, что от тебя ждут в европейском дне.',
  su_int3: 'Итог, к которому идём: стратегия, опыт, приближение к уровню, при котором клуб готов вложиться — плюс шанс, который ты честно отрабатываешь на поле.',
  su_int_cta: 'Связаться',
  ab_h1: 'О проекте Next Level',
  ab_hero: 'Next Level — программа индивидуального сопровождения молодых футболистов, которая помогает выстроить путь в профессиональный футбол в Европе.',
  ab_app_h: 'Как проходит сопровождение',
  ab_app1: 'Мы не просто организуем тренировки. Мы сопровождаем игрока на каждом этапе — от анализа уровня до перехода в клуб.',
  ab_app2: 'В проекте участвуют лицензированные специалисты, работающие с игроками на международном уровне.',
  ab_trust_h: 'Почему нам доверяют игроки и родители',
  ab_t1: 'Работаем с европейскими клубами и академиями',
  ab_t2: 'Индивидуальный подход к каждому игроку',
  ab_t3: 'Опыт работы в профессиональном футболе',
  ab_t4: 'Сопровождаем на каждом этапе — от оценки до перехода в клуб',
  ab_b1: 'Европейские связи',
  ab_b1p: 'Академии и селекция — рабочие контакты, а не список с сайта.',
  ab_b2: 'Индивидуально',
  ab_b2p: 'Одна схема на всех не взлетит — калибруем под позицию и характер.',
  ab_b3: 'Опыт в теле',
  ab_b3p: 'Команда из людей, кто тренировал, играл, вел переговоры — иначе пустой лозунг.',
  ab_b4: 'Полный цикл',
  ab_b4p: 'От оценки до сделки с клубом — не обрыв на «удачи на сборах».',
  ab_lead_h: 'Руководитель проекта',
  ab_name: 'Иван Иваныч',
  ab_role: 'Сопровождение игроков и взаимодействие с европейскими клубами и академиями.',
  ab_li1: 'Лицензированный агент FIFA',
  ab_li2: 'Бывший профессиональный футболист',
  ab_li3: 'Эксперт по построению карьеры игроков',
  ab_foot: 'В проекте участвуют лицензированные специалисты, работающие с игроками на международном уровне.',
  ab_ph_aria: 'Плейсхолдер фотографии Ивана Иваныча',
  ab_ph: 'Фото',
  ab_mis_h: 'Наша миссия',
  ab_mis_p: 'Дать молодым футболистам реальный шанс выйти на профессиональный уровень через системный подход и международный опыт. Мы становимся навигатором игрока в мире профессионального футбола.',
  ab_mis_cta: 'Связаться',
  co_h1: 'Контакты',
  co_hero: 'Оставь заявку — уточним позицию, срок, формат. Ответ по возможности в WhatsApp; дублируем важное в письме, если оставляешь email.',
};

const EN_EX = {
  fr_ph_label: 'Placeholder',
  pr_page_h1: 'Program',
  pr_sch_h: 'Program flow',
  pr_s1: 'Saturday:',
  pr_s1p: 'Airport meet with an agency rep. Check-in at the training residence.',
  pr_s2: 'Sunday:',
  pr_s2p: 'One-to-one training with a coach. Baseline assessment. European style of play. Individual club selection for the placement.',
  pr_s3: 'Monday – Friday:',
  pr_s3p: 'Training with 2–3 clubs from different divisions. One session per day, 1–2 hours depending on age and team. Coaches, scouts, sporting directors and the agency evaluate players. End of week: club reports, agency report and individual recommendations.',
  pr_ben_h: 'What the program gives you',
  pr_l1: 'Showcases and training in academies in Spain and Italy',
  pr_l2: 'A chance to join a European club',
  pr_l3: 'Professional assessment of the player’s level',
  pr_l4: 'New international experience',
  pr_l5: 'A development plan for the player',
  pr_t1: 'Academies',
  pr_t1p: 'Showcases and training in Spain and Italy.',
  pr_t2: 'Club',
  pr_t2p: 'A chance to interest a club if your level “hooks” the scouting line.',
  pr_t3: 'Assessment',
  pr_t3p: 'An honest read from people who watch players every day.',
  pr_t4: 'Context',
  pr_t4p: 'A new environment: pace, standards, how you “travel” in a system — a real test.',
  pr_t5: 'Your path',
  pr_t5p: 'A personal plan and recommendations after the block — not a throwaway handout.',
  pr_t6: 'Support',
  pr_t6p: 'An agency contact on the ground: logistics, club communication — you’re not alone in a new city trying to “figure it out yourself”.',
  pr_where_h: 'How the program works',
  pr_w1:
    '<strong>Location:</strong><br>Spain and Italy are among the key hubs of European<br>football, where dozens of professional academies train<br>players for La Liga and Serie A every day.',
  pr_w2:
    '<strong>Duration:</strong><br>7 days fully dedicated to the training<br>process, showcases and adapting to the European style of play.',
  pr_w3_h: 'The week includes',
  pr_w3_1: 'Training with two or three clubs from different divisions.',
  pr_w3_2: 'Each day — a new football environment, new coaches and level of play.',
  pr_w3_3: 'Your agency representative with you at every stage of the program.',
  pr_w3_4: 'Talks with coaches, comments and individual feedback.',
  pr_w4: '<strong>Goal:</strong> Show your level in a real European academy environment — and with strong results, a chance to continue in structures such as CF Damm, RCD Espanyol and others.',
  pr_goal_h: 'Participation goal',
  pr_goal_p:
    'Show yourself in a real European academy environment, get a level assessment — and with strong results, a chance to continue in structures such as CF Damm or RCD Espanyol and others.',
  pr_gal_aria: 'Photos: presentation at a club',
  pr_club_strip_aria: 'Partner and showcase clubs (logo placeholders)',
  pr_flow_title: 'PROGRAM FLOW',
  pr_s1a: 'Airport meet with an agency representative',
  pr_s1a2: 'Check-in at the sports residence',
  pr_s2l1: 'Personal training under a coach',
  pr_s2l2: 'Baseline level assessment',
  pr_s2l3: 'Introduction to the European style of football',
  pr_s2l4: 'Individual club selection for the placement',
  pr_mf1: 'Training with 2–3 clubs from different divisions',
  pr_mf2a: 'One training session per day, lasting 1 to 2',
  pr_mf2b: 'hours — depending on age and team',
  pr_mf3a: 'Players are evaluated by coaches, scouts, sporting',
  pr_mf3b: 'directors and agency representatives',
  pr_mf4a: 'At the end of the week, the player receives detailed reports',
  pr_mf4b: 'from club coaches, an agency end-of-week report',
  pr_mf4c: 'and individual recommendations',
  pr_meals_html: '📌 Extra: meals (€110/day)',
  pr_dline1: '09:30 — Wake up, breakfast',
  pr_dline2: '10:00–13:00 — Free time',
  pr_dline3: '13:00 — Lunch',
  pr_dline4: '17:00–20:00 — Training',
  pr_dline5: '21:30 — Dinner',
  pr_price_h: 'Price and daily schedule',
  pr_price_lead: 'Participation from 5000 RUB',
  pr_includes_h: 'Includes :',
  pr_inc1: 'Full program organisation',
  pr_inc2: 'All training and showcases',
  pr_inc3: 'Airport transfers',
  pr_inc4: 'Agency representative on site',
  pr_inc5: 'Feedback from coaches and the agency',
  pr_meals_note: 'Extra: meals (€110/day)',
  pr_pack_h: 'Usually included',
  pr_pack_p:
    'Trip and program organisation, all training and showcases, airport–base transfers, an agency rep on site, and coach/agency feedback at the end.',
  pr_day_h: "Participant's day",
  pr_d1t: '09:30',
  pr_d1: 'Wake up, breakfast',
  pr_d2t: '10:00–13:00',
  pr_d2: 'Free time',
  pr_d3t: '13:00',
  pr_d3: 'Lunch',
  pr_d4t: '17:00–20:00',
  pr_d4: 'Training',
  pr_d5t: '21:30',
  pr_d5: 'Dinner',
  pr_day_foot: 'Every day — a new team and new impressions!',
  pr_day_foot_html: '⚽ Every day — a new team,<br>new impressions!',
  pr_sched_aria: 'Daily schedule',
  pr_dream_h: 'Take your step towards the dream',
  pr_dream_p:
    'We build individual development and career paths so a young player can build a strategy, gain experience and move confidently towards a pro career.',
  pr_dream_lead:
    'We build individual development and career advancement programmes, so that a young player can:',
  pr_dream_so_h: 'so that a young player can:',
  pr_dream_li1: 'Build a strategy for athletic growth',
  pr_dream_li2: 'Gain international experience',
  pr_dream_li3: 'Move confidently towards a professional football career',
  pr_dream_sub: 'We build individual programmes',
  pr_dream_gal_aria: 'Photos: European academy environment',
  su_h1: 'Player support',
  su_hero: 'A development vector, a team of specialists and a path to a European club.',
  su_task_h: 'Our task',
  su_task_p:
    'Give the player a clear development plan, assemble the best specialists and take them to professional level.',
  su_d1: 'Individual development plan',
  su_d2: 'Analysis of current level',
  su_d3: 'Priority areas for progress (technique, fitness, psychology, thinking)',
  su_d4: 'A two-year development roadmap',
  su_d5: 'Recruitment and coordination of the specialist team:',
  su_d5a: 'skills coach',
  su_d5b: 'fitness coach',
  su_d5c: 'sports psychologist',
  su_d5d: 'game analyst / mentor',
  su_d6: 'Analysis of decisions, positioning and behaviour on the pitch',
  su_d7: 'Examples from professionals and how to apply them in your game',
  su_band_h: 'Individual player support',
  su_band_1: 'We take the player from level assessment to a path into a European club',
  su_band_2: 'We work with each player individually',
  su_int_dev_h: 'International development',
  su_id1: 'Camps, showcases and placements abroad',
  su_id2: 'Feedback from foreign staff and clubs',
  su_id3: 'Preparing the player for the next career step and a higher level',
  su_res_h: 'As a result, the player:',
  su_r1: 'Builds a development strategy',
  su_r2: 'Gains international experience',
  su_r3: 'Gets closer to professional level',
  su_r4: 'Has a chance to land in a European club',
  su_sys_h: 'A systematic path to professional football',
  su_cta2: 'Get support',
  su_line: 'Contact us on WhatsApp or Instagram',
  su_vec_h: 'Areas of work',
  su_v1: 'Plan',
  su_v1p: 'A strategy for your age, position and strengths.',
  su_v2: 'Analysis',
  su_v2p: "Where you are now — tech, body, head, in-game thinking.",
  su_v3: 'Two-year map',
  su_v3p: 'Milestones by season, not vague “someday”.',
  su_v4: 'The team',
  su_v4p: 'One chain: skills coach, S&C, psych, analyst / mentor.',
  su_v5: 'Game model',
  su_v5p: 'Decisions, positions, lines, off-the-ball work — in your role.',
  su_v6: 'Reference',
  su_v6p: 'What pros in your position do — and what we build into you.',
  su_flow_h: 'How we work with a player',
  su_flow_p: 'From the first call to a European club’s shortlist — step by step, no empty promises.',
  su_fl1: 'Intake',
  su_fl1p: 'Goals, window, video, background, med — facts first.',
  su_fl2: 'Diagnostics',
  su_fl2p: 'Tests, video, load — “where the gaps are” and what we fix first.',
  su_fl3: 'Rhythm & control',
  su_fl3p: 'Micro-cycles, check-ins, coach / analyst / agent in one loop.',
  su_fl4: 'Travel & exit',
  su_fl4p: 'Showcases, trips, negotiation support when the numbers and the game line up.',
  su_cta1: 'Book a call',
  su_intl_h: 'International experience',
  su_int1: 'All decisions take into account the player’s age, potential and long-term goals.',
  su_int2:
    "Camps, showcases, stints abroad, feedback from foreign staff — not for a tick-box, but to shortcut what a European day asks of you.",
  su_int3: 'Aim: strategy, experience, a level a club can invest in — and the work you do on the pitch to earn it.',
  su_int_cta: 'Contact',
  ab_h1: 'About Next Level',
  ab_hero: 'Next Level is a 1:1 support program for young players building a path to professional football in Europe.',
  ab_app_h: 'How support works',
  ab_app1: "We don't just organise training. We support the player at every stage — from level assessment to joining a club.",
  ab_app2: 'Licensed specialists who work with players internationally are involved in the project.',
  ab_trust_h: 'Why players and parents trust us',
  ab_t1: 'We work with European clubs and academies',
  ab_t2: 'Individual approach to every player',
  ab_t3: 'Experience in professional football',
  ab_t4: 'Support at every stage — from assessment to joining a club',
  ab_b1: 'EU network',
  ab_b1p: 'Academies and scouting are real relationships, not a copy-paste list.',
  ab_b2: 'Individual',
  ab_b2p: "One size doesn’t fit — we tune to position and character.",
  ab_b3: 'People who’ve lived it',
  ab_b3p: 'Coached, played, negotiated — or it’s just noise.',
  ab_b4: 'End-to-end',
  ab_b4p: 'From assessment to a club deal — not “good luck at camp.”',
  ab_lead_h: 'Project lead',
  ab_name: 'Ivan Ivanych',
  ab_role: 'Player support and liaison with European clubs and academies.',
  ab_li1: 'Licensed FIFA agent',
  ab_li2: 'Former professional player',
  ab_li3: 'Expert in building a player’s career',
  ab_foot: 'Licensed specialists who work with players internationally are involved in the project.',
  ab_ph_aria: 'Photo placeholder: Ivan Ivanych',
  ab_ph: 'Photo',
  ab_mis_h: 'Our mission',
  ab_mis_p:
    'Give young players a real chance to reach professional level through a systematic approach and international experience. We become the player’s navigator in professional football.',
  ab_mis_cta: 'Contact',
  co_h1: 'Contact',
  co_hero:
    "Send a request — we’ll align position, window and format. We’ll get back on WhatsApp when we can, and follow up by email for anything important if you leave one.",
};

Object.assign(RU, RU_EX);
Object.assign(EN, EN_EX);

export const I18N = { ru: RU, en: EN };

function currentLang() {
  return document.documentElement.lang === 'en' ? 'en' : 'ru';
}

export function t(key) {
  const lang = currentLang();
  return I18N[lang]?.[key] ?? I18N.ru[key] ?? key;
}

function apply() {
  const lang = currentLang();
  const dict = I18N[lang] || I18N.ru;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k] == null) return;
    if (el.tagName === 'IMG') {
      el.setAttribute('alt', dict[k]);
    } else {
      el.textContent = dict[k];
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const k = el.getAttribute('data-i18n-html');
    if (dict[k] != null) el.innerHTML = dict[k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (dict[k] != null) el.setAttribute('placeholder', dict[k]);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const k = el.getAttribute('data-i18n-aria');
    if (dict[k] != null) el.setAttribute('aria-label', dict[k]);
  });
  const page = document.body?.dataset?.page;
  if (page) {
    const tk = `meta_${page}_title`;
    const dk = `meta_${page}_desc`;
    if (dict[tk]) document.title = dict[tk];
    const m = document.querySelector('meta[name="description"]');
    if (m && dict[dk]) m.setAttribute('content', dict[dk]);
  }
  document.querySelectorAll('.nl-lang__btn').forEach((btn) => {
    const l = btn.getAttribute('data-set-lang');
    const on = l === lang;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.classList.toggle('is-active', on);
  });
}

function readInitialLang() {
  try {
    const sp = new URLSearchParams(window.location.search).get('lang');
    if (sp === 'en' || sp === 'ru') {
      try {
        localStorage.setItem(STORAGE, sp);
      } catch {
        /* ignore */
      }
      return sp;
    }
  } catch {
    /* ignore */
  }
  try {
    const s = localStorage.getItem(STORAGE);
    if (s === 'en' || s === 'ru') return s;
  } catch {
    /* ignore */
  }
  return 'ru';
}

/** Mirrors main.js initBurger setOpen(false): closes drawer + restores body/scroll. */
export function closeMobileMenuIfOpen() {
  const mobile = document.getElementById('nl-mobile');
  const burger = document.getElementById('nl-burger');
  if (!mobile || !burger || !mobile.classList.contains('is-open')) return;
  mobile.classList.remove('is-open');
  burger.classList.remove('is-open');
  burger.setAttribute('aria-expanded', 'false');
  mobile.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('nl-menu-open');
  document.body.style.overflow = '';
  const backdrop = document.getElementById('nl-nav-backdrop');
  if (backdrop) {
    backdrop.classList.remove('is-visible');
    backdrop.setAttribute('aria-hidden', 'true');
  }
}

export function setLang(lang) {
  if (lang !== 'en' && lang !== 'ru') return;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(STORAGE, lang);
  } catch {
    /* ignore */
  }
  apply();
  closeMobileMenuIfOpen();
}

export function initI18n() {
  setLang(readInitialLang());
  document.querySelectorAll('.nl-lang__btn, [data-set-lang].nl-lang__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const l = btn.getAttribute('data-set-lang');
      if (l === 'en' || l === 'ru') setLang(l);
    });
  });
}
