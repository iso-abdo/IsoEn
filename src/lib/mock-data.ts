import type { Lesson } from '@/types';

export const mockLessons: Lesson[] = [
  {
    id: 'unit-1',
    unit: 'Unit 1',
    title: 'Around Town',
    grammar: [
      {
        rule: 'Present Simple for scheduled events',
        rule_ar: 'المضارع البسيط للأحداث المجدولة',
        examples: [
          { en: 'The train leaves at 8:20.', ar: 'يغادر القطار في الساعة 8:20.' },
          { en: 'The museum opens at 9 am.', ar: 'يفتح المتحف في الساعة 9 صباحًا.' },
          { en: 'The film starts at nine o\'clock.', ar: 'يبدأ الفيلم في الساعة التاسعة.' },
          { en: 'The library closes at 5 pm.', ar: 'تغلق المكتبة الساعة 5 مساءً.' },
        ],
      },
      {
        rule: 'Prepositions of time',
        rule_ar: 'حروف الجر الخاصة بالوقت',
        examples: [
          { en: 'I have tennis lessons at 9 am.', ar: 'لديّ دروس تنس في الساعة 9 صباحًا.' },
          { en: 'We go to the park on Saturday mornings.', ar: 'نذهب إلى الحديقة صباح أيام السبت.' },
          { en: 'The shop is closed on Fridays.', ar: 'المتجر مغلق أيام الجمعة.' },
          { en: 'They visit their grandparents in the afternoon.', ar: 'يزورون أجدادهم بعد الظهر.' },
        ],
      },
      {
        rule: 'Prepositions of place',
        rule_ar: 'حروف الجر الخاصة بالمكان',
        examples: [
          { en: 'The museum is next to the library.', ar: 'المتحف بجوار المكتبة.' },
          { en: 'The bank is opposite the station.', ar: 'البنك مقابل المحطة.' },
          { en: 'The market is between the restaurant and the park.', ar: 'السوق بين المطعم والحديقة.' },
          { en: 'The aquarium is on the corner of the street.', ar: 'حوض الأسماك في زاوية الشارع.' },
        ],
      },
    ],
    vocabulary: [
      { en: 'museum', ar: 'متحف' },
      { en: 'aquarium', ar: 'حوض أسماك' },
      { en: 'botanical garden', ar: 'حديقة نباتية' },
      { en: 'station', ar: 'محطة' },
      { en: 'platform', ar: 'رصيف القطار' },
      { en: 'tram', ar: 'ترام' },
      { en: 'ferry', ar: 'عبّارة' },
      { en: 'market', ar: 'سوق' },
      { en: 'restaurant', ar: 'مطعم' },
      { en: 'straight on', ar: 'امشِ للأمام' },
      { en: 'turn left', ar: 'انعطف يسارًا' },
      { en: 'turn right', ar: 'انعطف يمينًا' },
      { en: 'go past', ar: 'تجاوز' },
      { en: 'between', ar: 'بين' },
      { en: 'opposite', ar: 'مقابل' },
      { en: 'next to', ar: 'بجوار' },
    ],
    quizzes: [
      {
        question: 'The museum ____ at 9 am.',
        options: ['open', 'opens', 'opening', 'opened'],
        answer: 'opens',
      },
      {
        question: 'The bank is ____ the station.',
        options: ['next to', 'opposite', 'between', 'on'],
        answer: 'opposite',
      },
      {
        question: 'We have English ____ 10 am on Thursdays.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'at',
      },
      {
        question: 'I often go to Lake Timsah ____ Friday afternoons.',
        options: ['at', 'in', 'on', 'by'],
        answer: 'on',
      },
      {
        question: 'A: How do I get to the aquarium? — B: Go ____ and turn left.',
        options: ['past', 'straight on', 'between', 'opposite'],
        answer: 'straight on',
      },
      {
        question: 'The market is ____ the restaurant and the park.',
        options: ['between', 'opposite', 'next to', 'at'],
        answer: 'between',
      },
      {
        question: 'The library ____ at 8:30 in the morning.',
        options: ['open', 'opens', 'opening', 'opened'],
        answer: 'opens',
      },
      {
        question: 'The film ____ at nine o’clock.',
        options: ['start', 'starts', 'starting', 'started'],
        answer: 'starts',
      },
      {
        question: 'The train leaves ____ 8:20.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'at',
      },
      {
        question: 'The shop is closed ____ Fridays.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'on',
      },
      {
        question: 'Which is a means of transport?',
        options: ['tram', 'market', 'museum', 'garden'],
        answer: 'tram',
      },
      {
        question: 'Go straight on and then ____ right.',
        options: ['turn', 'go', 'move', 'run'],
        answer: 'turn',
      },
      {
        question: 'The aquarium is ____ the corner.',
        options: ['in', 'at', 'on', 'over'],
        answer: 'on',
      },
      {
        question: 'They visit their grandparents ____ the afternoon.',
        options: ['on', 'in', 'at', 'by'],
        answer: 'in',
      },
      {
        question: 'The platform for the train to Alexandria is number ____.',
        options: ['seven', 'three', 'five', 'eight'],
        answer: 'seven',
      },
      {
        question: 'The botanical garden is full of ____.',
        options: ['books', 'plants', 'cars', 'fish'],
        answer: 'plants',
      },
      {
        question: 'Which preposition is correct? \'The bank is ____ the library.\'',
        options: ['opposite', 'between', 'on', 'under'],
        answer: 'opposite',
      },
      {
        question: 'The library is ____ the cafe and the aquarium.',
        options: ['between', 'next to', 'opposite', 'on'],
        answer: 'between',
      },
      {
        question: 'The train to Luxor ____ at platform 5.',
        options: ['arrives', 'leave', 'leaves', 'arrive'],
        answer: 'leaves',
      },
      {
        question: 'You should go ____ the park to get to the station.',
        options: ['past', 'in', 'at', 'between'],
        answer: 'past',
      },
    ],
  },
  {
    id: 'unit-2',
    unit: 'Unit 2',
    title: 'Let\'s Go Shopping',
    grammar: [
      {
        rule: 'Comparative adjectives',
        rule_ar: 'الصفات المقارنة',
        examples: [
          { en: 'This shop is bigger than that one.', ar: 'هذا المتجر أكبر من ذاك.' },
          { en: 'Apples are cheaper than oranges.', ar: 'التفاح أرخص من البرتقال.' },
          { en: 'The market is busier than the supermarket.', ar: 'السوق أكثر ازدحامًا من السوبر ماركت.' },
          { en: 'These shoes are more comfortable than my old ones.', ar: 'هذه الأحذية أكثر راحة من أحذيتي القديمة.' },
        ],
      },
      {
        rule: 'Superlative adjectives',
        rule_ar: 'صيغة التفضيل',
        examples: [
          { en: 'This is the biggest mall in town.', ar: 'هذا أكبر مركز تسوق في المدينة.' },
          { en: 'She is the smartest student in the class.', ar: 'هي أذكى طالبة في الصف.' },
          { en: 'January is the coldest month of the year.', ar: 'يناير هو أبرد شهر في السنة.' },
          { en: 'This is the most expensive dress in the shop.', ar: 'هذا أغلى فستان في المتجر.' },
        ],
      },
      {
        rule: 'Much, Many, A lot of, Few, Little',
        rule_ar: 'Much, Many, A lot of, Few, Little',
        examples: [
          { en: 'There are many shops in this street.', ar: 'هناك العديد من المتاجر في هذا الشارع.' },
          { en: 'There is much sugar in the jar.', ar: 'هناك الكثير من السكر في البرطمان.' },
          { en: 'I have a few coins in my pocket.', ar: 'لدي بعض العملات المعدنية في جيبي.' },
          { en: 'We have little milk left.', ar: 'بقي لدينا القليل من الحليب.' },
        ],
      },
    ],
    vocabulary: [
      { en: 'mall', ar: 'مركز تسوق' },
      { en: 'market', ar: 'سوق' },
      { en: 'stall', ar: 'كشك' },
      { en: 'cashier', ar: 'أمين الصندوق' },
      { en: 'discount', ar: 'خصم' },
      { en: 'sale', ar: 'تخفيضات' },
      { en: 'price', ar: 'سعر' },
      { en: 'cheap', ar: 'رخيص' },
      { en: 'expensive', ar: 'غالي' },
      { en: 'basket', ar: 'سلة' },
      { en: 'trolley', ar: 'عربة تسوق' },
      { en: 'clothes', ar: 'ملابس' },
      { en: 'shoes', ar: 'أحذية' },
      { en: 'bargain', ar: 'صفقة جيدة' },
      { en: 'customer', ar: 'زبون' },
      { en: 'shop assistant', ar: 'بائع' },
    ],
    quizzes: [
      {
        question: 'This shop is ____ than that one.',
        options: ['big', 'bigger', 'biggest', 'more big'],
        answer: 'bigger',
      },
      {
        question: 'January is the ____ month of the year.',
        options: ['cold', 'colder', 'coldest', 'more cold'],
        answer: 'coldest',
      },
      {
        question: 'These shoes are ____ comfortable than my old ones.',
        options: ['most', 'more', 'much', 'many'],
        answer: 'more',
      },
      {
        question: 'Apples are ____ than oranges.',
        options: ['cheap', 'cheaper', 'cheapest', 'more cheap'],
        answer: 'cheaper',
      },
      {
        question: 'This is the ____ expensive dress in the shop.',
        options: ['more', 'most', 'many', 'much'],
        answer: 'most',
      },
      {
        question: 'There are ____ shops in this street.',
        options: ['much', 'many', 'a few', 'little'],
        answer: 'many',
      },
      {
        question: 'There is ____ sugar in the jar.',
        options: ['many', 'much', 'a few', 'few'],
        answer: 'much',
      },
      {
        question: 'We have ____ milk left.',
        options: ['few', 'little', 'many', 'much'],
        answer: 'little',
      },
      {
        question: 'I have ____ coins in my pocket.',
        options: ['few', 'a few', 'little', 'much'],
        answer: 'a few',
      },
      {
        question: 'This mall is the ____ in town.',
        options: ['big', 'bigger', 'biggest', 'most big'],
        answer: 'biggest',
      },
      {
        question: 'Which is a place to buy clothes?',
        options: ['mall', 'tram', 'station', 'library'],
        answer: 'mall',
      },
      {
        question: 'A person who sells things in a shop is called a ____.',
        options: ['cashier', 'customer', 'shop assistant', 'manager'],
        answer: 'shop assistant',
      },
      {
        question: 'If something is not expensive, it is ____.',
        options: ['cheap', 'costly', 'pricey', 'valuable'],
        answer: 'cheap',
      },
      {
        question: 'People go to a market to ____.',
        options: ['buy things', 'read books', 'play football', 'watch films'],
        answer: 'buy things',
      },
      {
        question: 'A good price for something is called a ____.',
        options: ['bargain', 'discount', 'sale', 'offer'],
        answer: 'bargain',
      },
      {
        question: 'If a shop has a \'SALE\', it means prices are ____.',
        options: ['lower', 'higher', 'same', 'gone'],
        answer: 'lower',
      },
      {
        question: 'We put things we buy in a shopping ____.',
        options: ['basket', 'bag', 'case', 'box'],
        answer: 'basket',
      },
      {
        question: 'A shopping ____ is bigger than a basket.',
        options: ['trolley', 'stall', 'shelf', 'shop'],
        answer: 'trolley',
      },
      {
        question: 'If something costs a lot, it is ____.',
        options: ['expensive', 'cheap', 'low', 'small'],
        answer: 'expensive',
      },
    ],
  },
  {
    id: 'unit-3',
    unit: 'Unit 3',
    title: 'My Community',
    grammar: [
      {
        rule: 'Present Continuous for future plans',
        rule_ar: 'المضارع المستمر للتعبير عن خطط مستقبلية',
        examples: [
          { en: 'We are visiting the new park next Friday.', ar: 'سنزور الحديقة الجديدة يوم الجمعة القادم.' },
          { en: 'I am meeting my friends at the cafe tomorrow.', ar: 'سأقابل أصدقائي في المقهى غدًا.' },
          { en: 'They are building a new hospital in the town.', ar: 'إنهم يبنون مستشفى جديد في المدينة.' },
          { en: 'My family is moving to a new house next month.', ar: 'عائلتي ستنتقل إلى منزل جديد الشهر القادم.' },
        ],
      },
      {
        rule: 'Have to / Don’t have to',
        rule_ar: 'يجب / ليس من الضروري',
        examples: [
          { en: 'You have to wear a helmet when cycling.', ar: 'يجب عليك ارتداء خوذة عند ركوب الدراجة.' },
          { en: 'She has to finish her homework before going out.', ar: 'يجب أن تنهي واجبها قبل الخروج.' },
          { en: 'You don’t have to pay to enter the park.', ar: 'ليس من الضروري الدفع لدخول الحديقة.' },
          { en: 'We don’t have to go to school on Fridays.', ar: 'ليس علينا الذهاب إلى المدرسة أيام الجمعة.' },
        ],
      },
      {
        rule: 'Imperatives (positive and negative)',
        rule_ar: 'صيغة الأمر (الإيجابية والسلبية)',
        examples: [
          { en: 'Turn off the lights before leaving.', ar: 'أطفئ الأضواء قبل المغادرة.' },
          { en: 'Please recycle your rubbish.', ar: 'من فضلك أعد تدوير القمامة.' },
          { en: 'Don’t cross the road here.', ar: 'لا تعبر الطريق من هنا.' },
          { en: 'Don’t touch the wet paint.', ar: 'لا تلمس الطلاء المبلل.' },
        ],
      },
    ],
    vocabulary: [
      { en: 'community', ar: 'مجتمع' },
      { en: 'neighbourhood', ar: 'حي' },
      { en: 'volunteer', ar: 'متطوع' },
      { en: 'hospital', ar: 'مستشفى' },
      { en: 'fire station', ar: 'محطة إطفاء' },
      { en: 'police station', ar: 'مركز شرطة' },
      { en: 'library', ar: 'مكتبة' },
      { en: 'recycling', ar: 'إعادة التدوير' },
      { en: 'environment', ar: 'بيئة' },
      { en: 'charity', ar: 'جمعية خيرية' },
      { en: 'event', ar: 'حدث' },
      { en: 'plan', ar: 'خطة' },
      { en: 'rule', ar: 'قاعدة' },
      { en: 'safety', ar: 'سلامة' },
      { en: 'danger', ar: 'خطر' },
    ],
    quizzes: [
      {
        question: 'We ____ visiting the new library next week.',
        options: ['are', 'is', 'am', 'be'],
        answer: 'are',
      },
      {
        question: 'I ____ meeting my cousin tomorrow.',
        options: ['am', 'is', 'are', 'be'],
        answer: 'am',
      },
      {
        question: 'They ____ building a new school in our neighbourhood.',
        options: ['is', 'are', 'am', 'be'],
        answer: 'are',
      },
      {
        question: 'You ____ to wear a helmet when cycling.',
        options: ['have', 'has', 'have to', 'has to'],
        answer: 'have to',
      },
      {
        question: 'She ____ to finish her project by Monday.',
        options: ['have', 'has', 'have to', 'has to'],
        answer: 'has to',
      },
      {
        question: 'You ____ have to pay to use the playground.',
        options: ['don’t', 'not', 'doesn’t', 'isn’t'],
        answer: 'don’t',
      },
      {
        question: 'We ____ have to go to school on Fridays.',
        options: ['doesn’t', 'don’t', 'not', 'isn’t'],
        answer: 'don’t',
      },
      {
        question: '____ off the TV before going to bed.',
        options: ['Turn', 'Turns', 'Turning', 'Turned'],
        answer: 'Turn',
      },
      {
        question: 'Please ____ your rubbish.',
        options: ['recycle', 'recycling', 'recycled', 'recycles'],
        answer: 'recycle',
      },
      {
        question: '____ cross the road here.',
        options: ['Don’t', 'Doesn’t', 'Not', 'Isn’t'],
        answer: 'Don’t',
      },
      {
        question: 'A person who works without being paid is a ____.',
        options: ['charity', 'volunteer', 'event', 'rule'],
        answer: 'volunteer',
      },
      {
        question: 'The place where you borrow books is called a ____.',
        options: ['library', 'hospital', 'market', 'fire station'],
        answer: 'library',
      },
      {
        question: 'An organisation that helps people in need is a ____.',
        options: ['community', 'charity', 'plan', 'event'],
        answer: 'charity',
      },
      {
        question: 'We should follow safety ____ at the swimming pool.',
        options: ['plans', 'rules', 'events', 'charities'],
        answer: 'rules',
      },
      {
        question: 'Firefighters work at a ____.',
        options: ['fire station', 'hospital', 'library', 'police station'],
        answer: 'fire station',
      },
      {
        question: 'If something is dangerous, it is a ____.',
        options: ['plan', 'rule', 'danger', 'safety'],
        answer: 'danger',
      },
      {
        question: 'My father is ____ the mayor next Monday.',
        options: ['meet', 'meets', 'meeting', 'met'],
        answer: 'meeting',
      },
      {
        question: 'The police station is near our ____.',
        options: ['neighbourhood', 'recycling', 'charity', 'event'],
        answer: 'neighbourhood',
      },
      {
        question: 'We are helping to organise a charity ____.',
        options: ['plan', 'rule', 'event', 'danger'],
        answer: 'event',
      },
    ],
  },
  {
    id: 'unit-4',
    unit: 'Unit 4',
    title: 'Have You Ever Travelled by Plane?',
    grammar: [
      {
        rule: 'Present Perfect with Ever / Never',
        rule_ar: 'المضارع التام مع Ever و Never',
        examples: [
          { en: 'Have you ever travelled by plane?', ar: 'هل سافرت من قبل بالطائرة؟' },
          { en: 'I have never visited Luxor.', ar: 'لم أزر الأقصر من قبل.' },
          { en: 'Has she ever eaten sushi?', ar: 'هل أكلت السوشي من قبل؟' },
          { en: 'They have never been to Italy.', ar: 'لم يذهبوا إلى إيطاليا من قبل.' },
        ],
      },
      {
        rule: 'Present Perfect for life experiences',
        rule_ar: 'المضارع التام للتحدث عن التجارب الحياتية',
        examples: [
          { en: 'I have climbed the pyramids.', ar: 'لقد تسلقت الأهرامات.' },
          { en: 'He has visited the Egyptian Museum.', ar: 'لقد زار المتحف المصري.' },
          { en: 'We have travelled to Aswan twice.', ar: 'لقد سافرنا إلى أسوان مرتين.' },
          { en: 'She has seen that film before.', ar: 'لقد شاهدت ذلك الفيلم من قبل.' },
        ],
      },
      {
        rule: 'Difference between Past Simple and Present Perfect',
        rule_ar: 'الفرق بين الماضي البسيط والمضارع التام',
        examples: [
          { en: 'I visited Alexandria last year. (Past Simple - specific time)', ar: 'زرت الإسكندرية العام الماضي. (ماضي بسيط - وقت محدد)' },
          { en: 'I have visited Alexandria. (Present Perfect - no specific time)', ar: 'لقد زرت الإسكندرية. (مضارع تام - بدون وقت محدد)' },
          { en: 'She saw the film yesterday. (Past Simple)', ar: 'شاهدت الفيلم أمس. (ماضي بسيط)' },
          { en: 'She has seen the film before. (Present Perfect)', ar: 'لقد شاهدت الفيلم من قبل. (مضارع تام)' },
        ],
      },
    ],
    vocabulary: [
      { en: 'travel', ar: 'يسافر' },
      { en: 'trip', ar: 'رحلة' },
      { en: 'journey', ar: 'رحلة طويلة' },
      { en: 'flight', ar: 'رحلة طيران' },
      { en: 'airport', ar: 'مطار' },
      { en: 'pilot', ar: 'طيار' },
      { en: 'passport', ar: 'جواز سفر' },
      { en: 'luggage', ar: 'أمتعة' },
      { en: 'boarding pass', ar: 'بطاقة صعود الطائرة' },
      { en: 'destination', ar: 'وجهة' },
      { en: 'hotel', ar: 'فندق' },
      { en: 'tour guide', ar: 'مرشد سياحي' },
      { en: 'adventure', ar: 'مغامرة' },
      { en: 'experience', ar: 'تجربة' },
      { en: 'never', ar: 'أبدًا' },
      { en: 'ever', ar: 'من قبل' },
    ],
    quizzes: [
      {
        question: 'Have you ____ travelled by plane?',
        options: ['ever', 'never', 'always', 'yet'],
        answer: 'ever',
      },
      {
        question: 'I have ____ been to Japan.',
        options: ['never', 'ever', 'always', 'yet'],
        answer: 'never',
      },
      {
        question: 'He ____ visited the Pyramids twice.',
        options: ['has', 'have', 'is', 'was'],
        answer: 'has',
      },
      {
        question: 'We ____ seen that film before.',
        options: ['have', 'has', 'was', 'is'],
        answer: 'have',
      },
      {
        question: 'I ____ Luxor last year.',
        options: ['visited', 'have visited', 'visits', 'have been'],
        answer: 'visited',
      },
      {
        question: 'She ____ to Italy three times.',
        options: ['has been', 'have been', 'was', 'is'],
        answer: 'has been',
      },
      {
        question: 'I ____ in Cairo since 2010.',
        options: ['have lived', 'lived', 'was living', 'live'],
        answer: 'have lived',
      },
      {
        question: 'We ____ to Aswan twice.',
        options: ['have travelled', 'travelled', 'travels', 'are travelling'],
        answer: 'have travelled',
      },
      {
        question: 'She ____ that film yesterday.',
        options: ['saw', 'seen', 'has seen', 'have seen'],
        answer: 'saw',
      },
      {
        question: 'I ____ my passport at home yesterday.',
        options: ['forgot', 'have forgotten', 'forget', 'forgets'],
        answer: 'forgot',
      },
      {
        question: 'An official paper for travelling is a ____.',
        options: ['passport', 'ticket', 'visa', 'boarding pass'],
        answer: 'passport',
      },
      {
        question: 'A person who flies a plane is a ____.',
        options: ['pilot', 'driver', 'sailor', 'captain'],
        answer: 'pilot',
      },
      {
        question: 'A paper you need to get on the plane is a ____.',
        options: ['boarding pass', 'ticket', 'visa', 'receipt'],
        answer: 'boarding pass',
      },
      {
        question: 'The place where planes take off and land is an ____.',
        options: ['airport', 'station', 'port', 'garage'],
        answer: 'airport',
      },
      {
        question: 'We stayed in a five-star ____ during our trip.',
        options: ['hotel', 'museum', 'stadium', 'library'],
        answer: 'hotel',
      },
      {
        question: 'A trip full of exciting things is an ____.',
        options: ['adventure', 'experience', 'holiday', 'vacation'],
        answer: 'adventure',
      },
      {
        question: 'Someone who shows tourists around is a ____.',
        options: ['tour guide', 'pilot', 'driver', 'captain'],
        answer: 'tour guide',
      },
      {
        question: 'We put our clothes in our ____ when we travel.',
        options: ['luggage', 'basket', 'bag', 'case'],
        answer: 'luggage',
      },
      {
        question: 'Have you ____ been to the Egyptian Museum?',
        options: ['ever', 'never', 'already', 'yet'],
        answer: 'ever',
      },
    ],
  },
  {
    id: 'unit-5',
    unit: 'Unit 5',
    title: 'Young Role Models',
    grammar: [
      {
        rule: 'Past Simple',
        rule_ar: 'الماضي البسيط',
        examples: [
          { en: 'She won the competition last year.', ar: 'فازت في المسابقة العام الماضي.' },
          { en: 'They visited the museum yesterday.', ar: 'زاروا المتحف أمس.' },
          { en: 'He worked hard to achieve his goal.', ar: 'عمل بجد لتحقيق هدفه.' },
          { en: 'I watched a documentary about famous scientists.', ar: 'شاهدت فيلمًا وثائقيًا عن العلماء المشهورين.' },
        ],
      },
      {
        rule: 'Present Perfect',
        rule_ar: 'المضارع التام',
        examples: [
          { en: 'She has written three books.', ar: 'لقد كتبت ثلاثة كتب.' },
          { en: 'I have met many inspiring people.', ar: 'لقد قابلت الكثير من الأشخاص الملهمين.' },
          { en: 'They have won several awards.', ar: 'لقد فازوا بعدة جوائز.' },
          { en: 'He has travelled to many countries.', ar: 'لقد سافر إلى العديد من الدول.' },
        ],
      },
      {
        rule: 'Past Simple vs Present Perfect',
        rule_ar: 'الماضي البسيط مقابل المضارع التام',
        examples: [
          {
            en: 'I met her in 2019. (Past Simple - specific time)',
            ar: 'قابلتها في عام 2019. (ماضي بسيط - وقت محدد)',
          },
          {
            en: 'I have met her before. (Present Perfect - no specific time)',
            ar: 'لقد قابلتها من قبل. (مضارع تام - بدون وقت محدد)',
          },
          { en: 'He visited Cairo last summer. (Past Simple)', ar: 'زار القاهرة الصيف الماضي. (ماضي بسيط)' },
          {
            en: 'He has visited Cairo many times. (Present Perfect)',
            ar: 'لقد زار القاهرة مرات عديدة. (مضارع تام)',
          },
        ],
      },
    ],
    vocabulary: [
      { en: 'role model', ar: 'قدوة' },
      { en: 'achievement', ar: 'إنجاز' },
      { en: 'award', ar: 'جائزة' },
      { en: 'charity work', ar: 'عمل خيري' },
      { en: 'success', ar: 'نجاح' },
      { en: 'inspiration', ar: 'إلهام' },
      { en: 'competition', ar: 'مسابقة' },
      { en: 'winner', ar: 'فائز' },
      { en: 'to achieve', ar: 'يحقق' },
      { en: 'to inspire', ar: 'يلهم' },
      { en: 'goal', ar: 'هدف' },
      { en: 'effort', ar: 'جهد' },
      { en: 'famous', ar: 'مشهور' },
      { en: 'hard-working', ar: 'مجتهد' },
      { en: 'talented', ar: 'موهوب' },
    ],
    quizzes: [
      {
        question: 'She ____ the competition last year.',
        options: ['win', 'won', 'wins', 'winning'],
        answer: 'won',
      },
      {
        question: 'They ____ the museum yesterday.',
        options: ['visit', 'visited', 'visiting', 'visits'],
        answer: 'visited',
      },
      {
        question: 'He ____ hard to achieve his goal.',
        options: ['work', 'worked', 'works', 'working'],
        answer: 'worked',
      },
      {
        question: 'I ____ a documentary about famous scientists.',
        options: ['watch', 'watched', 'watching', 'watches'],
        answer: 'watched',
      },
      {
        question: 'She ____ three books.',
        options: ['has written', 'wrote', 'writes', 'writing'],
        answer: 'has written',
      },
      {
        question: 'I ____ many inspiring people.',
        options: ['have met', 'met', 'meets', 'meeting'],
        answer: 'have met',
      },
      {
        question: 'They ____ several awards.',
        options: ['have won', 'won', 'wins', 'winning'],
        answer: 'have won',
      },
      {
        question: 'He ____ to many countries.',
        options: ['has travelled', 'travelled', 'travels', 'travelling'],
        answer: 'has travelled',
      },
      {
        question: 'I ____ her in 2019.',
        options: ['met', 'meet', 'have met', 'meeting'],
        answer: 'met',
      },
      {
        question: 'He ____ Cairo many times.',
        options: ['has visited', 'visited', 'visits', 'visiting'],
        answer: 'has visited',
      },
      {
        question: 'A person we admire and want to be like is a ____.',
        options: ['goal', 'role model', 'winner', 'talent'],
        answer: 'role model',
      },
      {
        question: 'Something you get for doing something good is an ____.',
        options: ['award', 'goal', 'effort', 'achievement'],
        answer: 'award',
      },
      {
        question: 'Helping poor people without expecting money is ____.',
        options: ['charity work', 'competition', 'success', 'goal'],
        answer: 'charity work',
      },
      {
        question: 'The act of reaching something you want is an ____.',
        options: ['award', 'goal', 'achievement', 'winner'],
        answer: 'achievement',
      },
      {
        question: 'When you feel motivated by someone, they give you ____.',
        options: ['effort', 'goal', 'inspiration', 'talent'],
        answer: 'inspiration',
      },
      {
        question: 'A person who gets first place in a contest is a ____.',
        options: ['winner', 'role model', 'goal', 'effort'],
        answer: 'winner',
      },
      {
        question: 'He is very ____. He always works hard.',
        options: ['hard-working', 'famous', 'talented', 'successful'],
        answer: 'hard-working',
      },
      {
        question: 'She is very ____. She can sing and play the piano well.',
        options: ['talented', 'famous', 'hard-working', 'successful'],
        answer: 'talented',
      },
      {
        question: 'He ____ an award for his charity work.',
        options: ['won', 'win', 'wins', 'winning'],
        answer: 'won',
      },
    ],
  },
];

    
