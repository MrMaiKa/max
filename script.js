const categories={
 patents:{title:'Патенты',subtitle:'Изобретения и полезные модели',sample:'Двигатель',count:'2490',chips:['Действующий','Все страны','2025-н.в.'],classifier:'ipc'},
 brands:{title:'Бренды',subtitle:'Товарные знаки и логотипы',sample:'Аленка',count:'461',chips:['Действующий','Все массивы','2025-н.в.'],classifier:'nice'},
 design:{title:'Дизайны',subtitle:'Промышленные образцы',sample:'Светильник',count:'128',chips:['Действующий','Все страны','2025-н.в.'],classifier:'nice'},
 software:{title:'Софт',subtitle:'Программы для ЭВМ и базы данных',sample:'Система учета',count:'87',chips:['Действующий','Все страны','2025-н.в.'],classifier:'ipc'}
};
const patents=[
 ['Способ управления ДВС','RU 2288369 C2 · 2006.11.27','Открытое акционерное общество «АВТОВАЗ» (RU)','2004122937/06 · 2004.07.26',false],
 ['Способ пуска ДВС','RU 2290529 C1 · 2006.12.27','Людин Николай Александрович (RU)','2004122937/06 · 2004.07.26',true],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2677020 C2 · 15.01.2019','ФРИВЭЛЬ АБ (SE)','2017123456 · 2017.04.12',false],
 ['Двигатель внутреннего сгорания','RU 205168 U1 · 29.06.2021','Транспортейшн АйПи Холдингс, ЛЛС (US)','2020140789 · 2020.12.11',false],
 ['Двигатель внутреннего сгорания','RU 209540 U1 · 17.03.2022','Пауэрхаус Энджин Солюшнз Свитселенд АйПи Холдинг ГмбХ (CH)','2021116482 · 2021.06.03',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2705346 C1 · 06.11.2019','ТОЙОТА ДЗИДОСЯ КАБУСИКИ КАЙСЯ (JP)','2018137452 · 2018.10.22',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 85443 U1 · 10.08.2009','ГОУ ВПО Московский государственный университет леса (RU)','2009115863 · 2009.04.23',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2566092 C1 · 20.10.2015','ТОЙОТА ДЗИДОСЯ КАБУСИКИ КАЙСЯ (JP)','2014107922 · 2014.03.03',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 136095 U1 · 27.12.2013','Брусин Леонид Давидович (RU)','2013126826 · 2013.06.10',false],
 ['ДВИГАТЕЛЬ ВНУТРЕННЕГО СГОРАНИЯ','RU 2396449 C1 · 10.08.2010','ТОЙОТА ДЗИДОСЯ КАБУСИКИ КАЙСЯ (JP)','2009100929 · 2009.01.13',false]
];
const brands=[
 ['АЛЕНКА','2025747941 · 06.05.2025','Калашников Дмитрий Вениаминович','АЛЕНКА'],
 ['Без названия','97717681 · 20.11.1997','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР',''],
 ['АЛЁНКА','2025815174 · 14.10.2025','Акционерное общество Ассоциация делового сотрудничества МИР','АЛЁНКА'],
 ['АЛЁНКА','2024827194 · 06.11.2024','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','АЛЁНКА'],
 ['АЛЁНКА','2025734001 · 21.04.2025','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','Алёнка'],
 ['АЛЁНКА','2023806714 · 02.11.2023','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','Алёнка'],
 ['АЛЁНКА','2023743167 · 22.05.2023','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','АЛЁНКА'],
 ['АЛЁНКА','2022753336 · 04.08.2022','Закрытое акционерное общество Ассоциация делового сотрудничества ветеранов Афганистана МИР','АЛЁНКА'],
 ['АЛЁНКА','2018728473 · 06.07.2018','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','Алёнка'],
 ['АЛЁНКА','2017745881 · 13.11.2017','Публичное акционерное общество Московская кондитерская фабрика Красный Октябрь','АЛЁНКА']
];
const design=[
 ['Настольный светильник','RU 133514 S · 2025.03.14','ООО «Линия света» (RU)','СВЕТ'],['Корпус светильника','RU 132890 S · 2024.12.05','Петрова Анна Сергеевна (RU)','ФОРМА'],['Подвесной светильник','RU 131745 S · 2024.09.18','ООО «Атмосфера» (RU)','СВЕТ'],['Уличный светильник','RU 129318 S · 2023.11.21','АО «Городской дизайн» (RU)','ЛУЧ'],['Светильник декоративный','RU 128730 S · 2023.07.07','Иванов Михаил Андреевич (RU)','ЛИНИЯ'],['Светильник потолочный','RU 127520 S · 2023.03.14','ООО «Архитектура света» (RU)','ФОРМА'],['Бра настенное','RU 126841 S · 2022.10.10','Соколова Мария Игоревна (RU)','ЛУЧ'],['Светильник модульный','RU 125714 S · 2022.05.04','АО «Световые системы» (RU)','МОДУЛЬ'],['Лампа настольная','RU 124615 S · 2021.12.12','ООО «Предмет» (RU)','ЛИНИЯ'],['Светильник переносной','RU 123608 S · 2021.08.20','Кузнецов Олег Павлович (RU)','СВЕТ']
];
const software=[
 ['Система учета интеллектуальной собственности','RU 2025660441 · 2025.05.20','ООО «Цифровые решения» (RU)','2025612843 · 2025.04.18',true],['Программа управления документами','RU 2025660132 · 2025.04.11','АО «ТехноСофт» (RU)','2025611102 · 2025.03.01',true],['Платформа аналитики данных','RU 2025660017 · 2025.02.28','ООО «Аналитика» (RU)','2025610031 · 2025.01.15',true],['Модуль электронного архива','RU 2024687529 · 2024.11.26','Иванов Павел Алексеевич (RU)','2024682456 · 2024.10.04',true],['Программа автоматизации производства','RU 2024683106 · 2024.09.17','АО «Промсистемы» (RU)','2024680402 · 2024.08.02',true],['База данных технических решений','RU 2024629715 · 2024.08.12','ООО «Датасфера» (RU)','2024624217 · 2024.07.03',true],['Программный комплекс мониторинга','RU 2024681790 · 2024.06.25','ООО «Монитор» (RU)','2024680004 · 2024.05.20',true],['Система обработки изображений','RU 2023689241 · 2023.12.18','АО «Визуальные технологии» (RU)','2023685207 · 2023.11.06',true],['Программа планирования задач','RU 2023684105 · 2023.08.24','Петрова Елена Викторовна (RU)','2023680254 · 2023.07.11',true],['База данных исследовательских проектов','RU 2023627409 · 2023.05.15','ФГБОУ ВО «Технический университет» (RU)','2023623115 · 2023.04.03',true]
];
const data={patents,brands,design,software};
const statusLabels={active:'Действует',expired:'Прекратил действие',unknown:'Нет данных',soon:'Скоро прекратит действие',possible:'Возможно прекратит действие'};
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
const resultPageCount = 3;
const patentExtraFields = ['Автор','Патентообладатель','Заявитель','Поисковые массивы','Правовой статус'];
const state={screen:'home',category:null,query:'',filters:false,expanded:null,filterValues:{},chips:[],ipcOpen:false,ipcExpanded:null,ipcSelected:'',niceOpen:false,niceExpanded:null,niceSelected:[],resultPage:1};
let appliedFilters = filterSnapshot();

