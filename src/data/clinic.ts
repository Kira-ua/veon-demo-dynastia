// Facts only from veon/client.json (ids in comments) and the clinic's own texts on its current site.
export const clinic = {
  name: "Стоматологія Династія",
  city: "Львів",
  address: "вул. Плугова, 2", // B-F001
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%B2%D1%83%D0%BB.+%D0%9F%D0%BB%D1%83%D0%B3%D0%BE%D0%B2%D0%B0%2C+2%2C+%D0%9B%D1%8C%D0%B2%D1%96%D0%B2",
  email: "stomdynastia@gmail.com", // B-F008
  facebook: "https://www.facebook.com/stomdynastia/", // socials: confirmed
  // B-F008; the first one is the main number for every call button (U-R012 stays a client decision).
  phones: [
    { tel: "+380981747326", label: "+38 098 174 73 26" },
    { tel: "+380630715505", label: "+38 063 071 55 05" },
    { tel: "+380322945350", label: "+38 032 294 53 50" },
    { tel: "+380661160618", label: "+38 066 116 06 18" },
  ],
  // B-F007
  hours: [
    { days: "Пн–Чт", full: "Понеділок – четвер", time: "10:00–20:00", schema: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "20:00" },
    { days: "Пт", full: "П’ятниця", time: "10:00–18:00", schema: ["Friday"], opens: "10:00", closes: "18:00" },
    { days: "Сб, Нд", full: "Субота, неділя", time: "зачинено" },
  ],
} as const;

export const mainPhone = clinic.phones[0];

export type Service = { name: string; text: string };
export type Group = { id: string; title: string; line: string; direction: string; services: Service[] };

// B-F005: all 12 services, grouped by the patient's situation (concept.md §5, U-R004).
export const groups: Group[] = [
  {
    id: "first-tooth",
    title: "Перший зуб",
    line: "Лікуємо дітей, дорослих і дуже дорослих. Дбаємо про кожного члена сім’ї.",
    direction: "Сімейна стоматологія",
    services: [
      { name: "Для дітей", text: "Перший візит — невдовзі після появи першого зуба. Дитячі пломби, гігієна, адаптація." },
    ],
  },
  {
    id: "bite",
    title: "Прикус",
    line: "Рівні зуби і правильний прикус — це гарно і добре для здоров’я.",
    direction: "Ортодонтія",
    services: [
      { name: "Ортодонтія", text: "Виправлення прикусу: брекети, пластинки, елайнери." },
      { name: "Invisalign", text: "Прозорі капи для виправлення прикусу." },
    ],
  },
  {
    id: "treatment",
    title: "Біль і лікування",
    line: "Власний зуб завжди кращий, ніж штучний. Боремося за збереження кожного зуба.",
    direction: "Сімейна стоматологія та ендодонтія",
    services: [
      { name: "Догляд за зубами", text: "Комплексне обстеження і професійна гігієна." },
      { name: "Діагностика", text: "Рентген (ортопантомограма, радіовізіограф) та мікроскоп." },
      { name: "Пломбування і реставрація", text: "Захищаємо і відновлюємо пломбами пошкоджені зуби." },
      { name: "Ендодонтія", text: "Лікування каналів зубів із мікроскопом." },
      { name: "Пародонтологія", text: "Догляд за яснами." },
    ],
  },
  {
    id: "missing-tooth",
    title: "Відсутній зуб",
    line: "Відновлюємо коронками зруйновані зуби і фіксуємо нові, щоб добре жувати і гарно виглядати.",
    direction: "Ортопедія",
    services: [
      { name: "Ортопедія", text: "Коронки, протези." },
      { name: "Імпланти", text: "Заміна відсутнього зуба імплантом." },
    ],
  },
  {
    id: "aesthetics",
    title: "Естетика",
    line: "Коли зуби здорові, подбаємо і про те, як виглядає усмішка.",
    direction: "Естетика",
    services: [
      { name: "Вініри", text: "Керамічні вініри." },
      { name: "Відбілювання", text: "Професійне відбілювання зубів лампою." },
    ],
  },
];

export type Doctor = { slug: string; name: string; role: string; treats: string; alt: string };

// B-F006 (roles verbatim), «лікує» — the clinic's own lines from its home page.
export const doctors: Doctor[] = [
  { slug: "zavoiko", name: "Лідія Завойко", role: "Директор. Ортопед. PhD.", treats: "коронки, протези, реставрації", alt: "Лідія Завойко, ортопед" },
  { slug: "mirchuk", name: "Богдан Мірчук", role: "Професор ортодонтії. MD.", treats: "брекети, пластинки, елайнери", alt: "Богдан Мірчук, ортодонт" },
  { slug: "pavlyshyn", name: "Олена Павлишин", role: "Дитячий стоматолог", treats: "дитячі пломби, гігієна, адаптація", alt: "Олена Павлишин, дитячий стоматолог" },
  { slug: "horbachov", name: "Андрій Горбачов", role: "Ендодонт", treats: "лікування каналів зубів, реставрації, коронки, вініри", alt: "Андрій Горбачов, ендодонт" },
  { slug: "durbak", name: "Мар’яна Дурбак", role: "Пародонтолог", treats: "лікування пародонту, пародонтологічні операції, реставрації", alt: "Мар’яна Дурбак, пародонтолог" },
  { slug: "borsuk", name: "Галина Борсук", role: "Стоматолог-терапевт", treats: "реставрації, пломби дорослим і дітям, гігієна", alt: "Галина Борсук, стоматолог-терапевт" },
];

export const nav = [
  { href: "#services", label: "Послуги" },
  { href: "#children", label: "Дітям" },
  { href: "#doctors", label: "Лікарі" },
  { href: "#about", label: "Про клініку" },
  { href: "#contacts", label: "Контакти" },
];

export const FUTURE = "Розділ у розробці";
