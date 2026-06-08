// Replace with a number like "995555123456" to send bookings directly to one WhatsApp account.
const WHATSAPP_NUMBER = "995595267676";

const bookingForm = document.querySelector("#bookingForm");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxClose = document.querySelector(".lightbox-close");
const languageButtons = document.querySelectorAll(".language-button");

const translations = {
  ka: {
    pageTitle: "Cottages in Anaklia | კოტეჯები ანაკლიაში",
    pageDescription: "მყუდრო კოტეჯები ანაკლიაში, ზღვასთან ახლოს. დაჯავშნე WhatsApp-ზე და მოემზადე 2026 წლის დაუვიწყარი ზაფხულისთვის.",
    mainNavLabel: "მთავარი ნავიგაცია",
    languageLabel: "ენის არჩევა",
    menuToggleLabel: "მენიუს გახსნა",
    lightboxLabel: "ფოტოს გადიდება",
    closeLabel: "დახურვა",
    navComfort: "გარემო",
    navGallery: "ფოტოები",
    navBooking: "დაჯავშნა",
    season: "16 ივნისიდან",
    heroTitle: "კოტეჯები ანაკლიაში",
    heroCopy: "ზღვასთან ახლოს, მშვიდ და მწვანე გარემოში გელოდებათ მყუდრო კოტეჯები მეგობრებთან ერთად დასასვენებლად და 2026 წლის ყველაზე ცხელი ზაფხულის შესახვედრად.",
    heroBook: "დაჯავშნა WhatsApp-ზე",
    heroGallery: "ფოტოების ნახვა",
    introLabel: "ჯავშნები უკვე დაწყებულია",
    introTitle: "მოემზადეთ დაუვიწყარი ზაფხულისთვის",
    introCopy: "ჩვენი კოტეჯები მზად არის თქვენი მასპინძლობისთვის: სუფთა ჰაერი, კომფორტი, უსაფრთხო ეზო და საღამოები მუსიკით განთიადამდე.",
    featuresLabel: "რას დაგახვედრებთ",
    featuresTitle: "ზღვასთან ახლოს, მშვიდად და კომფორტულად",
    featuresCopy: "ყველაფერი ერთ სივრცეშია თავმოყრილი: 7 კოტეჯი, თითოეულში 2 ოთახი, მწვანე ეზო, დასასვენებელი კუთხეები, ზღვის სიახლოვე და საღამოს სასიამოვნო განწყობა.",
    statsLabel: "კოტეჯების რაოდენობა",
    statsText: "კოტეჯი, თითოეულში 2 ოთახი",
    featureOneTitle: "მყუდრო გარემო",
    featureOneCopy: "ხის კოტეჯები, მწვანე ეზო და სივრცე დასვენებისთვის.",
    featureTwoTitle: "ზღვასთან ახლოს",
    featureTwoCopy: "სანაპიროსთან ახლოს გაღვიძება და ზაფხულის დღეების მარტივად დაგეგმვა.",
    featureThreeTitle: "კომფორტი და უსაფრთხოება",
    featureThreeCopy: "ყველაფერი, რაც მშვიდი დასვენებისთვის და მეგობრებთან დროის გასატარებლად გჭირდებათ.",
    featureFourTitle: "ღამის განწყობა",
    featureFourCopy: "მუსიკა, ცეკვა და თბილი საზაფხულო საღამოები განთიადამდე.",
    galleryLabel: "ფოტოები",
    galleryTitle: "ნახეთ სივრცე დაჯავშნამდე",
    bookingLabel: "WhatsApp ჯავშანი",
    bookingTitle: "დაჯავშნე წინასწარ შენთვის და მეგობრებისთვის",
    bookingCopy: "შეავსე მოკლე ფორმა, აირჩიე სასურველი კოტეჯი და WhatsApp-ში გამზადებული შეტყობინება გაიხსნება. ჯავშნის მიღება უკვე დაწყებულია.",
    bookingPointOne: "სულ გვაქვს 7 კოტეჯი",
    bookingPointRooms: "თითოეულ კოტეჯში არის 2 ოთახი",
    bookingPointCapacity: "4 ოთახი გათვლილია 3 ადამიანზე, 3 ოთახი - 2 ადამიანზე",
    bookingPointTwo: "მდებარეობა - ანაკლია, საუკეთესო ლოკაცია",
    bookingPointThree: "ხელმისაწვდომია 16 ივნისიდან",
    bookingPointFour: "იდეალურია მეგობრებთან ერთად დასვენებისთვის",
    nameLabel: "სახელი",
    namePlaceholder: "თქვენი სახელი",
    cottageLabel: "რომელი კოტეჯის დაჯავშნა გსურთ?",
    checkInLabel: "ჩამოსვლა",
    checkOutLabel: "გასვლა",
    guestCountLabel: "სტუმრების რაოდენობა",
    noteLabel: "დამატებითი სურვილი",
    notePlaceholder: "მაგ. გვაინტერესებს ფასი 3 ღამეზე",
    submitButton: "WhatsApp-ზე გაგზავნა",
    footerBooking: "დაჯავშნა WhatsApp-ზე",
    anyCottage: "ნებისმიერი თავისუფალი კოტეჯი",
    cottage: "კოტეჯი",
    upToTwoGuests: "2 ადამიანზე",
    upToThreeGuests: "3 ადამიანზე",
    capacityHintDefault: "4 ოთახი გათვლილია 3 ადამიანზე, 3 ოთახი - 2 ადამიანზე.",
    capacityHintTwo: "არჩეული კოტეჯი გათვლილია 2 ადამიანზე.",
    capacityHintThree: "არჩეული კოტეჯი გათვლილია 3 ადამიანზე.",
    notSpecified: "არ არის მითითებული",
    guestFallback: "სტუმარი",
    noteFallback: "დამატებითი სურვილი არ არის მითითებული",
    messageIntro: "გამარჯობა, მინდა კოტეჯის დაჯავშნა ანაკლიაში.",
    messageName: "სახელი",
    messageCottage: "სასურველი კოტეჯი",
    messageCheckIn: "ჩამოსვლა",
    messageCheckOut: "გასვლა",
    messageGuests: "სტუმრების რაოდენობა",
    messageNote: "დამატებითი სურვილი",
  },
  en: {
    pageTitle: "Cottages in Anaklia | Cottages by the Sea",
    pageDescription: "Cozy cottages in Anaklia near the sea. Book on WhatsApp and get ready for an unforgettable summer 2026.",
    mainNavLabel: "Main navigation",
    languageLabel: "Choose language",
    menuToggleLabel: "Open menu",
    lightboxLabel: "Enlarged photo",
    closeLabel: "Close",
    navComfort: "Amenities",
    navGallery: "Photos",
    navBooking: "Booking",
    season: "From June 16",
    heroTitle: "Cottages in Anaklia",
    heroCopy: "Cozy cottages near the sea, in a peaceful green setting, are waiting for you and your friends for an unforgettable summer 2026.",
    heroBook: "Book on WhatsApp",
    heroGallery: "View Photos",
    introLabel: "Bookings are open",
    introTitle: "Get ready for an unforgettable summer",
    introCopy: "Our cottages are ready to welcome you with fresh air, comfort, a safe yard, and summer nights with music until sunrise.",
    featuresLabel: "What to expect",
    featuresTitle: "Close to the sea, calm and comfortable",
    featuresCopy: "Everything comes together in one place: 7 cottages, 2 rooms in each cottage, a green yard, relaxing corners, sea nearby, and a pleasant evening atmosphere.",
    statsLabel: "Number of cottages",
    statsText: "cottages, 2 rooms each",
    featureOneTitle: "Cozy setting",
    featureOneCopy: "Wooden cottages, a green yard, and space made for relaxing.",
    featureTwoTitle: "Near the sea",
    featureTwoCopy: "Wake up close to the beach and plan your summer days with ease.",
    featureThreeTitle: "Comfort and safety",
    featureThreeCopy: "Everything you need for a peaceful stay and good time with friends.",
    featureFourTitle: "Night atmosphere",
    featureFourCopy: "Music, dancing, and warm summer evenings until sunrise.",
    galleryLabel: "Photos",
    galleryTitle: "See the place before booking",
    bookingLabel: "WhatsApp booking",
    bookingTitle: "Book ahead for yourself and your friends",
    bookingCopy: "Fill out the short form, choose the cottage you want, and a ready WhatsApp message will open. Bookings are already open.",
    bookingPointOne: "We have 7 cottages in total",
    bookingPointRooms: "Each cottage has 2 rooms",
    bookingPointCapacity: "4 rooms are for 3 guests; 3 rooms are for 2 guests",
    bookingPointTwo: "Location - Anaklia, a great spot",
    bookingPointThree: "Available from June 16",
    bookingPointFour: "Perfect for a stay with friends",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    cottageLabel: "Which cottage would you like to book?",
    checkInLabel: "Check-in",
    checkOutLabel: "Check-out",
    guestCountLabel: "Number of guests",
    noteLabel: "Additional request",
    notePlaceholder: "Example: price for 3 nights",
    submitButton: "Send on WhatsApp",
    footerBooking: "Book on WhatsApp",
    anyCottage: "Any available cottage",
    cottage: "Cottage",
    upToTwoGuests: "for 2 guests",
    upToThreeGuests: "for 3 guests",
    capacityHintDefault: "4 rooms are for 3 guests; 3 rooms are for 2 guests.",
    capacityHintTwo: "The selected cottage is for 2 guests.",
    capacityHintThree: "The selected cottage is for 3 guests.",
    notSpecified: "Not specified",
    guestFallback: "Guest",
    noteFallback: "No additional request specified",
    messageIntro: "Hello, I would like to book a cottage in Anaklia.",
    messageName: "Name",
    messageCottage: "Preferred cottage",
    messageCheckIn: "Check-in",
    messageCheckOut: "Check-out",
    messageGuests: "Number of guests",
    messageNote: "Additional request",
  },
  ru: {
    pageTitle: "Cottages in Anaklia | Коттеджи в Анаклии",
    pageDescription: "Уютные коттеджи в Анаклии рядом с морем. Бронируйте в WhatsApp и готовьтесь к незабываемому лету 2026.",
    mainNavLabel: "Главная навигация",
    languageLabel: "Выбор языка",
    menuToggleLabel: "Открыть меню",
    lightboxLabel: "Увеличенное фото",
    closeLabel: "Закрыть",
    navComfort: "Условия",
    navGallery: "Фото",
    navBooking: "Бронирование",
    season: "С 16 июня",
    heroTitle: "Коттеджи в Анаклии",
    heroCopy: "Уютные коттеджи рядом с морем, в спокойной зеленой обстановке, ждут вас и ваших друзей для незабываемого лета 2026.",
    heroBook: "Забронировать в WhatsApp",
    heroGallery: "Посмотреть фото",
    introLabel: "Бронирование открыто",
    introTitle: "Готовьтесь к незабываемому лету",
    introCopy: "Наши коттеджи готовы принять вас: свежий воздух, комфорт, безопасный двор и летние вечера с музыкой до рассвета.",
    featuresLabel: "Что вас ждет",
    featuresTitle: "Рядом с морем, спокойно и комфортно",
    featuresCopy: "Все собрано в одном месте: 7 коттеджей, в каждом по 2 комнаты, зеленый двор, зоны для отдыха, близость к морю и приятная вечерняя атмосфера.",
    statsLabel: "Количество коттеджей",
    statsText: "коттеджей, по 2 комнаты",
    featureOneTitle: "Уютная атмосфера",
    featureOneCopy: "Деревянные коттеджи, зеленый двор и пространство для отдыха.",
    featureTwoTitle: "Рядом с морем",
    featureTwoCopy: "Просыпайтесь рядом с пляжем и легко планируйте летние дни.",
    featureThreeTitle: "Комфорт и безопасность",
    featureThreeCopy: "Все, что нужно для спокойного отдыха и приятного времени с друзьями.",
    featureFourTitle: "Вечернее настроение",
    featureFourCopy: "Музыка, танцы и теплые летние вечера до рассвета.",
    galleryLabel: "Фото",
    galleryTitle: "Посмотрите место перед бронированием",
    bookingLabel: "Бронирование в WhatsApp",
    bookingTitle: "Бронируйте заранее для себя и друзей",
    bookingCopy: "Заполните короткую форму, выберите желаемый коттедж, и откроется готовое сообщение в WhatsApp. Бронирование уже началось.",
    bookingPointOne: "Всего у нас 7 коттеджей",
    bookingPointRooms: "В каждом коттедже 2 комнаты",
    bookingPointCapacity: "4 комнаты рассчитаны на 3 гостей, 3 комнаты - на 2 гостей",
    bookingPointTwo: "Локация - Анаклия, отличное место",
    bookingPointThree: "Доступно с 16 июня",
    bookingPointFour: "Идеально для отдыха с друзьями",
    nameLabel: "Имя",
    namePlaceholder: "Ваше имя",
    cottageLabel: "Какой коттедж хотите забронировать?",
    checkInLabel: "Заезд",
    checkOutLabel: "Выезд",
    guestCountLabel: "Количество гостей",
    noteLabel: "Дополнительное пожелание",
    notePlaceholder: "Например: цена за 3 ночи",
    submitButton: "Отправить в WhatsApp",
    footerBooking: "Забронировать в WhatsApp",
    anyCottage: "Любой свободный коттедж",
    cottage: "Коттедж",
    upToTwoGuests: "на 2 гостей",
    upToThreeGuests: "на 3 гостей",
    capacityHintDefault: "4 комнаты рассчитаны на 3 гостей, 3 комнаты - на 2 гостей.",
    capacityHintTwo: "Выбранный коттедж рассчитан на 2 гостей.",
    capacityHintThree: "Выбранный коттедж рассчитан на 3 гостей.",
    notSpecified: "Не указано",
    guestFallback: "Гость",
    noteFallback: "Дополнительное пожелание не указано",
    messageIntro: "Здравствуйте, хочу забронировать коттедж в Анаклии.",
    messageName: "Имя",
    messageCottage: "Желаемый коттедж",
    messageCheckIn: "Заезд",
    messageCheckOut: "Выезд",
    messageGuests: "Количество гостей",
    messageNote: "Дополнительное пожелание",
  },
};