function filterSnapshot() {
 const values = Object.entries(state.filterValues).filter(([, value]) => value !== '' && value !== false).sort(([a], [b]) => a.localeCompare(b));
 return JSON.stringify([values, state.ipcSelected, state.niceSelected]);
}

function filtersChanged() {
 return filterSnapshot() !== appliedFilters;
}
function resetResultFilters() {
 state.chips = [];
 state.filterValues = {};
 state.ipcSelected = '';
 state.niceSelected = [];
 appliedFilters = filterSnapshot();
 render();
 app.querySelector('.filter-clear')?.focus({preventScroll:true});
}
function patentFilterChips() {
 const fields = [
   ['number', 'Номер документа'],
   ['date', 'Дата публикации от'],
   ...patentExtraFields.map((label, index) => [`extra${index}`, label])
 ];
 return fields.flatMap(([field, label]) => {
   const value = state.filterValues[field]?.trim();
   if (!value) return [];
   const displayValue = field === 'date' ? value.split('-').reverse().join('.') : value;
   return [{label: `${label}: ${displayValue}`, field}];
 });
}

function removeResultChip(index) {
 const [chip] = state.chips.splice(index, 1);
 if (!chip) return;
 if (chip.field) delete state.filterValues[chip.field];
 if (chip.ipc) state.ipcSelected = '';
 if (chip.nice) state.niceSelected = state.niceSelected.filter(code => code !== chip.nice);
 render();
}
const app=document.getElementById('app');
const chipResizeObserver = typeof ResizeObserver === 'function'
 ? new ResizeObserver(entries => {
   for (const {target} of entries) fitResultChips(target);
 })
 : null;
