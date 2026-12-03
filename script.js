const categories = {
 patents: {title:'Патенты', tab:'Патенты', subtitle:'Изобретения и полезные модели', classifier:'ipc'},
 brands: {title:'Бренды', tab:'Товарные знаки', subtitle:'Товарные знаки и логотипы', classifier:'nice'},
 design: {title:'Дизайны', tab:'Промышленные образцы', subtitle:'Промышленные образцы', classifier:'locarno'},
 software: {title:'Софт', tab:'Программы для ЭВМ', subtitle:'Программы для ЭВМ и базы данных'}
};
const patents=[
 ['Способ управления ДВС','RU 2288369 C2 · 27.11.2006','Открытое акционерное общество «АВТОВАЗ» (RU)','2004122937/06 · 26.07.2004',false],
 ['Способ пуска ДВС','RU 2290529 C1 · 27.12.2006','Людин Николай Александрович (RU)','2004122937/06 · 26.07.2004',true],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2677020 C2 · 15.01.2019','ФРИВЭЛЬ АБ (SE)','2017123456 · 12.04.2017',false],
 ['Двигатель внутреннего сгорания','RU 205168 U1 · 29.06.2021','Транспортейшн АйПи Холдингс, ЛЛС (US)','2020140789 · 11.12.2020',false],
 ['Двигатель внутреннего сгорания','RU 209540 U1 · 17.03.2022','Пауэрхаус Энджин Солюшнз Свитселенд АйПи Холдинг ГмбХ (CH)','2021116482 · 03.06.2021',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2705346 C1 · 06.11.2019','ТОЙОТА ДЗИДОСЯ КАБУСИКИ КАЙСЯ (JP)','2018137452 · 22.10.2018',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 85443 U1 · 10.08.2009','ГОУ ВПО Московский государственный университет леса (RU)','2009115863 · 23.04.2009',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2566092 C1 · 20.10.2015','ТОЙОТА ДЗИДОСЯ КАБУСИКИ КАЙСЯ (JP)','2014107922 · 03.03.2014',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 136095 U1 · 27.12.2013','Брусин Леонид Давидович (RU)','2013126826 · 10.06.2013',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2396449 C1 · 10.08.2010','ТОЙОТА ДЗИДОСЯ КАБУСИКИ КАЙСЯ (JP)','2009100929 · 13.01.2009',false]
];
const brands = [
 ['АЛЕНКА','2025747941 · 06.05.2025','Калашников Дмитрий Вениаминович','АЛЕНКА', 'd5b5322c329c11f0b57d0242ac110002_1_02173624.jpg'],
 ['Без названия','97717681 · 20.11.1997','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','', '645668fee04111ed82bc186024fa64db_1_01350728.jpg'],
 ['АЛЁНКА','2025815174 · 14.10.2025','Акционерное общество Ассоциация делового сотрудничества МИР','АЛЁНКА', 'd5abc522aaef11f09c1d0242ac110002_1_02244261.jpg'],
 ['АЛЁНКА','2024827194 · 06.11.2024','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','АЛЁНКА', 'ef429157e86e11eda6c6186024fa64db_1_01687656.jpg'],
 ['АЛЁНКА','2025734001 · 21.04.2025','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','Алёнка', '59484a7a92bc11eeb6520242ac110002_1_01934486.jpg'],
 ['АЛЁНКА','2023806714 · 02.11.2023','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','Алёнка', 'dfb35bd3e05111edbdf7186024fa64db_1_01373267.jpg'],
 ['АЛЁНКА','2023743167 · 22.05.2023','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','АЛЁНКА', '54408be2df5e11ed8f42186024fa64db_1_01107401.jpg'],
 ['АЛЁНКА','2022753336 · 04.08.2022','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','АЛЁНКА', 'd5abc522aaef11f09c1d0242ac110002_1_02244261.jpg'],
 ['АЛЁНКА','2018728473 · 06.07.2018','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','Алёнка', 'fdd2d17c5e6511ee99ca0242ac110002_1_01157114.jpg'],
 ['АЛЁНКА','2017745881 · 13.11.2017','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','АЛЁНКА', '645668fee04111ed82bc186024fa64db_1_01350728.jpg']
];
// The application numbers, filing dates and authors below are fictional demo data.
const design = [
 ['Настольный светильник','RU 133514 S · 14.03.2025','ООО «Линия света» (RU)','СВЕТ', '2024507142 · 19.09.2024', 'Зорин Артём Вячеславович', '916. Лампа скорпион_160x160_6da.jpg'],
 ['Корпус светильника','RU 132890 S · 05.12.2024','Петрова Анна Сергеевна (RU)','ФОРМА', '2024502869 · 16.04.2024', 'Беляева Варвара Денисовна', '2938. Люстра макет_160x160_6da.jpg'],
 ['Подвесной светильник','RU 131745 S · 18.09.2024','ООО «Атмосфера» (RU)','СВЕТ', '2023508016 · 08.11.2023', 'Филатов Мирон Алексеевич', '920. Лампа шишка_160x160_6da.jpg'],
 ['Уличный светильник','RU 129318 S · 21.11.2023','АО «Городской дизайн» (RU)','ЛУЧ', '2023502718 · 04.04.2023', 'Ильина Кира Максимовна', '26. Лампа уличный фонарь_160x160_6da.jpg'],
 ['Светильник декоративный','RU 128730 S · 07.07.2023','Иванов Михаил Андреевич (RU)','ЛИНИЯ', '2022509731 · 14.12.2022', 'Шувалов Матвей Ильич', '2854. Светильник Звёздная ночь_160x160_6da.jpg'],
 ['Светильник потолочный','RU 127520 S · 14.03.2023','ООО «Архитектура света» (RU)','ФОРМА', '2022505128 · 12.07.2022', 'Демидова Валерия Андреевна', '2677. Макет люстры_160x160_6da.jpg'],
 ['Бра настенное','RU 126841 S · 10.10.2022','Соколова Мария Игоревна (RU)','ЛУЧ', '2022501397 · 17.02.2022', 'Климов Ярослав Олегович', '2886. Ночник Сад_160x160_6da.jpg'],
 ['Светильник модульный','RU 125714 S · 04.05.2022','АО «Световые системы» (RU)','МОДУЛЬ', '2021507496 · 22.09.2021', 'Рябова Арина Михайловна', '63. Набор светильников_160x160_6da.jpg'],
 ['Лампа настольная','RU 124615 S · 12.12.2021','ООО «Предмет» (RU)','ЛИНИЯ', '2021502684 · 15.04.2021', 'Власов Глеб Романович', '67. Лампа мечеть_160x160_6da.jpg'],
 ['Светильник переносной','RU 123608 S · 20.08.2021','Кузнецов Олег Павлович (RU)','СВЕТ', '2020508049 · 06.11.2020', 'Лебедева Софья Антоновна', '2756. Макет ночника Звезда_160x160_6da.jpg']
];
const software=[
 ['Система учета интеллектуальной собственности','RU 2025660441 · 20.05.2025','ООО «Цифровые решения» (RU)','2025612843 · 18.04.2025',true],['Программа управления документами','RU 2025660132 · 11.04.2025','АО «ТехноСофт» (RU)','2025611102 · 01.03.2025',true],['Платформа аналитики данных','RU 2025660017 · 28.02.2025','ООО «Аналитика» (RU)','2025610031 · 15.01.2025',true],['Модуль электронного архива','RU 2024687529 · 26.11.2024','Иванов Павел Алексеевич (RU)','2024682456 · 04.10.2024',true],['Программа автоматизации производства','RU 2024683106 · 17.09.2024','АО «Промсистемы» (RU)','2024680402 · 02.08.2024',true],['База данных технических решений','RU 2024629715 · 12.08.2024','ООО «Датасфера» (RU)','2024624217 · 03.07.2024',true],['Программный комплекс мониторинга','RU 2024681790 · 25.06.2024','ООО «Монитор» (RU)','2024680004 · 20.05.2024',true],['Система обработки изображений','RU 2023689241 · 18.12.2023','АО «Визуальные технологии» (RU)','2023685207 · 06.11.2023',true],['Программа планирования задач','RU 2023684105 · 24.08.2023','Петрова Елена Викторовна (RU)','2023680254 · 11.07.2023',true],['База данных исследовательских проектов','RU 2023627409 · 15.05.2023','ФГБОУ ВО «Технический университет» (RU)','2023623115 · 03.04.2023',true]
];
const data={patents,brands,design,software};
const statusLabels = {
 active: 'Действует',
 expired: 'Прекратил действие',
 unknown: 'Нет данных',
 soon: 'Может прекратить своё действие',
 possible: 'Прекратил действие, но может быть восстановлен'
};
const ipcSections=[
 {code:'B',name:'РАЗЛИЧНЫЕ ТЕХНОЛОГИЧЕСКИЕ ПРОЦЕССЫ; ТРАНСПОРТИРОВАНИЕ',classes:[['B01','Физические или химические способы и устройства'],['B60','Транспортные средства'],['B62','Безрельсовые наземные транспортные средства']]},
 {code:'A',name:'УДОВЛЕТВОРЕНИЕ ЖИЗНЕННЫХ ПОТРЕБНОСТЕЙ ЧЕЛОВЕКА',classes:[['A01','Сельское хозяйство'],['A21','Пекарное производство'],['A61','Медицина и ветеринария']]},
 {code:'C',name:'ХИМИЯ; МЕТАЛЛУРГИЯ',classes:[['C01','Неорганическая химия'],['C07','Органическая химия'],['C22','Металлургия']]},
 {code:'D',name:'ТЕКСТИЛЬ; БУМАГА',classes:[['D01','Нити и волокна'],['D21','Производство бумаги']]},
 {code:'E',name:'СТРОИТЕЛЬСТВО И ГОРНОЕ ДЕЛО',classes:[['E01','Строительство дорог'],['E04','Здания и сооружения']]},
 {code:'F',name:'МАШИНОСТРОЕНИЕ; ОСВЕЩЕНИЕ; ОТОПЛЕНИЕ; ОРУЖИЕ И БОЕПРИПАСЫ; ВЗРЫВНЫЕ РАБОТЫ',classes:[['F01','Машины и двигатели в целом'],['F02','Двигатели внутреннего сгорания'],['F16','Узлы и детали машин']]},
 {code:'G',name:'ФИЗИКА',classes:[['G01','Измерение и испытание'],['G06','Вычисление и обработка данных']]},
 {code:'H',name:'ЭЛЕКТРИЧЕСТВО',classes:[['H01','Основные электрические элементы'],['H04','Электрическая связь']]}
];
const niceClasses=[
 ['01','Химические продукты для промышленности, науки и сельского хозяйства'],
 ['02','Краски, лаки, красители'],
 ['03','Косметика, парфюмерия и средства для чистки'],
 ['04','Масла, смазки, топливо и свечи'],
 ['05','Фармацевтика, медицинские и ветеринарные препараты'],
 ['06','Металлы, металлические стройматериалы и сейфы'],
 ['07','Машины, станки и двигатели, кроме наземного транспорта'],
 ['08','Ручные инструменты и столовые приборы'],
 ['09','Научные и электронные приборы, программы и компьютеры'],
 ['10','Медицинские приборы, очки и ортопедические изделия'],
 ['11','Освещение, отопление, охлаждение и сантехника'],
 ['12','Транспортные средства'],
 ['13','Огнестрельное оружие, боеприпасы и фейерверки'],
 ['14','Ювелирные изделия, часы и драгоценные металлы'],
 ['15','Музыкальные инструменты'],
 ['16','Бумага, печатная продукция и канцелярия'],
 ['17','Резина, пластмассы и изоляционные материалы'],
 ['18','Кожа, сумки, зонты и принадлежности для животных'],
 ['19','Неметаллические строительные материалы'],
 ['20','Мебель, зеркала и рамы'],
 ['21','Посуда, бытовая утварь, стекло и фарфор'],
 ['22','Канаты, сети, палатки и текстильное сырьё'],
 ['23','Пряжа и нити'],
 ['24','Текстиль, бельё и шторы'],
 ['25','Одежда, обувь и головные уборы'],
 ['26','Кружево, пуговицы и швейная фурнитура'],
 ['27','Ковры и напольные покрытия'],
 ['28','Игры, игрушки и спортивные товары'],
 ['29','Мясо, рыба, молочные продукты и пищевые жиры'],
 ['30','Кофе, чай, хлеб, кондитерские изделия и специи'],
 ['31','Сырые сельхозпродукты, растения и живые животные'],
 ['32','Пиво и безалкогольные напитки'],
 ['33','Алкогольные напитки, кроме пива'],
 ['34','Табак, электронные сигареты и принадлежности курильщиков'],
 ['35','Реклама, управление бизнесом и офисные функции'],
 ['36','Финансовые, страховые и риелторские услуги'],
 ['37','Строительство, ремонт, установка и добыча'],
 ['38','Телекоммуникационные услуги'],
 ['39','Транспорт, хранение товаров и организация путешествий'],
 ['40','Обработка материалов, переработка отходов и печать'],
 ['41','Образование, развлечения, спорт и культура'],
 ['42','Наука, технологии, промышленный дизайн и разработка ПО'],
 ['43','Питание и временное проживание'],
 ['44','Медицинские, ветеринарные, косметические и аграрные услуги'],
 ['45','Юридические, охранные и отдельные социальные услуги']
];
const resultsPerPage = 10;
const demoResultPages = 3;
const brandTypes = ['Бренды России', 'Общеизвестные бренды России', 'Международные бренды', 'Географические указания России', 'Географические указания международные', 'Наименования мест происхождения товаров России', 'Наименования мест происхождения товаров международные'];
const defaultBrandTypes = ['Бренды России', 'Общеизвестные бренды России', 'Международные бренды'];
const patentCollections = [
 ['Россия и страны СНГ', [
   ['ru-before', 'Россия до 1994 года'], ['ru-after', 'Россия с 1994 года'], ['cis', 'Патентные документы СНГ']
 ]],
 ['Другие страны', [
   ['au', 'Австралия'], ['at', 'Австрия'], ['de', 'Германия'], ['small', 'Другие страны'],
   ['ep', 'Европейское патентное ведомство'], ['wo', 'Заявки договора о патентной кооперации'],
   ['ca', 'Канада'], ['cn', 'Китай'], ['kr', 'Корея'], ['us', 'США'], ['fr', 'Франция'],
   ['ch', 'Швейцария'], ['jp', 'Япония'], ['africa', 'ARIPO и OAPI']
 ]]
];
const patentFilterChoices = {
 collection: Object.fromEntries(patentCollections.flatMap(([, entries]) => entries)),
 status: statusLabels
};
const filterLabels = {
 number:'Номер документа', application:'Номер заявки', registration:'Номер регистрации',
 owner:'Правообладатель', author:'Автор', applicant:'Заявитель',
 collection:'Страны', status:'Правовой статус'
};
const classifierNames = {ipc:'МПК', nice:'МКТУ', locarno:'МКПО'};
const state = {
 screen:'home', category:null, query:'', showSearchTabs:false, filters:false, expanded:null, resultPage:1, helpExpanded:false,
 filterValues:{}, selectedClasses:[], brandTypes:[], pickerOpen:false, brandPickerOpen:false, patentPickers:new Set(),
 pickerExpanded:null, pickerQuery:'', image:null, imageError:'', imagePending:false, requestId:0
};
let appliedFilters = filterSnapshot();
let resultRecords = [];

function filterSnapshot() {
 const values = Object.fromEntries(Object.entries(state.filterValues)
   .sort(([a], [b]) => a.localeCompare(b))
   .map(([field, value]) => [field, Array.isArray(value) ? [...value].sort() : value]));
 return JSON.stringify([values, [...state.selectedClasses].sort(), [...state.brandTypes].sort()]);
}

function filtersChanged() {
 return filterSnapshot() !== appliedFilters;
}

function resetFilters() {
 state.filterValues = {};
 state.selectedClasses = [];
 state.brandTypes = state.category === 'brands' ? [...defaultBrandTypes] : [];
 state.pickerOpen = false;
 state.brandPickerOpen = false;
 state.pickerExpanded = null;
 state.pickerQuery = '';
 state.patentPickers.clear();
}

function resetResultFilters() {
 resetFilters();
 doSearch();
 app.querySelector('.filter-clear')?.focus({preventScroll:true});
}

function resultChips() {
 const chips = Object.entries(state.filterValues).flatMap(([field, value]) => {
   if (!value || !filterLabels[field]) return [];
   if (Array.isArray(value)) return value.map(option => ({
     field, option, label: filterLabels[field] + ': ' + patentFilterChoices[field][option]
   }));
   return [{field, label: filterLabels[field] + ': ' + value}];
 });
 const dateFrom = state.filterValues.dateFrom;
 if (dateFrom) {
   const dateTo = state.filterValues.dateTo;
   const label = [dateFrom, dateTo].filter(value => value?.trim())
     .map(value => value.trim().replaceAll(' ', '.')).join(' – ');
   chips.push({field:'dateFrom', label:'Дата: ' + label});
 }
 const classifier = categories[state.category].classifier;
 for (const code of state.selectedClasses) {
   chips.push({code, label:classifierNames[classifier] + ' ' + displayClassCode(code)});
 }
 if (state.category === 'brands') {
   const all = state.brandTypes.length === brandTypes.length;
   const defaults = state.brandTypes.length === defaultBrandTypes.length && defaultBrandTypes.every(type => state.brandTypes.includes(type));
   if (!defaults && !all) chips.push({field:'brandTypes', label:'Тип бренда: ' + (state.brandTypes.join(', ') || 'не выбрано')});
 }
 return chips;
}

function removeResultChip(index) {
 const chip = resultChips()[index];
 if (!chip) return;
 if (chip.code) state.selectedClasses = state.selectedClasses.filter(code => code !== chip.code);
 if (chip.field === 'brandTypes') state.brandTypes = [...defaultBrandTypes];
 else if (chip.option) setPatentChoices(chip.field, state.filterValues[chip.field].filter(option => option !== chip.option));
 else if (chip.field) delete state.filterValues[chip.field];
 if (chip.field === 'dateFrom') {
   delete state.filterValues.dateTo;
   delete state.filterValues.dateKind;
 }
 doSearch();
}
const app=document.getElementById('app');
const chipResizeObserver = typeof ResizeObserver === 'function'
 ? new ResizeObserver(entries => {
   for (const {target} of entries) fitResultChips(target);
 })
 : null;
const themes = ['classic', 'v5', 'apple'];
let currentTheme = themes[0];
let darkMode = false;

app.addEventListener('click', event => {
  const control = event.target.closest('[data-theme-switch], [data-color-switch]');
  if (!control) return;
  const colorSwitch = control.hasAttribute('data-color-switch');
  if (colorSwitch) darkMode = !darkMode;
  else currentTheme = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
  render();
  if (event.detail === 0) {
    app.querySelector(colorSwitch ? '[data-color-switch]' : '[data-theme-switch]')?.focus({preventScroll:true});
  }
});
function safe(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function header(){return `<div class="notch"></div><header class="topbar"><button aria-label="На главную" data-action="home">×</button><div class="brand">Роспатент<small>мини-приложение</small></div><div class="top-actions"><button type="button" aria-label="Тёмное оформление" aria-pressed="${darkMode}" data-color-switch>⋮</button><button aria-label="Развернуть" data-action="fullscreen">⛶</button></div></header>`}
function themeCrest(onHome=false) {
 const crestClass = onHome ? 'home-crest' : 'section-crest';
 return `<button class="${crestClass} theme-switch" type="button" aria-label="Сменить оформление" data-theme-switch><img src="assets/rospatent-emblem.png" width="502" height="347" alt="">${onHome?'<span>Роспатент</span>':''}</button>`;
}
function hero({title, subtitle}) {
 return `<section class="hero">${headerWave()}<div class="hero-copy"><h1 tabindex="-1">${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${themeCrest()}</section>`;
}
function isVisualSearch() {
 return state.category === 'brands' || state.category === 'design';
}

function searchbox(placeholder) {
 const imageControls = isVisualSearch() ? '<input type="file" id="image-file" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,image/svg+xml" hidden>' +
   '<button class="image-pick" type="button" data-action="pick-image" aria-label="Поиск по изображению" title="Поиск по изображению">' +
   '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/>' +
   '<circle cx="9" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg></button>' : '';
 const preview = isVisualSearch() && state.image ? '<div class="image-preview"><img src="' + safe(state.image.preview) +
   '" alt=""><span>' + safe(state.image.name) + '</span><button type="button" data-action="clear-image" aria-label="Удалить изображение из запроса">×</button></div>' : '';
 const message = state.imagePending ? 'Обработка изображения…' : state.imageError;
 return '<form class="searchbox" id="search-form"><span class="glass" aria-hidden="true"></span><input id="query" value="' +
   safe(state.query) + '" placeholder="' + placeholder + '" autocomplete="off" aria-label="Поисковый запрос">' +
   imageControls + '<button class="go" type="submit" aria-label="Искать"' + (state.imagePending ? ' disabled' : '') + '>→</button></form>' +
   preview + (message ? '<p class="image-message" role="status">' + safe(message) + '</p>' : '');
}
function resultPageCount() {
 return resultRecords.length ? demoResultPages : 1;
}

function resultPageSize() {
 return Math.min(resultsPerPage, resultRecords.length);
}

function resultCount() {
 return resultPageSize() * resultPageCount();
}

function bottom(results=false) {
 if (results) {
   const page = state.resultPage;
   const last = resultPageCount();
   return `<div class="bottom paged-bottom">
     <nav class="page-controls" aria-label="Страница ${page} из ${last}">
       <button class="primary" type="button" data-page-step="-1" ${page === 1 ? 'disabled' : ''}>Назад</button>
       <button class="primary" type="button" data-page-step="1" ${page >= last ? 'disabled' : ''}>Вперёд</button>
     </nav>
     <nav class="results-bottom" aria-label="Действия с результатами">
       <button class="primary" data-action="home">В меню</button>
       <button class="primary" data-action="share">Отправить результаты в чат</button>
     </nav>
   </div>`;
 }
 const showApply = state.screen === 'search' && state.filters;
 const style = showApply ? 'filter-bottom' : '';
 const apply = showApply ? `<button class="primary apply-filters" type="submit" form="search-form" ${filtersChanged() ? '' : 'disabled'}>Применить</button>` : '';
 return `<nav class="bottom ${style}">${apply}<button class="primary" data-action="home">В меню</button></nav>`;
}

function resultPageCards(renderCard) {
 const pageIndex = state.resultPage - 1;
 const pageSize = resultPageSize();
 const offset = pageIndex * pageSize;
 return Array.from({length: pageSize}, (_, position) => {
   const {row, index} = resultRecords[(pageIndex + position) % resultRecords.length];
   return renderCard(row, index, offset + position + 1);
 }).join('');
}

function changeResultPage(step) {
 if (state.screen !== 'results') return;
 const page = state.resultPage + step;
 if (page < 1 || page > resultPageCount()) return;
 state.resultPage = page;
 state.expanded = null;
 render();
 const button = app.querySelector(`[data-page-step="${step}"]:not(:disabled)`)
   || app.querySelector('[data-page-step]:not(:disabled)');
 button?.focus({preventScroll:true});
 app.querySelector('.count')?.scrollIntoView({block:'start'});
}

function chipsThatFit(widths, rowWidth, gap) {
 let used = 0;
 let rows = 1;
 for (let i = 0; i < widths.length; i++) {
   const next = widths[i];
   if (used && used + gap + next > rowWidth) {
     if (rows === 2) return i;
     rows++;
     used = next;
   } else {
     used += used ? gap + next : next;
   }
 }
 return widths.length;
}

function fitResultChips(list) {
 const rowWidth = list.getBoundingClientRect().width;
 if (!rowWidth) return;
 const chips = [...list.querySelectorAll('[data-chip]')];
 const more = list.querySelector('[data-more-filters]');
 for (const chip of chips) chip.hidden = false;
 more.hidden = false;
 const widths = chips.map(chip => chip.getBoundingClientRect().width);
 const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
 const moreWidth = more.getBoundingClientRect().width;
 let visible = chipsThatFit(widths, rowWidth, gap);
 const overflow = visible < chips.length;
 if (overflow) {
   while (visible && chipsThatFit([...widths.slice(0, visible), moreWidth], rowWidth, gap) <= visible) visible--;
 }
 for (const chip of chips.slice(visible)) chip.hidden = true;
 more.hidden = !overflow;
}
function normalize(value) {
 return String(value ?? '').toLocaleLowerCase('ru').replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function displayClassCode(code) {
 return code.replace(/(^|[A-Z-])0(?=[1-9])/g, '$1');
}

function classifierGroups(classifier) {
 if (classifier === 'ipc') {
   const byName = (a, b) => a[1].localeCompare(b[1], 'ru');
   return ipcSections.map(({code, name, classes}) => [code, name, [...classes].sort(byName)])
     .sort(([leftCode], [rightCode]) => leftCode.localeCompare(rightCode, 'en'));
 }
 if (classifier === 'nice') {
   return [['goods','Товары',niceClasses.slice(0,34)], ['services','Услуги',niceClasses.slice(34)]];
 }
 return globalThis.locarnoClasses || [];
}

function classMatches(code, title, query, searchTerms) {
 const aliases = [code, displayClassCode(code), title, searchTerms].join(' ');
 return query.split(' ').every(word => normalize(aliases).includes(word));
}

function classOption(code, label, terms = [], query = '') {
 const checked = state.selectedClasses.includes(code);
 const matchedTerms = query ? terms.filter(term => normalize(term).includes(query)) : terms;
 const examples = matchedTerms.slice(0, 5).join(', ');
 return '<button class="ipc-class ' + (checked ? 'selected' : '') + '" type="button" data-class-code="' +
   safe(code) + '" aria-pressed="' + checked + '"><strong>' + safe(displayClassCode(code)) +
   '</strong><span>' + safe(label) + (examples ? '<small>' + safe(examples) + '</small>' : '') + '</span></button>';
}

function classifierOptions(classifier) {
 const query = normalize(state.pickerQuery);
 const groups = classifierGroups(classifier);
 const visible = groups.map(([code, title, entries, notes]) => {
   const groupMatches = !query || classMatches(code, title, query, notes);
   const items = groupMatches ? entries : entries.filter(([key, name, terms]) => classMatches(key, name, query, terms));
   if (!groupMatches && !items.length) return '';
   const expanded = Boolean(query) || state.pickerExpanded === code;
   const isNice = classifier === 'nice';
   const all = isNice && entries.every(([key]) => state.selectedClasses.includes(key));
   const toggle = '<button class="ipc-expand" type="button" data-class-expand="' + safe(code) +
     '" aria-expanded="' + expanded + '" aria-label="' + safe((expanded ? 'Свернуть ' : 'Раскрыть ') + title) +
     '">' + (expanded ? '−' : '+') + '</button>';
   const label = isNice
     ? '<label class="classifier-bulk"><input type="checkbox" data-class-group="' + code + '"' +
       (all ? ' checked' : '') + '> Все ' + title.toLocaleLowerCase('ru') + '</label>'
     : classOption(code, title);
   return '<div class="ipc-section"><div class="ipc-row">' + toggle + label + '</div>' +
     (expanded ? '<div class="ipc-children">' +
       (notes ? '<p class="classifier-notes">' + safe(notes) + '</p>' : '') +
       items.map(([key, name, terms]) => classOption(key, name, terms, query)).join('') + '</div>' : '') + '</div>';
 }).join('');

 return visible || '<p class="classifier-notes">Ничего не найдено.</p>';
}

function classifierPicker(classifier) {
 if (!classifier) return '';
 const name = classifierNames[classifier];
 const codes = state.selectedClasses.map(displayClassCode);
 const summary = codes.length ? 'Выбрано (' + codes.length + '): ' + codes.join(', ') : 'Не выбрано';
 const reference = classifier === 'locarno'
   ? '<a class="classifier-source" href="https://www.fips.ru/publication-web/classification/mkpo?view=index&amp;edition=15" target="_blank" rel="noopener noreferrer">МКПО-15 · ФИПС ↗</a> <a class="classifier-source" href="https://www.wipo.int/ru/web/classification-locarno" target="_blank" rel="noopener noreferrer">ВОИС ↗</a>'
   : '';
 return '<div class="field ipc-field"><span>Классы ' + name + '</span>' + reference +
   '<div class="ipc-picker"><button class="ipc-trigger" type="button" data-class-toggle aria-expanded="' + state.pickerOpen +
   '" aria-controls="classifier-options"><span>' + safe(summary) + '</span>' +
   '<span class="ipc-caret" aria-hidden="true">' + (state.pickerOpen ? '⌃' : '⌄') + '</span></button>' +
   (state.pickerOpen ? '<div class="ipc-options" id="classifier-options">' +
     '<input class="class-search" data-class-search autocomplete="off" aria-label="Поиск по названию в ' + name +
     '" placeholder="Поиск по названию" value="' + safe(state.pickerQuery) + '">' +
     '<div data-class-options>' + classifierOptions(classifier) + '</div>' +
     '<div class="nice-actions"><button type="button" data-class-clear>Сбросить выбор</button>' +
     '<button type="button" data-class-toggle>Готово</button></div></div>' : '') + '</div></div>';
}

function textFilter(key) {
 return '<label class="field"><span>' + filterLabels[key] + '</span><input data-filter="' + key + '" autocomplete="off"></label>';
}

function setPatentChoices(field, choices) {
 if (choices.length) state.filterValues[field] = choices;
 else delete state.filterValues[field];
}

function patentFilterOption(field, code, label) {
 const selected = state.filterValues[field]?.includes(code) || false;
 const dot = field === 'status' ? `<span class="status-dot ${code}" aria-hidden="true"></span>` : '';
 return `<button class="ipc-class patent-filter-option ${selected ? 'selected' : ''}" type="button"
   data-patent-option="${code}" aria-pressed="${selected}">${dot}<span>${safe(label)}</span></button>`;
}

function patentFilterPicker(field, emptyLabel) {
 const open = state.patentPickers.has(field);
 const selected = state.filterValues[field] || [];
 const summary = selected.length ? `Выбрано (${selected.length})` : emptyLabel;
 const title = filterLabels[field];
 let options = '';
 if (open && field === 'collection') {
   options = patentCollections.map(([group, entries], index) => {
     if (entries.length === 1 && entries[0][1] === group) return patentFilterOption(field, ...entries[0]);
     const groupId = `collection-${index}`;
     const expanded = state.patentPickers.has(groupId);
     return `<div class="ipc-section">
       <button class="ipc-class patent-filter-option" type="button" data-patent-picker="${groupId}"
         aria-expanded="${expanded}" aria-controls="${groupId}">
         <strong aria-hidden="true">${expanded ? '−' : '+'}</strong><span>${safe(group)}</span>
       </button>
       ${expanded ? `<div class="ipc-children" id="${groupId}">
         ${entries.map(([code, label]) => patentFilterOption(field, code, label)).join('')}
       </div>` : ''}
     </div>`;
   }).join('');
 } else if (open) {
   options = Object.entries(patentFilterChoices[field]).map(([code, label]) => patentFilterOption(field, code, label)).join('');
 }
 return `<div class="field ipc-field" data-patent-filter="${field}">
   <span id="patent-${field}-label">${title}</span>
   <div class="ipc-picker">
     <button class="ipc-trigger" type="button" data-patent-picker="${field}" aria-expanded="${open}"
       aria-labelledby="patent-${field}-label patent-${field}-summary" aria-controls="patent-${field}-options">
       <span id="patent-${field}-summary">${summary}</span><span class="ipc-caret" aria-hidden="true">${open ? '⌃' : '⌄'}</span>
     </button>
     ${open ? `<div class="ipc-options" id="patent-${field}-options">
       ${options}
       <div class="nice-actions patent-filter-actions">
         <button type="button" data-patent-filter-action="all">Выбрать все</button>
         <button type="button" data-patent-filter-action="clear">Сбросить выбор</button>
         <button type="button" data-patent-picker="${field}">Готово</button>
       </div>
     </div>` : ''}
   </div>
 </div>`;
}

function dateFilter(cat) {
 const branches = {
   patents: [['publication', 'Публикация'], ['application', 'Подача заявки']],
   brands: [['application', 'Подача заявки'], ['registration', 'Регистрация']],
   design: [['registration', 'Регистрация'], ['application', 'Подача заявки']],
   software: [['registration', 'Регистрация'], ['application', 'Подача заявки']]
 };
 const choices = branches[cat].map(([value, title]) => '<option value="' + value + '">' + title + '</option>').join('');
 return '<fieldset class="field date-field"><legend>Дата</legend>' +
   '<select data-filter="dateKind" aria-label="Тип даты">' + choices + '</select>' +
   '<div class="date-range"><input data-filter="dateFrom" inputmode="numeric" autocomplete="off" ' +
   'aria-label="Дата в формате ДД ММ ГГГГ" placeholder="ДД ММ ГГГГ">' +
   '<input data-filter="dateTo" inputmode="numeric" autocomplete="off" aria-label="Конец диапазона, ДД ММ ГГГГ" placeholder="ДД ММ ГГГГ"></div>' +
   '<small>Укажите одну дату или обе даты диапазона.</small><p class="filter-error" data-date-error role="alert" hidden></p></fieldset>';
}

function brandTypeFilter() {
 const all = state.brandTypes.length === brandTypes.length;
 const summary = all ? 'Все типы брендов' : state.brandTypes.length
   ? 'Выбрано (' + state.brandTypes.length + '): ' + state.brandTypes.join(', ') : 'Не выбрано';
 return '<div class="field brand-filter ipc-field"><span>Тип бренда</span><div class="ipc-picker">' +
   '<button class="ipc-trigger" type="button" data-brand-toggle aria-expanded="' + state.brandPickerOpen +
   '" aria-controls="brand-type-options"><span>' + safe(summary) + '</span>' +
   '<span class="ipc-caret" aria-hidden="true">' + (state.brandPickerOpen ? '⌃' : '⌄') + '</span></button>' +
   (state.brandPickerOpen ? '<div class="ipc-options" id="brand-type-options"><div class="checks">' +
   '<label><input type="checkbox" data-brand-all' + (all ? ' checked' : '') + '> Все типы брендов</label>' +
   brandTypes.map(type => '<label><input type="checkbox" data-brand-type="' + type + '"' +
     (state.brandTypes.includes(type) ? ' checked' : '') + '> ' + type + '</label>').join('') +
   '</div><div class="nice-actions"><button type="button" data-brand-clear>Сбросить выбор</button>' +
   '<button type="button" data-brand-toggle>Готово</button></div></div>' : '') + '</div></div>';
}

function filterFields(cat) {
 let extra = '';
 if (cat === 'patents') {
   extra = textFilter('author') + textFilter('applicant') +
     patentFilterPicker('collection', 'Все страны') + patentFilterPicker('status', 'Все статусы');
 }
 if (cat === 'brands') extra = brandTypeFilter() + textFilter('applicant');
 if (cat === 'design') extra = textFilter('applicant');
 return '<div class="filter-panel">' + textFilter('number') +
   textFilter('application') + textFilter('registration') + textFilter('owner') + dateFilter(cat) +
   classifierPicker(categories[cat].classifier) + extra + '</div>';
}
function tileIcon(type){if(type==='patents')return '<svg viewBox="0 0 110 100" aria-hidden="true"><path d="M9 29 55 10l46 19-46 19zM9 41l46 19 46-19M9 53l46 19 46-19M9 65l46 19 46-19"/></svg>';if(type==='brands')return '<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="39"/><text x="45" y="58" text-anchor="middle">TM</text></svg>';if(type==='design')return '<svg viewBox="0 0 110 100" aria-hidden="true"><path d="M13 87 22 32l43-24M13 87l55-21 22-41M13 87l30-31"/><circle cx="46" cy="54" r="8"/></svg>';return '<svg viewBox="0 0 110 100" aria-hidden="true"><path d="m33 23-25 23 25 23M77 23l25 23-25 23M70 12 46 79"/></svg>'}
function headerWave() {
 return `<div class="home-wave" aria-hidden="true">
   <img class="wave-red" src="assets/header-wave-red.png" alt="">
   <img class="wave-blue" src="assets/header-wave-blue.png" alt="">
 </div>`;
}
function guideIcon() {
 return `<span class="guide-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5.8C9.4 4.2 6.4 3.9 3.5 4.7v13.2c2.9-.8 5.9-.5 8.5 1.1 2.6-1.6 5.6-1.9 8.5-1.1V4.7c-2.9-.8-5.9-.5-8.5 1.1Zm0 0V19M6.3 8.5c1.1 0 2.1.2 3 .6m-3 3c1.1 0 2.1.2 3 .6m5.4-3.6c.9-.4 1.9-.6 3-.6m-3 4.2c.9-.4 1.9-.6 3-.6"/></svg></span>`;
}
function home(){const appleTheme = currentTheme === 'apple';return `${header()}<div class="home-content"><section class="home-hero">${headerWave()}<h1>Искать <br>интеллектуальную<br>собственность</h1>${themeCrest(true)}</section><p class="home-intro">Изобретения, полезные модели, товарные знаки, промышленные образцы, программы для ЭВМ, базы данных и интегральные схемы.</p>${searchbox('Найти по названию...')}<div class="home-tiles"><button class="tile patents" data-cat="patents">${tileIcon('patents')}<span class="tile-copy"><strong>Патенты</strong><small>Изобретения и <br>полезные модели</small></span></button><button class="tile brands" data-cat="brands"><span class="tile-copy"><strong>Бренды</strong><small>Товарные знаки, <br>логотипы и наименования</small></span>${tileIcon('brands')}</button><button class="tile design" data-cat="design">${tileIcon('design')}<span class="tile-copy"><strong>Дизайны</strong><small>Промышленные <br>образцы</small></span></button><button class="tile software" data-cat="software"><span class="tile-copy"><strong>Софт</strong><small>Программы для ЭВМ, базы <br>данных и топологии</small></span>${tileIcon('software')}</button></div><div class="home-actions"><button class="home-help" data-action="help">${appleTheme?guideIcon():'<span>?</span>'}Как искать</button><div class="home-action-gap" aria-hidden="true"></div><div class="home-action-row"><button data-action="platform">Перейти на платформу<span>↗</span></button><button data-action="menu">В меню</button></div></div></div>`}
function search(){return `${header()}${hero(categories[state.category])}<div class="page">${searchbox('Введите запрос ...')}<button class="filter-toggle" data-action="toggle-filters" aria-expanded="${state.filters}"><span class="chevron" aria-hidden="true"></span><span class="filter-label">Фильтры</span></button>${state.filters?filterFields(state.category):'<div class="idle-art"></div>'}</div>${bottom()}`}

function help() {
 return `${header()}${hero({title:'Как искать'})}
   <div class="page search-guide">
     <p>Переключайтесь между всеми вариантами поиска или выберите конкретный.</p>
     <p>Настройте фильтры для более точных результатов.</p>
     <p>Нажмите на результат, чтобы посмотреть подробную информацию, или на стрелку <span aria-hidden="true">↗</span>, чтобы открыть полную карточку.</p>
     <p>Чтобы сохранить сводку по результатам в чате с ботом, нажмите «Отправить результаты в чат» и вставьте скопированный текст в чат.</p>
     <button class="guide-toggle" type="button" data-action="toggle-guide" aria-expanded="${state.helpExpanded}" aria-controls="guide-objects">
       Коротко об объектах интеллектуальной собственности
       <span aria-hidden="true">${state.helpExpanded ? '−' : '+'}</span>
     </button>
     <dl class="guide-objects" id="guide-objects"${state.helpExpanded ? '' : ' hidden'}>
       <dt>Что такое патенты</dt>
       <dd>Патент — документ, который подтверждает авторство и исключительное право на изобретение, полезную модель или промышленный образец.</dd>
       <dt>Что такое товарные знаки (ТЗ)</dt>
       <dd>Товарный знак помогает отличать товары или услуги одного производителя от других. Им может быть название, логотип или их сочетание.</dd>
       <dt>Что такое промышленные образцы (ПО)</dt>
       <dd>Промышленный образец описывает внешний вид изделия. Например, форму светильника, оформление упаковки или рисунок на корпусе.</dd>
       <dt>Что такое программы для ЭВМ</dt>
       <dd>Программа для ЭВМ — набор команд и данных, с помощью которых компьютер выполняет определённую задачу. Например, обрабатывает изображения или ведёт учёт.</dd>
     </dl>
   </div>${bottom()}`;
}

function registryRedirect(registry, reference, label) {
 const documentNumber = reference.match(/^(?:RU\s+)?(\d+)\b/i)?.[1];
 if (!documentNumber) return '';
 return '<a class="result-redirect" href="https://www.fips.ru/registers-doc-view/fips_servlet?DB=' + registry +
   '&amp;DocNumber=' + documentNumber + '&amp;TypeFile=html" target="_blank" rel="noopener noreferrer" ' +
   'aria-label="Редирект: открыть ' + label + ' № ' + documentNumber + '" title="Редирект">↗</a>';
}

function resultCard(row, index, number) {
 const patent = state.category === 'patents';
 const expanded = state.expanded === index;
 const info = globalThis.documentDetails?.[state.category]?.[index];
 const status = patent ? (statusLabels[info?.status] ? info.status : 'unknown') : '';
 const database = !patent && row[0].startsWith('База данных');
 const registry = patent ? (/^RU \d+ U/.test(row[1]) ? 'RUPM' : 'RUPAT') : (database ? 'DB' : 'EVM');
 const redirect = registryRedirect(registry, row[1], patent ? 'патент' : (database ? 'базу данных' : 'программу для ЭВМ'));
 const patentActions = patent
   ? '<span class="patent-card-actions">' + redirect + '<span class="status-dot ' + status +
     '" role="img" aria-label="' + safe(statusLabels[status]) + '" title="' + safe(statusLabels[status]) + '"></span></span>'
   : redirect;
 const statusBadge = patent && expanded
   ? '<span class="status-badge ' + status + '">' + statusLabels[status] + '</span>'
   : '';
 return '<article class="card" data-result-card="' + index + '"><div class="card-title">' +
   '<button class="card-toggle" type="button" data-card="' + index + '" aria-expanded="' + expanded + '">' +
   number + '. ' + safe(row[0]) + '</button>' + patentActions + '</div><div class="card-body">' +
   '<p>' + safe(row[1]) + '</p><p>' + (patent ? 'Патентообладатель' : 'Правообладатель') + ': ' + safe(row[2]) +
   '</p><p>Заявка: ' + safe(row[3]) + '</p>' + statusBadge +
   (expanded ? '<div class="detail doc-abstract"><strong>Реферат</strong><p>' +
     safe(info?.abstract || 'Описание отсутствует.') + '</p></div>' : '') + '</div></article>';
}
function visualImage(row) {
 return 'assets/' + encodeURIComponent(row.at(-1));
}
const brandRegistrations = {
 1:'176967 · 08.07.1999', 5:'1133404 · 18.07.2025', 8:'738661 · 11.12.2019'
};

function visualFields(row, index, category) {
 return category === 'brands'
   ? {application:row[1], registration:brandRegistrations[index] || ''}
   : {application:row[4] || '', registration:row[1], author:row[5] || ''};
}

function visualCard(row, index, number) {
 const brand = state.category === 'brands';
 const expanded = state.expanded === index;
 const {application, registration, author} = visualFields(row, index, state.category);
 const redirect = brand
   ? (registration ? registryRedirect('RUTM', registration, 'товарный знак') : registryRedirect('RUTMAP', application, 'заявку на товарный знак'))
   : registryRedirect('RUDE', registration, 'промышленный образец');
 const field = value => safe((value || '').replace(/\s*·\s*/g, '  ') || '—');
 return '<article class="legacy-card ' + (expanded ? 'opened' : '') + '" data-result-card="' + index + '"><div class="legacy-card-heading">' +
   '<button class="card-toggle" type="button" data-card="' + index + '" aria-expanded="' + expanded + '">' +
   number + '. ' + safe(row[0]) + '</button>' + redirect + '</div><img class="legacy-logo' + (brand ? ' brand-photo' : ' design-photo') + '" src="' +
   visualImage(row) +
   '" alt="' + safe((brand ? 'Товарный знак: ' : 'Промышленный образец: ') + row[0]) + '">' +
   '<div class="legacy-card-meta"><p>Номер заявки: ' + field(application) + '</p><p>Номер регистрации: ' +
   field(registration) + '</p><p>Правообладатель: ' + safe(row[2]) + '</p>' +
   (author ? '<p>Автор: ' + safe(author) + '</p>' : '') + '</div></article>';
}

function searchTabs() {
 return '<nav class="search-tabs" aria-label="Вид поиска">' + ['patents', 'brands', 'software', 'design'].map(key =>
   '<button type="button" data-search-category="' + key + '" aria-pressed="' + (state.category === key) + '">' +
   categories[key].tab + '</button>').join('') + '</nav>';
}

function results() {
 const visual = isVisualSearch();
 const chips = resultChips();
 return header() + hero(categories[state.category]) + '<div class="page ' + (visual ? 'visual-results' : '') + '">' +
   searchbox('Введите запрос ...') + (state.showSearchTabs ? searchTabs() : '') +
   '<div class="result-filter-group"><button class="filter-toggle" data-action="open-result-filters">' +
   '<span class="filter-icon" aria-hidden="true">☷</span><span class="filter-label">Фильтры</span></button>' +
   '<button class="filter-clear" type="button" data-action="reset" aria-label="Сбросить фильтры" title="Сбросить фильтры"></button></div>' +
   (chips.length ? '<div class="chips">' + chips.map(({label}, index) => '<button class="chip" type="button" data-chip="' +
     index + '" title="' + safe(label) + '">' + safe(label) + ' &nbsp;×</button>').join('') +
     '<button class="chip more-filters" type="button" data-more-filters data-action="open-result-filters" aria-label="Показать все фильтры" hidden>...</button></div>' : '') +
   '<p class="count" aria-live="polite">Найдено: <strong>' + resultCount() + '</strong></p>' +
   (resultRecords.length ? '<div class="' + (visual ? 'legacy-cards' : 'cards') + '">' +
     resultPageCards(visual ? visualCard : resultCard) + '</div>' : '<p class="empty-results">По заданным условиям ничего не найдено.</p>') +
   '</div>' + bottom(true);
}
const screens = {home, search, results, help};

function render() {
 const panelScroll = app.querySelector('.filter-panel')?.scrollTop || 0;
 const optionsScroll = new Map([...app.querySelectorAll('.ipc-options')].map(list => [list.id, list.scrollTop]));
 app.classList.toggle('apple-theme',currentTheme === 'apple');
 app.classList.toggle('v5-theme',currentTheme === 'v5');
 app.classList.toggle('dark-mode',darkMode);
 app.classList.toggle('subpage',state.screen!=='home');
 app.classList.toggle('has-filter-actions',state.screen==='search'&&state.filters);
 app.classList.toggle('has-pagination',state.screen==='results');
 app.innerHTML = screens[state.screen]();
 chipResizeObserver?.disconnect();
 const chips = app.querySelector('.chips');
 if (chips) {
   fitResultChips(chips);
   chipResizeObserver?.observe(chips);
 }
 const panel = app.querySelector('.filter-panel');
 if (panel) panel.scrollTop = panelScroll;
 app.querySelectorAll('.ipc-options').forEach(list => list.scrollTop = optionsScroll.get(list.id) || 0);
 document.getElementById('query')?.addEventListener('input', event => state.query = event.target.value);
 panel?.querySelectorAll('[data-filter]').forEach(input => {
   const value = state.filterValues[input.dataset.filter];
   if (value !== undefined) input.value = value;
 });
 updatePartialChecks();
}

function updatePartialChecks() {
 const allBrands = app.querySelector('[data-brand-all]');
 if (allBrands) allBrands.indeterminate = state.brandTypes.length > 0 && state.brandTypes.length < brandTypes.length;
 app.querySelectorAll('[data-class-group]').forEach(input => {
   const group = classifierGroups('nice').find(([key]) => key === input.dataset.classGroup);
   const selected = group[2].filter(([code]) => state.selectedClasses.includes(code)).length;
   input.indeterminate = selected > 0 && selected < group[2].length;
 });
}

function openCategory(category, preserveQuery = false) {
 state.category = category;
 if (!preserveQuery) {
   state.query = '';
   state.showSearchTabs = false;
   clearImage();
 }
 resetFilters();
 state.filters = false;
 state.screen = 'search';
 state.expanded = null;
 appliedFilters = filterSnapshot();
 if (preserveQuery) {
   if (!isVisualSearch()) clearImage();
   else if (state.imagePending) {
     state.requestId++;
     state.imagePending = false;
   }
   doSearch();
   app.querySelector('[data-search-category="' + category + '"]')?.focus({preventScroll:true});
 } else {
   render();
   scrollTo(0,0);
 }
}

function dateKey(year, month, day) {
 const result = Number(year + month + day);
 const date = new Date(0);
 date.setUTCFullYear(Number(year), Number(month) - 1, Number(day));
 return Number(year) > 0 && date.getUTCFullYear() === Number(year) && date.getUTCMonth() + 1 === Number(month) &&
   date.getUTCDate() === Number(day) ? result : null;
}

function enteredDate(value) {
 const match = value?.trim().match(/^(\d{2}) (\d{2}) (\d{4})$/);
 return match ? dateKey(match[3], match[2], match[1]) : null;
}

function documentDate(value) {
 const iso = value?.match(/\b(\d{4})[.-](\d{2})[.-](\d{2})$/);
 if (iso) return dateKey(iso[1], iso[2], iso[3]);
 const local = value?.match(/\b(\d{2})[.-](\d{2})[.-](\d{4})$/);
 return local ? dateKey(local[3], local[2], local[1]) : null;
}

function validateDates(from, to) {
 const {dateFrom, dateTo} = state.filterValues;
 if (!dateFrom?.trim() && !dateTo?.trim()) return true;
 let error = '';
 if (!from || (dateTo?.trim() && !to)) error = 'Введите полные даты в формате ДД ММ ГГГГ.';
 else if (to && from > to) error = 'Конец диапазона должен быть не раньше первой даты.';
 const feedback = app.querySelector('[data-date-error]');
 if (feedback) {
   feedback.textContent = error;
   feedback.hidden = !error;
 }
 if (error) app.querySelector('[data-filter="' + (from ? 'dateTo' : 'dateFrom') + '"]')?.focus();
 return !error;
}

function searchableFields(row, index, category) {
 const patent = category === 'patents';
 const visual = category === 'brands' || category === 'design';
 const visualRecord = visual ? visualFields(row, index, category) : null;
 const publication = patent ? row[1] : '';
 const application = visualRecord?.application ?? row[3];
 const registration = visualRecord?.registration ?? (patent ? '' : row[1]);
 const status = patent ? (globalThis.documentDetails?.patents?.[index]?.status || 'unknown') : '';
 const collection = patent && row[1].startsWith('RU ')
   ? (documentDate(publication) < 19940101 ? 'ru-before' : 'ru-after')
   : '';
 // The supplied local catalog has no per-record classification fields.
 const classes = patent ? ['F', 'F02'] : category === 'design' ? ['26', index === 3 ? '26-03' : '26-05'] :
   category === 'brands' && normalize(row[0]) === 'аленка' ? ['30'] : [];
 const brandType = category === 'brands' ? (index === 1 || index >= 5 ? 'Регистрация' : 'Заявка') : '';
 return {number:row[1], owner:row[2], publication, application, registration, status, collection, classes, brandType};
}

function matchesResultFilters(fields, from, to) {
 const {category, filterValues, selectedClasses, brandTypes} = state;
 for (const key of ['number','owner','application','registration','author','applicant']) {
   const term = normalize(filterValues[key]);
   if (term && !normalize(fields[key]).includes(term)) return false;
 }
 if (filterValues.collection?.length && !filterValues.collection.includes(fields.collection)) return false;
 if (filterValues.status?.length && !filterValues.status.includes(fields.status)) return false;
 if (selectedClasses.length && !selectedClasses.some(code => fields.classes.includes(code))) return false;
 if (category === 'brands' && !brandTypes.includes(fields.brandType)) return false;
 if (!from) return true;
 const dateKind = filterValues.dateKind || {patents:'publication', brands:'application'}[category] || 'registration';
 const date = documentDate(fields[dateKind]);
 return date !== null && date >= from && date <= (to || from);
}

function rankDemoResults(from, to) {
 const {category, image} = state;
 const imageDistances = isVisualSearch() ? image?.distances[category] : null;
 return data[category].map((row, index) => ({
   row, index,
   matchesFilters: matchesResultFilters(searchableFields(row, index, category), from, to),
   distance: imageDistances ? imageDistances[index] ?? 1 : 0
 })).sort((a, b) => Number(b.matchesFilters) - Number(a.matchesFilters) || a.distance - b.distance);
}

function doSearch() {
 if (state.imagePending) return;
 if (!state.category) {
   state.category = 'patents';
   resetFilters();
 }
 const from = enteredDate(state.filterValues.dateFrom);
 const to = enteredDate(state.filterValues.dateTo);
 const hasDateInput = state.filterValues.dateFrom?.trim() || state.filterValues.dateTo?.trim();
 if (hasDateInput && !state.filters && (!from || (state.filterValues.dateTo?.trim() && (!to || from > to)))) {
   state.screen = 'search';
   state.filters = true;
   render();
 }
 if (!validateDates(from, to)) return;
 resultRecords = rankDemoResults(from, to);
 appliedFilters = filterSnapshot();
 if (state.screen === 'home') state.showSearchTabs = true;
 state.screen = 'results';
 state.resultPage = 1;
 state.filters = false;
 state.pickerOpen = false;
 state.pickerQuery = '';
 state.patentPickers.clear();
 state.expanded = null;
 render();
 scrollTo(0,0);
}

function clearImage() {
 state.requestId++;
 state.image = null;
 state.imagePending = false;
 state.imageError = '';
}

function loadImage(source) {
 return new Promise((resolve, reject) => {
   const image = new Image();
   image.onload = () => resolve(image);
   image.onerror = reject;
   image.src = source;
 });
}

function imageSignature(image) {
 const canvas = document.createElement('canvas');
 canvas.width = canvas.height = 32;
 const context = canvas.getContext('2d', {willReadFrequently:true});
 context.fillStyle = '#fff';
 context.fillRect(0, 0, 32, 32);
 const scale = 32 / Math.max(image.naturalWidth, image.naturalHeight);
 const w = image.naturalWidth * scale;
 const h = image.naturalHeight * scale;
 context.drawImage(image, (32 - w) / 2, (32 - h) / 2, w, h);
 const pixels = context.getImageData(0, 0, 32, 32).data;
 const colors = [];
 for (let i = 0; i < pixels.length; i += 4) {
   colors.push(pixels[i], pixels[i + 1], pixels[i + 2]);
 }
 return imageSignatureFromColors(colors);
}

function imageSignatureFromColors(colors) {
 const edges = [];
 for (let i = 0; i < colors.length; i += 3) {
   if (i % 96 < 93) {
     edges.push(Math.abs(colors[i] - colors[i + 3]) + Math.abs(colors[i + 1] - colors[i + 4]) +
       Math.abs(colors[i + 2] - colors[i + 5]));
   }
 }
 return {colors, edges};
}

async function visualImageSignature(row) {
 if (location.protocol === 'file:') {
   const colors = Uint8Array.from(atob(globalThis.visualImageColors[row.at(-1)]), byte => byte.charCodeAt(0));
   return imageSignatureFromColors(colors);
 }
 return imageSignature(await loadImage(visualImage(row)));
}

function imageDistance(a, b) {
 const color = a.colors.reduce((sum, value, i) => sum + Math.abs(value - b.colors[i]), 0) / (a.colors.length * 255);
 const edge = a.edges.reduce((sum, value, i) => sum + Math.abs(value - b.edges[i]), 0);
 const edgeTotal = a.edges.reduce((sum, value, i) => sum + value + b.edges[i], 0);
 return color * 0.4 + (edgeTotal ? edge / edgeTotal : 0) * 0.6;
}

async function selectImage(file) {
 if (!file) return;
 state.imageError = '';
 const supported = /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name);
 if (!supported || file.size > 12 * 1024 * 1024) {
   state.imageError = 'Выберите изображение поддерживаемого формата размером до 12 МБ.';
   render();
   return;
 }
 const request = ++state.requestId;
 state.imagePending = true;
 const url = URL.createObjectURL(file);
 render();
 try {
   const image = await loadImage(url);
   const signature = imageSignature(image);
   const distances = {};
   for (const category of ['brands', 'design']) {
     distances[category] = await Promise.all(data[category].map(async row =>
       imageDistance(signature, await visualImageSignature(row))));
   }
   if (request !== state.requestId) return;
   const preview = document.createElement('canvas');
   const factor = Math.min(1, 160 / Math.max(image.naturalWidth, image.naturalHeight));
   preview.width = Math.max(1, Math.round(image.naturalWidth * factor));
   preview.height = Math.max(1, Math.round(image.naturalHeight * factor));
   preview.getContext('2d').drawImage(image, 0, 0, preview.width, preview.height);
   state.image = {preview:preview.toDataURL(), name:file.name, distances};
 } catch {
   if (request !== state.requestId) return;
   state.imageError = 'Не удалось прочитать изображение. Попробуйте другой файл.';
 } finally {
   URL.revokeObjectURL(url);
   if (request === state.requestId) {
     state.imagePending = false;
     if (!state.imageError && state.screen === 'results') doSearch();
     else render();
   }
 }
}

app.addEventListener('submit', event => {
 if (event.target.id !== 'search-form') return;
 event.preventDefault();
 doSearch();
});

app.addEventListener('input', event => {
 const input = event.target;
 if (input.matches('[data-class-search]')) {
   state.pickerQuery = input.value;
   app.querySelector('[data-class-options]').innerHTML = classifierOptions(categories[state.category].classifier);
   updatePartialChecks();
 }
 const key = input.dataset.filter;
 if (!key) return;
 if ((key === 'dateFrom' || key === 'dateTo') && /^\d{8}$/.test(input.value)) {
   input.value = input.value.replace(/^(\d{2})(\d{2})(\d{4})$/, '$1 $2 $3');
 }
 if (input.value) state.filterValues[key] = input.value;
 else delete state.filterValues[key];
 const dateError = app.querySelector('[data-date-error]');
 if (dateError && key.startsWith('date')) dateError.hidden = true;
 const apply = app.querySelector('.apply-filters');
 if (apply) apply.disabled = !filtersChanged();
});

app.addEventListener('change', event => {
 const input = event.target;
 if (input.id === 'image-file') {
   selectImage(input.files[0]);
   return;
 }
 if (input.matches('[data-brand-all]')) state.brandTypes = input.checked ? [...brandTypes] : [];
 else if (input.matches('[data-brand-type]')) {
   const type = input.dataset.brandType;
   state.brandTypes = input.checked ? [...state.brandTypes, type] : state.brandTypes.filter(value => value !== type);
 } else if (input.matches('[data-class-group]')) {
   const group = classifierGroups('nice').find(([key]) => key === input.dataset.classGroup);
   const codes = group[2].map(([code]) => code);
   state.selectedClasses = input.checked ? [...new Set([...state.selectedClasses, ...codes])] :
     state.selectedClasses.filter(code => !codes.includes(code));
 } else return;
 const key = input.dataset.brandType || input.dataset.classGroup;
 const attribute = input.matches('[data-brand-all]') ? 'data-brand-all' :
   input.matches('[data-brand-type]') ? 'data-brand-type' : 'data-class-group';
 render();
 app.querySelector(key ? '[' + attribute + '="' + key + '"]' : '[' + attribute + ']')?.focus({preventScroll:true});
});

app.addEventListener('click', event => {
 if (event.target.closest('a')) return;
 const result = event.target.closest('[data-result-card]');
 const button = event.target.closest('button') || result?.querySelector('.card-toggle');
 if (!button || button.disabled) return;
 const {cat, searchCategory, pageStep, classExpand, classCode, card, chip, action} = button.dataset;
 if (cat) return openCategory(cat);
 if (searchCategory && searchCategory !== state.category) return openCategory(searchCategory, true);
 if (pageStep) return changeResultPage(Number(pageStep));
 if (chip !== undefined) return removeResultChip(Number(chip));
 if (card !== undefined) {
   const index = Number(card);
   state.expanded = state.expanded === index ? null : index;
   render();
   return app.querySelector('[data-card="' + index + '"]')?.focus({preventScroll:true});
 }
 const {patentPicker, patentOption, patentFilterAction} = button.dataset;
 if (patentPicker) {
   if (state.patentPickers.has(patentPicker)) state.patentPickers.delete(patentPicker);
   else state.patentPickers.add(patentPicker);
   render();
   return app.querySelector(`[data-patent-picker="${patentPicker}"]`)?.focus({preventScroll:true});
 }
 if (patentOption || patentFilterAction) {
   const field = button.closest('[data-patent-filter]').dataset.patentFilter;
   let choices = [];
   if (patentFilterAction === 'all') choices = Object.keys(patentFilterChoices[field]);
   else if (patentOption) {
     const selected = state.filterValues[field] || [];
     choices = selected.includes(patentOption)
       ? selected.filter(option => option !== patentOption) : [...selected, patentOption];
   }
   setPatentChoices(field, choices);
   const selector = patentOption ? `[data-patent-option="${patentOption}"]` :
     `[data-patent-filter-action="${patentFilterAction}"]`;
   render();
   return app.querySelector(`[data-patent-filter="${field}"] ${selector}`)?.focus({preventScroll:true});
 }
 if (button.matches('[data-class-toggle]')) {
   state.pickerOpen = !state.pickerOpen;
   state.pickerQuery = '';
   render();
   return app.querySelector(state.pickerOpen ? '[data-class-search]' : '[data-class-toggle]')?.focus({preventScroll:true});
 }
 if (button.matches('[data-brand-toggle]')) {
   state.brandPickerOpen = !state.brandPickerOpen;
   render();
   return app.querySelector('[data-brand-toggle]')?.focus({preventScroll:true});
 }
 if (button.matches('[data-brand-clear]')) {
   state.brandTypes = [];
   render();
   return app.querySelector('[data-brand-clear]')?.focus({preventScroll:true});
 }
 if (classExpand || classCode || button.matches('[data-class-clear]')) {
   if (classExpand) state.pickerExpanded = state.pickerExpanded === classExpand ? null : classExpand;
   else if (classCode) {
     state.selectedClasses = state.selectedClasses.includes(classCode) ?
       state.selectedClasses.filter(code => code !== classCode) : [...state.selectedClasses, classCode];
   } else state.selectedClasses = [];
   const selector = classExpand ? '[data-class-expand="' + classExpand + '"]' :
     classCode ? '[data-class-code="' + classCode + '"]' : '[data-class-clear]';
   render();
   return app.querySelector(selector)?.focus({preventScroll:true});
 }
 switch (action) {
   case 'home':
   case 'menu':
     state.screen = 'home';
     state.category = null;
     state.query = '';
     state.showSearchTabs = false;
     clearImage();
     resetFilters();
     render();
     scrollTo(0,0);
     break;
   case 'toggle-filters':
     state.filters = !state.filters;
     render();
     break;
   case 'open-result-filters':
     appliedFilters = filterSnapshot();
     state.screen = 'search';
     state.filters = true;
     render();
     scrollTo(0,0);
     break;
   case 'reset': resetResultFilters(); break;
   case 'pick-image': app.querySelector('#image-file')?.click(); break;
   case 'clear-image':
     clearImage();
     if (state.screen === 'results') doSearch();
     else render();
     app.querySelector('[data-action="pick-image"]')?.focus({preventScroll:true});
     break;
   case 'fullscreen':
     if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
     else document.exitFullscreen?.();
     break;
   case 'share':
     navigator.clipboard?.writeText(categories[state.category].title + ': ' + state.query + ' — найдено: ' + resultCount())
       .then(() => alert('Краткая сводка результатов скопирована'));
     break;
   case 'help':
     state.screen = 'help';
     state.helpExpanded = false;
     render();
     scrollTo(0,0);
     app.querySelector('.hero h1')?.focus({preventScroll:true});
     break;
   case 'toggle-guide':
     state.helpExpanded = !state.helpExpanded;
     button.setAttribute('aria-expanded', state.helpExpanded);
     button.querySelector('span').textContent = state.helpExpanded ? '−' : '+';
     app.querySelector('#guide-objects').hidden = !state.helpExpanded;
     break;
   case 'platform':
     alert('В демо переход на внешнюю платформу не настроен.');
     break;
 }
});

render();