let currentLanguage = "ka";

function getText(key) {
  return translations[currentLanguage][key] || translations.ka[key] || "";
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = getText(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = getText(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", getText(element.dataset.i18nAriaLabel));
  });

  document.querySelectorAll("[data-cottage-option]").forEach((option) => {
    const value = option.dataset.cottageOption;
    if (value === "any") {
      option.textContent = getText("anyCottage");
      return;
    }

    const capacity = Number(value) <= 4 ? getText("upToThreeGuests") : getText("upToTwoGuests");
    option.textContent = `${getText("cottage")} ${value} - ${capacity}`;
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });

  document.title = getText("pageTitle");
  document.querySelector("#pageDescription").setAttribute("content", getText("pageDescription"));
  updateGuestLimit();
}

function updateGuestLimit() {
  const cottageSelect = document.querySelector("#cottageChoice");
  const guestCount = document.querySelector("#guestCount");
  const capacityHint = document.querySelector("#capacityHint");
  const selectedCottage = cottageSelect.value;
  const maxGuests = selectedCottage === "any" || Number(selectedCottage) <= 4 ? 3 : 2;

  guestCount.max = String(maxGuests);

  if (Number(guestCount.value) > maxGuests) {
    guestCount.value = String(maxGuests);
  }

  if (selectedCottage === "any") {
    capacityHint.textContent = getText("capacityHintDefault");
  } else if (Number(selectedCottage) <= 4) {
    capacityHint.textContent = getText("capacityHintThree");
  } else {
    capacityHint.textContent = getText("capacityHintTwo");
  }
}