const themes = ['classic', 'apple', 'v5'];
let currentTheme = 'v5';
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
function hero(cat){const c=categories[cat];return `<section class="hero">${headerWave()}<div class="hero-copy"><h1>${c.title}</h1><p>${c.subtitle}</p></div>${themeCrest()}</section>`}
function searchbox(placeholder){return `<form class="searchbox" id="search-form"><span class="glass" aria-hidden="true"></span><input id="query" value="${safe(state.query)}" placeholder="${placeholder}" autocomplete="off" aria-label="Поисковый запрос"><button class="go" type="submit" aria-label="Искать">→</button></form>`}
function bottom(results=false) {
 if (results) {
   const page = state.resultPage;
   const last = resultPageCount;
   return `<div class="bottom paged-bottom">
     <nav class="page-controls" aria-label="Страница ${page} из ${last}">
       <button class="primary" type="button" data-page-step="-1" ${page === 1 ? 'disabled' : ''}>Назад</button>
       <button class="primary" type="button" data-page-step="1" ${page === last ? 'disabled' : ''}>Вперёд</button>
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
 const rows = data[state.category];
 const offset = (state.resultPage - 1) * resultsPerPage;
 return Array.from({length: resultsPerPage}, (_, position) => {
   const index = (position + state.resultPage - 1) % rows.length;
   return renderCard(rows[index], index, offset + position + 1);
 }).join('');
}

function changeResultPage(step) {
 if (state.screen !== 'results') return;
 const page = state.resultPage + step;
 if (page < 1 || page > resultPageCount) return;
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
function ipcLabel(code){if(!code)return 'Не выбран';for(const section of ipcSections){if(section.code===code)return `Раздел ${code} — ${section.name}`;const found=section.classes.find(item=>item[0]===code);if(found)return `${code} — ${found[1]}`}return code}
function ipcSelector(){const selected=state.ipcSelected;return `<div class="field ipc-field"><span>Класс классификатора (МПК)</span><div class="ipc-picker"><button class="ipc-trigger" type="button" data-ipc-toggle aria-expanded="${state.ipcOpen}" aria-controls="ipc-options"><span>${safe(ipcLabel(selected))}</span><span class="ipc-caret" aria-hidden="true">${state.ipcOpen?'⌃':'⌄'}</span></button>${state.ipcOpen?`<div class="ipc-options" id="ipc-options"><button class="ipc-none ${selected?'':'selected'}" type="button" data-ipc-select="" aria-pressed="${!selected}">Не выбран</button>${ipcSections.map(section=>`<div class="ipc-section"><div class="ipc-row"><button class="ipc-expand" type="button" data-ipc-expand="${section.code}" aria-expanded="${state.ipcExpanded===section.code}" aria-label="${state.ipcExpanded===section.code?'Свернуть':'Раскрыть'} раздел ${section.code}">${state.ipcExpanded===section.code?'−':'+'}</button><button class="ipc-choice ${selected===section.code?'selected':''}" type="button" data-ipc-select="${section.code}" aria-pressed="${selected===section.code}"><strong>${section.code}</strong><span>Раздел ${section.code} - ${section.name}</span></button></div>${state.ipcExpanded===section.code?`<div class="ipc-children">${section.classes.map(([code,label])=>`<button class="ipc-class ${selected===code?'selected':''}" type="button" data-ipc-select="${code}" aria-pressed="${selected===code}"><strong>${code}</strong><span>${label}</span></button>`).join('')}</div>`:''}</div>`).join('')}</div>`:''}</div></div>`}
function niceSelector(){const summary=state.niceSelected.length?`Классы: ${state.niceSelected.join(', ')}`:'Не выбрано';const group=(key,title,range,items)=>`<div class="nice-group"><button class="nice-group-toggle" type="button" data-nice-expand="${key}" aria-expanded="${state.niceExpanded===key}"><span class="nice-plus">${state.niceExpanded===key?'−':'+'}</span><strong>${title}</strong><small>${range}</small></button>${state.niceExpanded===key?`<div class="nice-items">${items.map(([code,label])=>`<button class="ipc-class nice-item ${state.niceSelected.includes(code)?'selected':''}" type="button" data-nice-select="${code}" aria-pressed="${state.niceSelected.includes(code)}"><strong>${code}</strong><span>${safe(label)}</span></button>`).join('')}</div>`:''}</div>`;return `<div class="field ipc-field nice-field"><span>Классы МКТУ</span><small class="nice-note">МКТУ13-2026 · товары 01–34, услуги 35–45</small><div class="ipc-picker"><button class="ipc-trigger" type="button" data-nice-toggle aria-expanded="${state.niceOpen}" aria-controls="nice-options"><span>${safe(summary)}</span><span class="ipc-caret" aria-hidden="true">${state.niceOpen?'⌃':'⌄'}</span></button>${state.niceOpen?`<div class="ipc-options nice-options" id="nice-options">${group('goods','Товары','Классы 01–34',niceClasses.slice(0,34))}${group('services','Услуги','Классы 35–45',niceClasses.slice(34))}<div class="nice-actions"><button type="button" data-nice-clear>Сбросить выбор</button><button type="button" data-nice-done>Готово</button></div></div>`:''}</div></div>`}
function filterFields(cat){
 const usesNice = categories[cat].classifier === 'nice';
 const extra = usesNice
   ? ['Номер заявки','Номер регистрации','Тип знака','nice','Дата подачи с','Дата подачи по','Заявитель','Дата регистрации с','Дата регистрации по']
   : patentExtraFields;
 const classifier = usesNice ? '' : ipcSelector();
 const extraFields=extra.map((x,i)=>x==='nice'?niceSelector():`<label class="field"><span>${x}:</span><input data-filter="extra${i}" ${x.includes('Дата')?'type="date"':'placeholder="Введите значение..."'}></label>`).join('');
 return `<div class="filter-panel"><label class="field"><span>Номер документа:</span><input data-filter="number" placeholder="Введите номер..."></label><label class="field"><span>Дата публикации от:</span><input data-filter="date" type="date"></label>${classifier}${extraFields}</div>`;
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
function home(){const appleTheme = currentTheme === 'apple';return `${header()}<div class="home-content"><section class="home-hero">${headerWave()}<h1>Найти объект<br>интеллектуальной<br>собственности</h1>${themeCrest(true)}</section><p class="home-intro">Изобретения, полезные модели, товарные знаки, промышленные образцы, программы для ЭВМ, базы данных и интегральные схемы.</p>${searchbox('Найти по названию или номеру')}<div class="home-tiles"><button class="tile patents" data-cat="patents">${tileIcon('patents')}<span class="tile-copy"><strong>Патенты</strong><small>Изобретения и <br>полезные модели</small></span></button><button class="tile brands" data-cat="brands"><span class="tile-copy"><strong>Бренды</strong><small>Товарные знаки, <br>логотипы и наименования</small></span>${tileIcon('brands')}</button><button class="tile design" data-cat="design">${tileIcon('design')}<span class="tile-copy"><strong>Дизайны</strong><small>Промышленные <br>образцы</small></span></button><button class="tile software" data-cat="software"><span class="tile-copy"><strong>Софт</strong><small>Программы для ЭВМ, базы <br>данных и топологии</small></span>${tileIcon('software')}</button></div><div class="home-actions"><button class="home-help" data-action="help">${appleTheme?guideIcon():'<span>?</span>'}Как искать ?</button><div class="home-action-gap" aria-hidden="true"></div><div class="home-action-row"><button data-action="platform">Перейти на Платформу<span>↗</span></button><button data-action="menu">В меню</button></div></div></div>`}
function search(){return `${header()}${hero(state.category)}<div class="page">${searchbox('Введите запрос ...')}<button class="filter-toggle" data-action="toggle-filters" aria-expanded="${state.filters}"><span class="chevron" aria-hidden="true"></span><span class="filter-label">Фильтры</span></button>${state.filters?filterFields(state.category):'<div class="idle-art"></div>'}</div>${bottom()}`}
function resultCard(row,i,number){
 const cat=state.category,expanded=state.expanded===i,info=globalThis.documentDetails?.[cat]?.[i];
 const status=info?.status||'unknown';
 const statusBadge = expanded ? `<span class="status-badge ${status}">${statusLabels[status]}</span>` : '';
 return `<article class="card" data-card="${i}" tabindex="0" role="button" aria-expanded="${expanded}"><div class="card-title"><span>${number}. ${safe(row[0])}</span><span class="status-dot ${status}" aria-hidden="true"></span></div><div class="card-body">${statusBadge}<p>${safe(row[1])}</p><p>${cat==='software'?'Правообладатель':'Патентообладатель'}: ${safe(row[2])}</p><p>Заявка: ${safe(row[3])}</p>${expanded?`<div class="detail doc-abstract"><strong>Реферат</strong><p>${safe(info?.abstract||'Описание отсутствует.')}</p></div>`:''}</div></article>`;
}
function logoSvg(i){const text=i===0?'АЛЕНКА':i===1?'':i===4||i===5||i===8?'Алёнка':'АЛЁНКА';const color=i===0?'#171717':i===1?'#777':i===4||i===5||i===8?'#a32622':'#e21b23';const style=i===4||i===5||i===8?'italic':'normal';const body=i===1?'<circle cx="48" cy="24" r="18" fill="none" stroke="#777" stroke-width="4"/><path d="M34 38L62 10" stroke="#777" stroke-width="4"/>':`<text x="3" y="33" font-family="Georgia,serif" font-size="${i===0?22:21}" font-style="${style}" font-weight="${i===0?400:700}" fill="${color}">${text}</text>`;return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="116" height="48" viewBox="0 0 116 48">${body}</svg>`)}`}
function brandResultCard(row,i,number){const expanded=state.expanded===i;return `<article class="legacy-card ${expanded?'opened':''}" data-card="${i}" tabindex="0" role="button" aria-expanded="${expanded}" aria-label="${safe(row[0])}"><div class="legacy-card-heading"><span>${number}. ${safe(row[0])}</span><span class="external-icon">↗</span></div><img class="legacy-logo" src="${logoSvg(i)}" alt="Изображение товарного знака ${safe(row[0])}">${expanded?'':`<div class="legacy-card-meta"><span>${i===1||i>=5?'Регистрация':'Заявка'}</span><p>Заявка ${safe(row[1])}</p>${i===1||i>=5?'<p>Регистрация '+(i===1?'176967 · 08.07.1999':i===5?'1133404 · 18.07.2025':i===8?'738661 · 11.12.2019':'—')+'</p>':''}<p>Правообладатель: ${safe(row[2])}</p></div>`}</article>`}
function designSvg(i){const color=['#4779c7','#384d69','#9b6b55','#557c84'][i%4];const shade=['#dce9fa','#e7e9ef','#f0e2d9','#dceeea'][i%4];const shape=i%3===0?'<path d="M34 12 Q58 1 82 12 L73 26 H43 Z"/><path d="M58 26 V42 M40 43 H76"/>':i%3===1?'<rect x="41" y="7" width="34" height="27" rx="8"/><path d="M58 34 V43 M38 43 H78"/>':'<path d="M35 10 H81 L71 30 H45 Z"/><path d="M58 30 V42 M39 43 H77"/>';return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="116" height="48" viewBox="0 0 116 48"><rect width="116" height="48" rx="8" fill="${shade}"/><g fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${shape}</g></svg>`)}`}
function designResultCard(row,i,number){const expanded=state.expanded===i;return `<article class="legacy-card ${expanded?'opened':''}" data-card="${i}" tabindex="0" role="button" aria-expanded="${expanded}" aria-label="${safe(row[0])}"><div class="legacy-card-heading"><span>${number}. ${safe(row[0])}</span><span class="external-icon">↗</span></div><img class="legacy-logo" src="${designSvg(i)}" alt="Изображение промышленного образца ${safe(row[0])}">${expanded?'':`<div class="legacy-card-meta"><span>Промышленный образец</span><p>${safe(row[1])}</p><p>Правообладатель: ${safe(row[2])}</p><p>Заявка: ${safe(row[3])}</p></div>`}</article>`}
function results(){const c=categories[state.category],isBrand=state.category==='brands',isDesign=state.category==='design',isVisual=isBrand||isDesign;return `${header()}${hero(state.category)}<div class="page ${isVisual?'visual-results':''}">${searchbox('Введите запрос ...')}<div class="result-filter-group"><button class="filter-toggle" data-action="open-result-filters"><span class="filter-icon" aria-hidden="true">☷</span><span class="filter-label">Фильтры</span></button><button class="filter-clear" type="button" data-action="reset" aria-label="Сбросить фильтры" title="Сбросить фильтры"></button></div><div class="chips">${state.chips.map(({label},i)=>`<button class="chip" type="button" data-chip="${i}" title="${safe(label)}">${safe(label)} &nbsp;×</button>`).join('')}<button class="chip more-filters" type="button" data-more-filters data-action="open-result-filters" aria-label="Показать все фильтры" hidden>...</button></div><div class="count">Найдено: <strong>${c.count}</strong> документов</div>${isVisual?'':'<p class="demo-note">Статусы и рефераты вымышлены для демонстрации.</p>'}<div class="${isVisual?'legacy-cards':'cards'}">${resultPageCards(isBrand?brandResultCard:isDesign?designResultCard:resultCard)}</div></div>${bottom(true)}`}
function render() {
 const panelScroll = app.querySelector('.filter-panel')?.scrollTop || 0;
 const optionsScroll = app.querySelector('.ipc-options')?.scrollTop || 0;
 app.classList.toggle('apple-theme',currentTheme === 'apple');
 app.classList.toggle('v5-theme',currentTheme === 'v5');
 app.classList.toggle('dark-mode',darkMode);
 app.classList.toggle('subpage',state.screen!=='home');
 app.classList.toggle('has-filter-actions',state.screen==='search'&&state.filters);
 app.classList.toggle('has-pagination',state.screen==='results');
 app.innerHTML=state.screen==='home'?home():state.screen==='search'?search():results();
 chipResizeObserver?.disconnect();
 const chips = app.querySelector('.chips');
 if (chips) {
   fitResultChips(chips);
   chipResizeObserver?.observe(chips);
 }
 const panel = app.querySelector('.filter-panel');
 const options = app.querySelector('.ipc-options');
 if (panel) panel.scrollTop = panelScroll;
 if (options) options.scrollTop = optionsScroll;
 document.getElementById('query')?.addEventListener('input', event => state.query = event.target.value);
 const apply = app.querySelector('.apply-filters');
 panel?.querySelectorAll('[data-filter]').forEach(input => {
   const key = input.dataset.filter;
   const isCheckbox = input.type === 'checkbox';
   if (isCheckbox) input.checked = !!state.filterValues[key];
   else input.value = state.filterValues[key] || '';
   input.addEventListener(isCheckbox ? 'change' : 'input', () => {
     state.filterValues[key] = isCheckbox ? input.checked : input.value;
     if (apply) apply.disabled = !filtersChanged();
   });
 });
}
function openCategory(cat){state.category=cat;state.query='';state.filters=false;state.filterValues={};state.ipcOpen=false;state.ipcExpanded=null;state.ipcSelected='';state.niceOpen=false;state.niceExpanded=null;state.niceSelected=[];appliedFilters=filterSnapshot();state.screen='search';state.expanded=null;render();scrollTo(0,0)}
function doSearch() {
 if (!state.category) state.category = 'patents';
 const category = categories[state.category];
 if (!state.query.trim()) state.query = category.sample;
 appliedFilters = filterSnapshot();
 state.screen = 'results';
 state.resultPage = 1;
 state.filters = false;
 state.ipcOpen = false;
 state.niceOpen = false;
 state.expanded = null;
 state.chips = category.chips.map(label => ({label}));
 if (category.classifier === 'ipc' && state.ipcSelected) state.chips.push({label:`МПК ${state.ipcSelected}`, ipc:true});
 if (category.classifier === 'nice') state.chips.push(...state.niceSelected.map(code => ({label:`МКТУ ${code}`, nice:code})));
 if (state.category === 'patents') state.chips.push(...patentFilterChips());
 render();
 scrollTo(0,0);
}
app.addEventListener('submit',e=>{if(e.target.id==='search-form'){e.preventDefault();doSearch()}});
app.addEventListener('click', event => {
 const button = event.target.closest('[data-page-step]');
 if (button && !button.disabled) changeResultPage(Number(button.dataset.pageStep));
});
app.addEventListener('click',e=>{const cat=e.target.closest('[data-cat]');if(cat){openCategory(cat.dataset.cat);return}const ipcToggle=e.target.closest('[data-ipc-toggle]');if(ipcToggle){state.ipcOpen=!state.ipcOpen;render();app.querySelector('[data-ipc-toggle]')?.focus();return}const ipcExpand=e.target.closest('[data-ipc-expand]');if(ipcExpand){const code=ipcExpand.dataset.ipcExpand;state.ipcExpanded=state.ipcExpanded===code?null:code;render();app.querySelector(`[data-ipc-expand="${code}"]`)?.focus();return}const ipcChoice=e.target.closest('[data-ipc-select]');if(ipcChoice){state.ipcSelected=ipcChoice.dataset.ipcSelect;state.ipcOpen=false;render();app.querySelector('[data-ipc-toggle]')?.focus();return}const niceToggle=e.target.closest('[data-nice-toggle]');if(niceToggle){state.niceOpen=!state.niceOpen;render();app.querySelector('[data-nice-toggle]')?.focus();return}const niceExpand=e.target.closest('[data-nice-expand]');if(niceExpand){const key=niceExpand.dataset.niceExpand;state.niceExpanded=state.niceExpanded===key?null:key;render();app.querySelector(`[data-nice-expand="${key}"]`)?.focus();return}const niceChoice=e.target.closest('[data-nice-select]');if(niceChoice){const code=niceChoice.dataset.niceSelect;state.niceSelected=state.niceSelected.includes(code)?state.niceSelected.filter(item=>item!==code):[...state.niceSelected,code].sort();render();app.querySelector(`[data-nice-select="${code}"]`)?.focus();return}if(e.target.closest('[data-nice-clear]')){state.niceSelected=[];render();app.querySelector('[data-nice-clear]')?.focus();return}if(e.target.closest('[data-nice-done]')){state.niceOpen=false;render();app.querySelector('[data-nice-toggle]')?.focus();return}const card=e.target.closest('[data-card]');if(card){const n=Number(card.dataset.card);state.expanded=state.expanded===n?null:n;render();return}const chip=e.target.closest('[data-chip]');if(chip){removeResultChip(Number(chip.dataset.chip));return}const a=e.target.closest('[data-action]')?.dataset.action;if(!a)return;if(a==='home'||a==='menu'){state.screen='home';state.category=null;state.query='';render();scrollTo(0,0)}else if(a==='toggle-filters'){state.filters=!state.filters;render()}else if(a==='open-result-filters'){appliedFilters=filterSnapshot();state.screen='search';state.filters=true;render();scrollTo(0,0)}else if(a==='reset'){resetResultFilters()}else if(a==='fullscreen'){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()}else if(a==='share'){navigator.clipboard?.writeText(`${categories[state.category].title}: ${state.query} — ${categories[state.category].count} документов`);alert('Краткая сводка результатов скопирована')}else if(a==='help'){alert('Выберите категорию, введите название или номер и нажмите стрелку. Для уточнения запроса откройте фильтры.')}else if(a==='platform'){alert('В демо переход на внешнюю платформу не настроен.')}});
app.addEventListener('keydown',e=>{const card=e.target.closest('[data-card]');if(card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card.click()}});
render();