function formatDate(value) {
  if (!value) return getText("notSpecified");

  const locale = {
    ka: "ka-GE",
    en: "en-US",
    ru: "ru-RU",
  }[currentLanguage];

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const guestName = document.querySelector("#guestName").value.trim() || getText("guestFallback");
  const cottageSelect = document.querySelector("#cottageChoice");
  const cottageChoice = cottageSelect.options[cottageSelect.selectedIndex].textContent;
  const checkIn = formatDate(document.querySelector("#checkIn").value);
  const checkOut = formatDate(document.querySelector("#checkOut").value);
  const guestCount = document.querySelector("#guestCount").value || getText("notSpecified");
  const guestNote = document.querySelector("#guestNote").value.trim() || getText("noteFallback");

  const message = [
    getText("messageIntro"),
    `${getText("messageName")}: ${guestName}`,
    `${getText("messageCottage")}: ${cottageChoice}`,
    `${getText("messageCheckIn")}: ${checkIn}`,
    `${getText("messageCheckOut")}: ${checkOut}`,
    `${getText("messageGuests")}: ${guestCount}`,
    `${getText("messageNote")}: ${guestNote}`,
  ].join("\n");

  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const url = cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

document.querySelector("#cottageChoice").addEventListener("change", updateGuestLimit);

document.querySelectorAll("#mainNavbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#mainNavbar");

    if (!menu.classList.contains("show") || !window.bootstrap) {
      return;
    }

    window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

document.querySelectorAll(".gallery-item").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.close();
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

applyLanguage(currentLanguage);
