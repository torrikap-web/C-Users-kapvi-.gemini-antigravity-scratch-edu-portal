window.EduEnglishData = {
  subjectId: 'english',
  title: 'Англійська мова',
  programNote: 'Solutions Elementary (5 кл.) • Модельні програми НУШ (7 та 8 кл.)',
  grades: {
    '5': {
      label: '5 клас (Solutions Elementary)',
      subtitle: 'Oxford Solutions Elementary: Starter + Units 1–9',
      topics: [
        {
          id: 'eng-5-0',
          num: 'Intro',
          title: 'Starter: Meeting people & Basics',
          subtitle: 'to be, have got, can, articles a/an/the, countries',
          infographic: 'eng-be',
          grammar: {
            title: 'Verb TO BE (am / is / are) & HAVE GOT',
            summary: 'Дієслово to be («бути») змінюється залежно від особи: I am, he/she/it is, we/you/they are. Для опису власності вживаємо have got / has got.',
            formulas: [
              { sign: '+', text: 'I am 11. / She is from Kyiv. / We have got a dog.' },
              { sign: '-', text: 'I am not tired. / He isn’t at school. / They haven’t got a car.' },
              { sign: '?', text: 'Are you ready? — Yes, I am. / Has she got a sister?' }
            ],
            tip: 'Перед словами на голосний звук ставимо артикль AN (an apple, an umbrella), перед приголосним — A (a pen).'
          },
          vocab: [
            { word: 'introduce', ipa: '/ˌɪntrəˈdjuːs/', ua: 'представляти, знайомити', ex: 'Let me introduce my friend.' },
            { word: 'nationality', ipa: '/ˌnæʃəˈnæləti/', ua: 'національність', ex: 'My nationality is Ukrainian.' },
            { word: 'favourite', ipa: '/ˈfeɪvərɪt/', ua: 'улюблений', ex: 'My favourite colour is blue.' },
            { word: 'notebook', ipa: '/ˈnəʊtbʊk/', ua: 'зошит, блокнот', ex: 'Put the notebook in your bag.' },
            { word: 'country', ipa: '/ˈkʌntri/', ua: 'країна', ex: 'Ukraine is a beautiful country.' },
            { word: 'age', ipa: '/eɪdʒ/', ua: 'вік', ex: 'What is your age?' },
            { word: 'friend', ipa: '/frend/', ua: 'друг / подруга', ex: 'Max is my best friend.' },
            { word: 'welcome', ipa: '/ˈwelkəm/', ua: 'ласкаво просимо', ex: 'Welcome to our school!' }
          ],
          reading: {
            title: 'Hello from London and Lviv!',
            sentences: [
              'Hi! My name is Danylo and I am eleven years old.',
              'I am from Lviv, a historic city in Ukraine.',
              'I have got a big backpack and a blue tablet for school.',
              'My best friend is Emma, and she is from London.',
              'She can speak English and a little Ukrainian.',
              'We are happy to study together online every week.'
            ],
            questions: [
              { q: 'Danylo is twelve years old.', options: ['True', 'False'], correct: 1, explain: 'У тексті: "I am eleven years old."' },
              { q: 'Emma lives in London.', options: ['True', 'False'], correct: 0, explain: 'У тексті: "she is from London."' },
              { q: 'What colour is Danylo’s tablet?', options: ['Red', 'Blue', 'Green'], correct: 1, explain: '"a blue tablet for school".' }
            ]
          },
          writing: {
            title: 'Шаблон: Візитівка про себе (Personal Profile)',
            phrases: ['My name is ...', 'I am ... years old.', 'I am from ...', 'I have got ...', 'My favourite ... is ...'],
            model: 'Hello! My name is Sofiia. I am 10 years old. I am from Dnipro, Ukraine. I have got a cat and a bicycle. My favourite subject is English!',
            fields: [
              { id: 'name', label: 'Твоє ім’я', placeholder: 'Artem' },
              { id: 'age', label: 'Твій вік', placeholder: '10' },
              { id: 'city', label: 'Твоє місто / село', placeholder: 'Poltava' },
              { id: 'pet', label: 'Що ти маєш (have got)', placeholder: 'a funny dog and a skateboard' },
              { id: 'fav', label: 'Улюблений предмет або колір', placeholder: 'Informatics' }
            ],
            buildTemplate: (v) => `Hello! My name is ${v.name || '[name]'}.\nI am ${v.age || '[age]'} years old and I am from ${v.city || '[city]'}, Ukraine.\nI have got ${v.pet || '[something you have]'}.\nMy favourite subject is ${v.fav || '[subject]'}.\nNice to meet you!`
          }
        },
        {
          id: 'eng-5-1',
          num: 'Unit 1',
          title: 'Family and friends',
          subtitle: 'Present Simple • Family, appearance & personality',
          infographic: 'eng-pres-simple',
          grammar: {
            title: 'Present Simple (Affirmative, Negative, Questions)',
            summary: 'Використовуємо Present Simple для регулярних дій, звичок і фактів. Увага на HE / SHE / IT: у ствердженні додаємо -s/-es, а в питанні й запереченні приходить DOES!',
            formulas: [
              { sign: '+', text: 'I/We/They live in Kyiv. • He/She lives in Kyiv.' },
              { sign: '-', text: 'I don’t like coffee. • She doesn’t watch TV.' },
              { sign: '?', text: 'Do you play chess? • Does he help his mum?' }
            ],
            tip: 'Коли у реченні вже є DOES або DOESN’T, закінчення -s у основного дієслова зникає: Does she like (НЕ likes) music?'
          },
          vocab: [
            { word: 'cousin', ipa: '/ˈkʌzn/', ua: 'двоюрідний брат / сестра', ex: 'My cousin lives in Odesa.' },
            { word: 'grandparents', ipa: '/ˈɡrænpeərənts/', ua: 'дідусь і бабуся', ex: 'We visit our grandparents on Sunday.' },
            { word: 'friendly', ipa: '/ˈfrendli/', ua: 'дружній', ex: 'Our new classmate is very friendly.' },
            { word: 'hard-working', ipa: '/ˌhɑːd ˈwɜːkɪŋ/', ua: 'працьовитий', ex: 'Anna is a hard-working student.' },
            { word: 'curly', ipa: '/ˈkɜːli/', ua: 'кучерявий', ex: 'He has got short curly hair.' },
            { word: 'patient', ipa: '/ˈpeɪʃnt/', ua: 'терплячий', ex: 'My dad is calm and patient.' },
            { word: 'twin', ipa: '/twɪn/', ua: 'близнюк', ex: 'Mark has a twin brother.' },
            { word: 'share', ipa: '/ʃeə(r)/', ua: 'ділитися', ex: 'Good friends share their snacks.' }
          ],
          reading: {
            title: 'A Busy Weekend with My Family',
            sentences: [
              'My name is Taras, and I have a friendly family.',
              'My mum works as a doctor, and my dad teaches maths.',
              'On Saturdays, my sister Alina and I clean our rooms.',
              'Then we visit our grandparents in a small village.',
              'Grandma bakes apple pie, and Grandpa plays chess with me.',
              'In the evening, we watch a comedy together and laugh a lot.'
            ],
            questions: [
              { q: 'Taras’s dad is a doctor.', options: ['True', 'False'], correct: 1, explain: 'Його мама лікар, а тато викладає математику.' },
              { q: 'What does Taras do with Grandpa?', options: ['Plays football', 'Plays chess', 'Cooks soup'], correct: 1, explain: '"Grandpa plays chess with me."' },
              { q: 'They visit grandparents on Sundays.', options: ['True', 'False'], correct: 1, explain: '"On Saturdays... we visit our grandparents."' }
            ]
          },
          writing: {
            title: 'Шаблон: Опис мого друга або члена родини',
            phrases: ['This is my ...', 'He/She has got ... hair', 'He/She is very ...', 'Every weekend, he/she ...', 'We often ... together'],
            model: 'My best friend is Nazar. He is 11 years old and has got short brown hair. He is very funny and friendly. Every afternoon, we play basketball together.',
            fields: [
              { id: 'person', label: 'Хто це (ім’я та ким тобі є)', placeholder: 'my cousin Marta' },
              { id: 'look', label: 'Зовнішність (hair / eyes)', placeholder: 'long blonde hair and blue eyes' },
              { id: 'trait', label: 'Риси характеру', placeholder: 'kind, clever and creative' },
              { id: 'hobby', label: 'Що робить (Present Simple)', placeholder: 'draws comics and rides a bike' }
            ],
            buildTemplate: (v) => `I want to tell you about ${v.person || '[person]'}.\nHe/She has got ${v.look || '[appearance]'}.\nIn character, he/she is ${v.trait || '[personality]'}.\nIn free time, he/she ${v.hobby || '[activities]'}.\nWe are really happy together!`
          }
        },
        {
          id: 'eng-5-2',
          num: 'Unit 2',
          title: 'School days',
          subtitle: 'Adverbs of frequency • have to • School subjects & routine',
          infographic: 'eng-pres-simple',
          grammar: {
            title: 'Adverbs of frequency & HAVE TO',
            summary: 'Прислівники частоти (always, usually, often, sometimes, never) показують, як часто ми щось робимо. Конструкція have to / has to означає «мусити / доводиться за правилами».',
            formulas: [
              { sign: '+', text: 'I usually wake up at 7:00. • She always does homework.' },
              { sign: '+', text: 'We have to wear a uniform. • He has to study hard.' },
              { sign: '-', text: 'You don’t have to come early. • Do we have to wait?' }
            ],
            tip: 'Місце прислівника: ПЕРЕД основним дієсловом (I often read), але ПІСЛЯ дієслова to be (She is always happy).'
          },
          vocab: [
            { word: 'timetable', ipa: '/ˈtaɪmteɪbl/', ua: 'розклад уроків', ex: 'We have five lessons on our timetable today.' },
            { word: 'break', ipa: '/breɪk/', ua: 'перерва', ex: 'Let’s talk during the break!' },
            { word: 'canteen', ipa: '/kænˈtiːn/', ua: 'їдальня', ex: 'Students eat lunch in the canteen.' },
            { word: 'geography', ipa: '/dʒiˈɒɡrəfi/', ua: 'географія', ex: 'We learn about continents in geography.' },
            { word: 'uniform', ipa: '/ˈjuːnɪfɔːm/', ua: 'шкільна форма', ex: 'Do you have to wear a uniform?' },
            { word: 'arrive', ipa: '/əˈraɪv/', ua: 'прибувати, приходити', ex: 'We arrive at school at 8:15.' },
            { word: 'library', ipa: '/ˈlaɪbrəri/', ua: 'бібліотека', ex: 'The library is quiet and cosy.' },
            { word: 'exam', ipa: '/ɪɡˈzæm/', ua: 'іспит, контрольна', ex: 'Good luck with your English exam!' }
          ],
          reading: {
            title: 'A School Day in Finland',
            sentences: [
              'In Finland, students usually start school at nine o’clock.',
              'They don’t have to wear a school uniform.',
              'Between lessons, pupils always have a fifteen-minute break outside.',
              'At noon, everyone eats a hot healthy lunch in the school canteen.',
              'Students don’t get much homework, so they have time for sports and music.'
            ],
            questions: [
              { q: 'Finnish students have to wear a strict uniform.', options: ['True', 'False'], correct: 1, explain: '"They don’t have to wear a school uniform."' },
              { q: 'How long are the breaks between lessons?', options: ['5 minutes', '15 minutes', '30 minutes'], correct: 1, explain: '"a fifteen-minute break".' }
            ]
          },
          writing: {
            title: 'Шаблон: Мій типовий шкільний день',
            phrases: ['I usually get up at ...', 'My first lesson starts at ...', 'At school, I have to ...', 'My favourite subject is ...', 'After school, I ...'],
            model: 'I usually wake up at 7:15 a.m. School starts at 8:30. I have to do my homework every day, but I don’t have to go to school on Saturdays. My favourite subject is PE!',
            fields: [
              { id: 'wake', label: 'О котрій прокидаєшся', placeholder: '7:15 a.m.' },
              { id: 'favSub', label: 'Улюблений предмет', placeholder: 'English and STEM' },
              { id: 'must', label: 'Що мусиш робити (have to)', placeholder: 'bring my laptop and wear comfortable shoes' },
              { id: 'after', label: 'Що робиш після уроків', placeholder: 'play football with friends' }
            ],
            buildTemplate: (v) => `On school days, I usually get up at ${v.wake || '[time]'}.\nMy favourite school subject is ${v.favSub || '[subject]'}.\nAt my school, students have to ${v.must || '[rule]'}.\nAfter classes, I often ${v.after || '[activity]'}.`
          }
        },
        {
          id: 'eng-5-3',
          num: 'Unit 3',
          title: 'Style',
          subtitle: 'Present Continuous vs Present Simple • Clothes',
          infographic: 'eng-pres-cont',
          grammar: {
            title: 'Present Continuous (am/is/are + V-ing) vs Present Simple',
            summary: 'Present Continuous описує те, що відбувається ПРЯМО ЗАРАЗ (now, at the moment) або те, у що людина одягнена на фото.',
            formulas: [
              { sign: '+', text: 'I am wearing a green hoodie now. • She is smiling.' },
              { sign: '-', text: 'He isn’t wearing a cap today.' },
              { sign: '?', text: 'What are you doing right now? — I’m reading.' }
            ],
            tip: 'Дієслова стану (like, love, want, know, understand) зазвичай НЕ вживаються з -ing!'
          },
          vocab: [
            { word: 'hoodie', ipa: '/ˈhʊdi/', ua: 'худі (кофта з капюшоном)', ex: 'I am wearing a warm hoodie.' },
            { word: 'trainers', ipa: '/ˈtreɪnəz/', ua: 'кросівки', ex: 'These white trainers are comfortable.' },
            { word: 'jacket', ipa: '/ˈdʒækɪt/', ua: 'куртка, піджак', ex: 'Take your jacket, it’s windy.' },
            { word: 'striped', ipa: '/straɪpt/', ua: 'смугастий', ex: 'He likes his striped T-shirt.' },
            { word: 'fashionable', ipa: '/ˈfæʃnəbl/', ua: 'модний', ex: 'Bright colours are fashionable now.' },
            { word: 'scarf', ipa: '/skɑːf/', ua: 'шарф', ex: 'Put on a scarf in winter.' },
            { word: 'sunglasses', ipa: '/ˈsʌnɡlɑːsɪz/', ua: 'сонцезахисні окуляри', ex: 'She is wearing cool sunglasses.' },
            { word: 'comfortable', ipa: '/ˈkʌmftəbl/', ua: 'зручний', ex: 'Jeans are very comfortable.' }
          ],
          reading: {
            title: 'At the School Fashion Show',
            sentences: [
              'Today our school is having an Eco-Fashion Show!',
              'Students usually wear normal jeans, but today everyone is wearing creative outfits.',
              'Look at Olena on the stage: she is wearing a bright yellow jacket and white trainers.',
              'The audience is clapping and taking lots of photos.',
              'Everyone loves the show because the clothes are stylish and recycled.'
            ],
            questions: [
              { q: 'What is Olena wearing on the stage?', options: ['A blue dress', 'A yellow jacket and white trainers', 'A winter coat'], correct: 1, explain: '"she is wearing a bright yellow jacket and white trainers."' },
              { q: 'Students wear creative outfits like this every day.', options: ['True', 'False'], correct: 1, explain: '"Students usually wear normal jeans, but today..."' }
            ]
          },
          writing: {
            title: 'Шаблон: Опис фотографії (What is happening?)',
            phrases: ['In this photo, I can see ...', 'He/She is wearing ...', 'At the moment, they are ...', 'They look very happy!'],
            model: 'In this photo, my friend Bohdan is standing in the park. He is wearing a blue hoodie, grey jeans and black trainers. He is smiling and holding a skateboard!',
            fields: [
              { id: 'who', label: 'Хто на фото і де знаходиться', placeholder: 'my sister is sitting in a café' },
              { id: 'clothes', label: 'У що одягнений/а (is wearing)', placeholder: 'a red sweater and blue jeans' },
              { id: 'action', label: 'Що робить прямо зараз (V-ing)', placeholder: 'drinking hot chocolate and laughing' }
            ],
            buildTemplate: (v) => `In this photo, ${v.who || '[who and where]'}.\nHe/She is wearing ${v.clothes || '[clothes]'}.\nRight now, he/she is ${v.action || '[action]'}.\nThe atmosphere looks great!`
          }
        },
        {
          id: 'eng-5-4',
          num: 'Unit 4',
          title: 'Food',
          subtitle: 'Countable & Uncountable • some/any • much/many',
          infographic: 'eng-count',
          grammar: {
            title: 'Countable vs Uncountable • some / any / much / many',
            summary: 'Злічувані іменники (apples, eggs) мають множину, з ними кажемо How MANY. Незлічувані (water, cheese, rice) НЕ мають множини, з ними кажемо How MUCH.',
            formulas: [
              { sign: '+', text: 'There are some tomatoes. • There is some juice.' },
              { sign: '-', text: 'There aren’t any bananas. • There isn’t any sugar.' },
              { sign: '?', text: 'How many eggs do we need? • How much milk is there?' }
            ],
            tip: 'У проханнях чи пропозиціях їжі ввічливо кажемо SOME навіть у питанні: Would you like some tea?'
          },
          vocab: [
            { word: 'pineapple', ipa: '/ˈpaɪnæpl/', ua: 'ананас', ex: 'Do you like pineapple on pizza?' },
            { word: 'yoghurt', ipa: '/ˈjɒɡət/', ua: 'йогурт', ex: 'I eat yoghurt with berries for breakfast.' },
            { word: 'cucumber', ipa: '/ˈkjuːkʌmbə(r)/', ua: 'огірок', ex: 'Cut two fresh cucumbers for the salad.' },
            { word: 'delicious', ipa: '/dɪˈlɪʃəs/', ua: 'смачний', ex: 'This borscht is delicious!' },
            { word: 'bottle', ipa: '/ˈbɒtl/', ua: 'пляшка', ex: 'We need a bottle of still water.' },
            { word: 'recipe', ipa: '/ˈresəpi/', ua: 'рецепт', ex: 'Follow this simple pancake recipe.' },
            { word: 'healthy', ipa: '/ˈhelθi/', ua: 'корисний для здоров’я', ex: 'Fruit and nuts are healthy snacks.' },
            { word: 'waiter', ipa: '/ˈweɪtə(r)/', ua: 'офіціант', ex: 'The waiter brings the menu.' }
          ],
          reading: {
            title: 'Saturday Smoothie Challenge',
            sentences: [
              'Today Max and Kate want to make a healthy fruit smoothie.',
              'They open the fridge to check the ingredients.',
              'There are some bananas and a lot of strawberries, but there isn’t any milk.',
              '“How much yoghurt have we got?” asks Kate.',
              '“We have got a big cup of yoghurt and some honey!” answers Max.',
              'Five minutes later, their pink smoothie is ready and delicious.'
            ],
            questions: [
              { q: 'Is there any milk in the fridge?', options: ['Yes, there is', 'No, there isn’t'], correct: 1, explain: '"there isn’t any milk."' },
              { q: 'What do they use instead of milk?', options: ['Orange juice', 'Yoghurt and honey', 'Water'], correct: 1, explain: '"a big cup of yoghurt and some honey".' }
            ]
          },
          writing: {
            title: 'Шаблон: Мій улюблений рецепт / сніданок',
            phrases: ['To make ..., you need ...', 'First, wash and cut ...', 'Then mix ... with ...', 'Finally, add some ...', 'Enjoy your meal!'],
            model: 'My favourite breakfast is fruit salad. You need two apples, a banana, some strawberries and a little yoghurt. First, cut the fruit. Then mix everything in a bowl. It is healthy and delicious!',
            fields: [
              { id: 'dish', label: 'Назва страви', placeholder: 'Berry Smoothie' },
              { id: 'ing', label: 'Інгредієнти (some / a few)', placeholder: 'some strawberries, one banana and a cup of yoghurt' },
              { id: 'step1', label: 'Перший крок', placeholder: 'wash the berries and slice the banana' },
              { id: 'step2', label: 'Другий крок', placeholder: 'blend everything together for 1 minute' }
            ],
            buildTemplate: (v) => `How to make ${v.dish || '[dish]'}\nIngredients: You need ${v.ing || '[ingredients]'}.\nInstructions:\n1. First, ${v.step1 || '[step 1]'}.\n2. Then, ${v.step2 || '[step 2]'}.\nIt is super healthy and delicious!`
          }
        },
        {
          id: 'eng-5-5',
          num: 'Unit 5',
          title: 'In the city',
          subtitle: 'Comparatives & Superlatives • Places & Transport',
          infographic: 'eng-comp',
          grammar: {
            title: 'Comparative & Superlative Adjectives',
            summary: 'Щоб порівняти 2 об’єкти, додаємо -er + than (для коротких слів) або more ... than (для довгих). Для найвищого ступеня — the ...-est або the most ...',
            formulas: [
              { sign: '+', text: 'The metro is faster than a bus. • Kyiv is bigger than Lviv.' },
              { sign: '+', text: 'London is more expensive than Krakow.' },
              { sign: '+', text: 'This is the tallest building! • This café is the best!' }
            ],
            tip: 'Винятки: good → better → the best; bad → worse → the worst; far → further → the furthest.'
          },
          vocab: [
            { word: 'square', ipa: '/skweə(r)/', ua: 'площа', ex: 'Independence Square is in the city centre.' },
            { word: 'bridge', ipa: '/brɪdʒ/', ua: 'міст', ex: 'Cross the bridge over the river.' },
            { word: 'museum', ipa: '/mjuˈziːəm/', ua: 'музей', ex: 'The Science Museum is amazing.' },
            { word: 'crowded', ipa: '/ˈkraʊdɪd/', ua: 'людний, переповнений', ex: 'Buses are crowded in the morning.' },
            { word: 'underground', ipa: '/ˈʌndəɡraʊnd/', ua: 'метро', ex: 'The underground is the fastest transport.' },
            { word: 'opposite', ipa: '/ˈɒpəzɪt/', ua: 'навпроти', ex: 'The cinema is opposite the park.' },
            { word: 'traffic', ipa: '/ˈtræfɪk/', ua: 'дорожній рух', ex: 'There is heavy traffic at 5 p.m.' },
            { word: 'peaceful', ipa: '/ˈpiːsfl/', ua: 'спокійний, тихий', ex: 'The botanical garden is very peaceful.' }
          ],
          reading: {
            title: 'Two Cities: Kyiv and York',
            sentences: [
              'Kyiv is the capital of Ukraine and one of the oldest cities in Eastern Europe.',
              'It has wide streets, golden churches, and the deepest metro station in the world, Arsenalna.',
              'York in England is smaller and quieter than Kyiv, but it is very famous for its medieval walls.',
              'In York, walking is easier than driving because the old streets are narrow.',
              'Both cities are wonderful places for tourists!'
            ],
            questions: [
              { q: 'Which city is smaller?', options: ['Kyiv', 'York'], correct: 1, explain: '"York in England is smaller and quieter than Kyiv."' },
              { q: 'Why is walking better than driving in old York?', options: ['There are no cars', 'The old streets are narrow', 'There are no bridges'], correct: 1, explain: '"because the old streets are narrow."' }
            ]
          },
          writing: {
            title: 'Шаблон: Порівняння двох місць у моєму місті',
            phrases: ['... is bigger/older than ...', '... is more modern/interesting than ...', 'The best place in my town is ...', 'It is opposite / next to ...'],
            model: 'My town has two great parks. Central Park is bigger and noisier than Eco Park. However, Eco Park is cleaner and the most peaceful place for cycling.',
            fields: [
              { id: 'place1', label: 'Перше місце', placeholder: 'Kyiv' },
              { id: 'place2', label: 'Друге місце', placeholder: 'my hometown' },
              { id: 'comp', label: 'Порівняння (-er than / more ... than)', placeholder: 'larger and noisier than' },
              { id: 'best', label: 'Найкраще місце (the best / the most ...)', placeholder: 'the green park near the river' }
            ],
            buildTemplate: (v) => `Comparing Places:\n${v.place1 || '[Place 1]'} is ${v.comp || '[comparative]'} ${v.place2 || '[Place 2]'}.\nIn my opinion, the best place to visit is ${v.best || '[best place]'}.\nYou should definitely go there!`
          }
        },
        {
          id: 'eng-5-6',
          num: 'Unit 6',
          title: 'Going wild',
          subtitle: 'Past Simple (was/were, regular & irregular) • Nature & Animals',
          infographic: 'eng-past',
          grammar: {
            title: 'Past Simple (was/were, V-ed / V2)',
            summary: 'Past Simple описує завершені дії у минулому (yesterday, last week, ago). Правильні дієслова отримують -ed, а неправильні мають особливу 2-гу форму (go → went, see → saw).',
            formulas: [
              { sign: '+', text: 'We visited the Carpathians. • I saw a deer in the forest.' },
              { sign: '-', text: 'We didn’t see any bears. (дієслово без -ed / у V1!)' },
              { sign: '?', text: 'Did you enjoy the trip? • Were you scared? — No, I wasn’t.' }
            ],
            tip: 'Дієслово BE у минулому: I/he/she/it WAS, we/you/they WERE. Для них слово DID не потрібне!'
          },
          vocab: [
            { word: 'wildlife', ipa: '/ˈwaɪldlaɪf/', ua: 'дика природа', ex: 'We watched a film about African wildlife.' },
            { word: 'waterfall', ipa: '/ˈwɔːtəfɔːl/', ua: 'водоспад', ex: 'They swam near a cold waterfall.' },
            { word: 'eagle', ipa: '/ˈiːɡl/', ua: 'орел', ex: 'An eagle flew high above the mountains.' },
            { word: 'dangerous', ipa: '/ˈdeɪndʒərəs/', ua: 'небезпечний', ex: 'Some snakes are dangerous.' },
            { word: 'explore', ipa: '/ɪkˈsplɔː(r)/', ua: 'досліджувати', ex: 'We explored a dark cave yesterday.' },
            { word: 'footprint', ipa: '/ˈfʊtprɪnt/', ua: 'слід (від лапи/ноги)', ex: 'Look! Are these fox footprints?' },
            { word: 'desert', ipa: '/ˈdezət/', ua: 'пустеля', ex: 'Camels can live in a hot desert.' },
            { word: 'survive', ipa: '/səˈvaɪv/', ua: 'виживати', ex: 'Polar bears survive in freezing weather.' }
          ],
          reading: {
            title: 'An Adventure in the Carpathians',
            sentences: [
              'Last July, my family went to the Carpathian Mountains for five days.',
              'The weather was sunny and warm on the first day.',
              'We walked along a forest path and saw a fast mountain waterfall.',
              'Suddenly, we heard a noise in the bushes, but it wasn’t a bear — it was a small hedgehog!',
              'We took lots of photos and didn’t want to leave.'
            ],
            questions: [
              { q: 'When did the family go to the mountains?', options: ['Last winter', 'Last July', 'Yesterday'], correct: 1, explain: '"Last July, my family went..."' },
              { q: 'What animal did they see in the bushes?', options: ['A bear', 'A hedgehog', 'An eagle'], correct: 1, explain: '"it was a small hedgehog!"' }
            ]
          },
          writing: {
            title: 'Шаблон: Моя пригода на природі (Листівка з подорожі)',
            phrases: ['Last summer / weekend, I went to ...', 'The weather was ...', 'We saw ... and explored ...', 'I didn’t ...', 'It was unforgettable!'],
            model: 'Last weekend, I went to a national park with my class. The weather was sunny. We walked near a lake and saw wild ducks. We didn’t use our phones all day. It was awesome!',
            fields: [
              { id: 'when', label: 'Коли (Last week / summer)', placeholder: 'Last August' },
              { id: 'where', label: 'Куди їздив/ла (went to)', placeholder: 'the forest near my village' },
              { id: 'weather', label: 'Яка була погода (was)', placeholder: 'warm and breezy' },
              { id: 'saw', label: 'Що бачили / робили (V2)', placeholder: 'climbed a hill and saw a squirrel' }
            ],
            buildTemplate: (v) => `My Nature Adventure\n${v.when || '[When]'}, I went to ${v.where || '[place]'}.\nThe weather was ${v.weather || '[weather]'}.\nWe ${v.saw || '[activities in Past Simple]'}.\nI really enjoyed the trip!`
          }
        },
        {
          id: 'eng-5-7',
          num: 'Unit 7',
          title: 'Digital world',
          subtitle: 'Past Simple irregulars • Indefinite pronouns • Technology',
          infographic: 'eng-past',
          grammar: {
            title: 'Irregular Past Simple & Pronouns (something / anything / nothing)',
            summary: 'Закріплюємо неправильні дієслова у Past Simple (buy→bought, send→sent, write→wrote, find→found) та вчимо займенники для невідомих речей і людей.',
            formulas: [
              { sign: '+', text: 'I bought a new mouse. • Someone sent me a link.' },
              { sign: '-', text: 'I didn’t download anything strange.' },
              { sign: '?', text: 'Did anybody call you? • Is there anything in the folder?' }
            ],
            tip: 'SOME- у ствердженні (something), ANY- у питанні та запереченні (anything), NO- коли вже є заперечення без not (nothing happened).'
          },
          vocab: [
            { word: 'keyboard', ipa: '/ˈkiːbɔːd/', ua: 'клавіатура', ex: 'Type your password on the keyboard.' },
            { word: 'download', ipa: '/ˌdaʊnˈləʊd/', ua: 'завантажувати', ex: 'I downloaded a cool puzzle app.' },
            { word: 'screen', ipa: '/skriːn/', ua: 'екран', ex: 'Don’t look at the screen before sleep.' },
            { word: 'message', ipa: '/ˈmesɪdʒ/', ua: 'повідомлення', ex: 'She sent me a voice message.' },
            { word: 'charger', ipa: '/ˈtʃɑːdʒə(r)/', ua: 'зарядний пристрій', ex: 'My phone battery is low, I need a charger.' },
            { word: 'upload', ipa: '/ˌʌpˈləʊd/', ua: 'вивантажувати в мережу', ex: 'He uploaded his video yesterday.' },
            { word: 'website', ipa: '/ˈwebsaɪt/', ua: 'вебсайт', ex: 'This educational website is very useful.' },
            { word: 'invent', ipa: '/ɪnˈvent/', ua: 'винаходити', ex: 'Tim Berners-Lee invented the World Wide Web.' }
          ],
          reading: {
            title: 'A Day Without Gadgets',
            sentences: [
              'Last Sunday, our teacher gave us a challenge: spend one whole day without smartphones.',
              'In the morning, I felt bored because I didn’t watch anything on YouTube.',
              'Then my brother found an old board game in the cupboard.',
              'We played for two hours and laughed together.',
              'In the evening, I wrote a short story in my notebook and felt very relaxed.'
            ],
            questions: [
              { q: 'What did the brother find in the cupboard?', options: ['A new charger', 'An old board game', 'A tablet'], correct: 1, explain: '"found an old board game in the cupboard."' },
              { q: 'The author felt stressed in the evening.', options: ['True', 'False'], correct: 1, explain: '"felt very relaxed."' }
            ]
          },
          writing: {
            title: 'Шаблон: Відгук про улюблений додаток або гру',
            phrases: ['Yesterday I tried ...', 'You can use it to ...', 'The best feature is ...', 'I recommend it because ...'],
            model: 'My favourite learning app is Duolingo. Last month I downloaded it on my phone. It helps me practise English words every day for ten minutes. I recommend it to everyone!',
            fields: [
              { id: 'app', label: 'Назва додатка чи сайту', placeholder: 'Scratch' },
              { id: 'when', label: 'Коли вперше спробував/ла', placeholder: 'Last semester' },
              { id: 'what', label: 'Що там можна робити', placeholder: 'create animations and simple games' },
              { id: 'why', label: 'Чому подобається', placeholder: 'it is creative and fun' }
            ],
            buildTemplate: (v) => `App Review: ${v.app || '[App Name]'}\n${v.when || '[When]'}, I started using ${v.app || '[App]'}.\nWith this tool, you can ${v.what || '[features]'}.\nI really like it because ${v.why || '[reason]'}.`
          }
        },
        {
          id: 'eng-5-8',
          num: 'Unit 8',
          title: 'Be active!',
          subtitle: 'be going to & will • Sports & Hobbies',
          infographic: 'eng-future',
          grammar: {
            title: 'Future: BE GOING TO vs WILL',
            summary: 'Вживаємо BE GOING TO + V1 для заздалегідь запланованих намірів. WILL + V1 вживаємо для спонтанних рішень прямо зараз або прогнозів (I think it will rain).',
            formulas: [
              { sign: '+', text: 'I am going to join the swimming club next week. (план)' },
              { sign: '+', text: 'Look at the dark clouds — it’s going to rain!' },
              { sign: '+', text: 'I think our team will win the match! (думка)' }
            ],
            tip: 'Після will і going to завжди стоїть початкова форма дієслова (V1) без -s і без -ing!'
          },
          vocab: [
            { word: 'cycling', ipa: '/ˈsaɪklɪŋ/', ua: 'велоспорт', ex: 'Cycling in the park keeps you fit.' },
            { word: 'stadium', ipa: '/ˈsteɪdiəm/', ua: 'стадіон', ex: 'Thousands of fans came to the stadium.' },
            { word: 'champion', ipa: '/ˈtʃæmpiən/', ua: 'чемпіон', ex: 'She wants to become an Olympic champion.' },
            { word: 'equipment', ipa: '/ɪˈkwɪpmənt/', ua: 'спорядження', ex: 'You need a helmet and knee pads.' },
            { word: 'compete', ipa: '/kəmˈpiːt/', ua: 'змагатися', ex: 'Ten schools will compete on Saturday.' },
            { word: 'stretch', ipa: '/stretʃ/', ua: 'розтягуватися, розминатися', ex: 'Always stretch before running.' },
            { word: 'match', ipa: '/mætʃ/', ua: 'матч, гра', ex: 'The volleyball match starts at 4 p.m.' },
            { word: 'energetic', ipa: '/ˌenəˈdʒetɪk/', ua: 'енергійний', ex: 'Morning exercise makes me energetic.' }
          ],
          reading: {
            title: 'Our School Sports Day',
            sentences: [
              'Next Friday, our school is going to organize a big Sports Day.',
              'My class is going to compete in relay races and basketball.',
              'My friend Ivan is training every evening because he wants to run fast.',
              'I think Class 5-A will be strong, but our team will do our best!',
              'After the games, everyone is going to drink fresh lemonade.'
            ],
            questions: [
              { q: 'When is the Sports Day?', options: ['Yesterday', 'Next Friday', 'Next month'], correct: 1, explain: '"Next Friday, our school is going to organize..."' },
              { q: 'Why is Ivan training every evening?', options: ['To play chess', 'Because he wants to run fast', 'To sing'], correct: 1, explain: '"because he wants to run fast."' }
            ]
          },
          writing: {
            title: 'Шаблон: Мої спортивні плани на вихідні / канікули',
            phrases: ['Next weekend, I am going to ...', 'I am going to wear / take ...', 'My friends and I are going to ...', 'I think it will be ...'],
            model: 'Next Saturday, I am going to go cycling with my dad. I am going to take my helmet and a bottle of water. I think the weather will be sunny and we will have great fun!',
            fields: [
              { id: 'when', label: 'Коли', placeholder: 'This weekend' },
              { id: 'sport', label: 'Яким спортом/активністю займешся (going to)', placeholder: 'play table tennis with my cousin' },
              { id: 'gear', label: 'Що візьмеш із собою', placeholder: 'my sports trainers and water' },
              { id: 'pred', label: 'Твій прогноз (I think it will...)', placeholder: 'be exciting and energetic' }
            ],
            buildTemplate: (v) => `My Active Plans\n${v.when || '[When]'}, I am going to ${v.sport || '[activity]'}.\nI am going to take ${v.gear || '[equipment]'}.\nI think it will ${v.pred || '[prediction]'}!`
          }
        },
        {
          id: 'eng-5-9',
          num: 'Unit 9',
          title: 'Home sweet home!',
          subtitle: 'Present Perfect (just, already, yet) • Rooms & Chores',
          infographic: 'eng-perf',
          grammar: {
            title: 'Present Perfect: HAVE / HAS + V3',
            summary: 'Present Perfect показує результат у теперішньому часі: дія вже відбулася, і ми бачимо її підсумок зараз (кімната чиста!). Час дії НЕ вказуємо.',
            formulas: [
              { sign: '+', text: 'I have just tidied my desk. • She has already washed the dishes.' },
              { sign: '-', text: 'He hasn’t taken out the rubbish yet.' },
              { sign: '?', text: 'Have you cleaned your room yet? — Yes, I have!' }
            ],
            tip: 'JUST і ALREADY ставимо між have/has та V3; YET — завжди в самому КІНЦІ заперечення чи питання!'
          },
          vocab: [
            { word: 'furniture', ipa: '/ˈfɜːnɪtʃə(r)/', ua: 'меблі', ex: 'We bought new furniture for the living room.' },
            { word: 'cupboard', ipa: '/ˈkʌbəd/', ua: 'шафа (кухонна)', ex: 'Put the plates in the cupboard.' },
            { word: 'tidy up', ipa: '/ˈtaɪdi ʌp/', ua: 'прибирати', ex: 'I have already tidied up my bedroom.' },
            { word: 'rubbish', ipa: '/ˈrʌbɪʃ/', ua: 'сміття', ex: 'Don’t forget to take out the rubbish.' },
            { word: 'balcony', ipa: '/ˈbælkəni/', ua: 'балкон', ex: 'There are flowers on the balcony.' },
            { word: 'cosy', ipa: '/ˈkəʊzi/', ua: 'затишний', ex: 'Our kitchen is small but very cosy.' },
            { word: 'carpet', ipa: '/ˈkɑːpɪt/', ua: 'килим', ex: 'There is a soft carpet on the floor.' },
            { word: 'chores', ipa: '/tʃɔːz/', ua: 'хатні обов’язки', ex: 'Sharing chores helps the whole family.' }
          ],
          reading: {
            title: 'Getting Ready for Guests',
            sentences: [
              'Today is Mum’s birthday, and our cousins are coming at 6 o’clock.',
              'Everyone is helping with the household chores.',
              'I have already vacuumed the carpet and watered the plants.',
              'My dad has just baked a chocolate cake in the kitchen.',
              'We haven’t blown up the balloons yet, so let’s do it right now!'
            ],
            questions: [
              { q: 'Who baked the chocolate cake?', options: ['The author', 'Dad', 'Cousins'], correct: 1, explain: '"My dad has just baked a chocolate cake."' },
              { q: 'Have they blown up the balloons yet?', options: ['Yes, they have', 'No, they haven’t'], correct: 1, explain: '"We haven’t blown up the balloons yet."' }
            ]
          },
          writing: {
            title: 'Шаблон: Записка про виконані хатні справи (To-Do Note)',
            phrases: ['Hi Mum/Dad,', 'I have already ...', 'I have just ...', 'I haven’t ... yet, because ...', 'See you soon!'],
            model: 'Hi Mum! I am at home now. I have already done my English homework and tidied my desk. I have just fed our cat. I haven’t walked the dog yet, I will go at 5 p.m. Love, Mia.',
            fields: [
              { id: 'to', label: 'Кому записка', placeholder: 'Mum' },
              { id: 'done1', label: 'Що вже зроблено (have already + V3)', placeholder: 'washed the dishes and cleaned my room' },
              { id: 'done2', label: 'Що щойно зроблено (have just + V3)', placeholder: 'watered the flowers' },
              { id: 'notYet', label: 'Що ще не зроблено (haven’t ... yet)', placeholder: 'taken out the rubbish' }
            ],
            buildTemplate: (v) => `Hi ${v.to || '[Name]'}!\nQuick update from home:\n✔ I have already ${v.done1 || '[task 1]'}.\n✔ I have just ${v.done2 || '[task 2]'}.\n⏳ I haven't ${v.notYet || '[task 3]'} yet — I'll do it soon!\nSee you later!`
          }
        }
      ]
    },
    '7': {
      label: '7 клас (НУШ)',
      subtitle: 'Рівень A2+ • Комунікація, спорт, технології та Україна у світі',
      topics: [
        {
          id: 'eng-7-1',
          num: 'Unit 1',
          title: 'Me, my family and friends',
          subtitle: 'Personality traits, social media profiles & Present Simple/Continuous',
          infographic: 'eng-pres-cont',
          grammar: {
            title: 'Present Simple vs Present Continuous (State & Action verbs)',
            summary: 'У 7 класі розрізняємо постійні риси та регулярні дії (Present Simple) від тимчасових ситуацій цього тижня/моменту (Present Continuous).',
            formulas: [
              { sign: '+', text: 'I usually stay calm, but today I’m feeling nervous.' },
              { sign: '+', text: 'She knows three languages. (know — дієслово стану, без -ing!)' },
              { sign: '?', text: 'What are you working on this week?' }
            ],
            tip: 'Дієслова почуттів і думок (believe, know, prefer, hate, remember) не вживаються в Continuous!'
          },
          vocab: [
            { word: 'reliable', ipa: '/rɪˈlaɪəbl/', ua: 'надійний', ex: 'A reliable friend always keeps promises.' },
            { word: 'generous', ipa: '/ˈdʒenərəs/', ua: 'щедрий', ex: 'She is generous and loves helping others.' },
            { word: 'get on well', ipa: '/ɡet ɒn wel/', ua: 'добре ладнати', ex: 'I get on well with my classmates.' },
            { word: 'confidence', ipa: '/ˈkɒnfɪdəns/', ua: 'впевненість у собі', ex: 'Public speaking builds confidence.' },
            { word: 'outgoing', ipa: '/ˈaʊtɡəʊɪŋ/', ua: 'товариський, відкритий', ex: 'Outgoing teens make friends easily.' },
            { word: 'profile', ipa: '/ˈprəʊfaɪl/', ua: 'профіль (у соцмережі)', ex: 'Keep your online profile private.' },
            { word: 'honest', ipa: '/ˈɒnɪst/', ua: 'чесний', ex: 'Thank you for being honest with me.' },
            { word: 'support', ipa: '/səˈpɔːt/', ua: 'підтримувати / підтримка', ex: 'True friends support each other.' }
          ],
          reading: {
            title: 'What Makes a True Friend in the Digital Age?',
            sentences: [
              'Today teenagers spend lots of time chatting online, so friendship looks a bit different from the past.',
              'However, the main values stay the same: honesty, kindness, and trust.',
              'A true friend does not just like your photos on Instagram.',
              'They listen carefully when you are having a tough day and respect your privacy.',
              'Remember: having three reliable friends is much better than having five hundred online followers.'
            ],
            questions: [
              { q: 'According to the text, what are the main values of friendship?', options: ['Popularity and likes', 'Honesty, kindness, and trust', 'Expensive gifts'], correct: 1, explain: '"the main values stay the same: honesty, kindness, and trust."' },
              { q: 'Having 500 online followers is better than 3 real friends.', options: ['True', 'False'], correct: 1, explain: 'Текст наголошує, що 3 надійних друга цінніші за 500 підписників.' }
            ]
          },
          writing: {
            title: 'Шаблон: Пост-знайомство для міжнародного шкільного проєкту',
            phrases: ['I’d like to introduce myself...', 'Friends say I am ...', 'At the moment, I am learning ...', 'In my free time, I enjoy ...'],
            model: 'Hi everyone! I’m Maksym from Vinnytsia. Friends say I am reliable and curious. At the moment, I am preparing a STEM project about eco-houses. Looking forward to chatting with you!',
            fields: [
              { id: 'name', label: 'Ім’я та місто', placeholder: 'Kateryna from Cherkasy' },
              { id: 'traits', label: 'Який ти за характером', placeholder: 'sociable, creative and honest' },
              { id: 'now', label: 'Чим займаєшся зараз (Present Continuous)', placeholder: 'working on a school newspaper' },
              { id: 'enjoy', label: 'Чим захоплюєшся', placeholder: 'photography and volleyball' }
            ],
            buildTemplate: (v) => `Hello! I am ${v.name || '[Name and City]'}.\nPeople who know me say I am ${v.traits || '[traits]'}.\nThis month, I am ${v.now || '[current project]'}.\nIn my free time, I really enjoy ${v.enjoy || '[hobbies]'}.\nLet's be friends!`
          }
        },
        {
          id: 'eng-7-2',
          num: 'Unit 2',
          title: 'Free time, Cinema & Hobbies',
          subtitle: 'Past Simple vs Past Continuous • Film genres & clubs',
          infographic: 'eng-past',
          grammar: {
            title: 'Past Simple vs Past Continuous (when / while)',
            summary: 'Past Continuous (was/were + V-ing) описує довгий процес у минулому (фонову дію), який перервала коротка подія у Past Simple.',
            formulas: [
              { sign: '+', text: 'I was watching a sci-fi film when the lights went out.' },
              { sign: '+', text: 'While we were painting, my friend took a photo.' },
              { sign: '?', text: 'What were you doing at 7 p.m. yesterday?' }
            ],
            tip: 'Після WHILE найчастіше йде довга дія (was/were + V-ing), а після WHEN — коротка подія (V2)!'
          },
          vocab: [
            { word: 'science fiction', ipa: '/ˌsaɪəns ˈfɪkʃn/', ua: 'наукова фантастика', ex: 'Science fiction films show future worlds.' },
            { word: 'plot', ipa: '/plɒt/', ua: 'сюжет', ex: 'The plot of this book is thrilling.' },
            { word: 'special effects', ipa: '/ˌspeʃl ɪˈfekts/', ua: 'спецефекти', ex: 'The special effects looked realistic.' },
            { word: 'drama club', ipa: '/ˈdrɑːmə klʌb/', ua: 'театральний гурток', ex: 'She joined the school drama club.' },
            { word: 'pottery', ipa: '/ˈpɒtəri/', ua: 'гончарство', ex: 'Pottery helps you relax after tests.' },
            { word: 'character', ipa: '/ˈkærəktə(r)/', ua: 'персонаж', ex: 'Who is your favourite movie character?' },
            { word: 'review', ipa: '/rɪˈvjuː/', ua: 'відгук, рецензія', ex: 'I read a great review before watching.' },
            { word: 'soundtrack', ipa: '/ˈsaʊndtræk/', ua: 'саундтрек', ex: 'The soundtrack was unforgettable.' }
          ],
          reading: {
            title: 'My First Animation Club',
            sentences: [
              'Last autumn, I wanted to try a new hobby and joined an animation club.',
              'At our first meeting, everyone was drawing funny cartoon characters.',
              'While I was sketching a tiny robot, our mentor showed us how stop-motion works.',
              'We used smartphones to take two hundred photos of clay figures!',
              'When we finally played the short film, everyone cheered loudly.'
            ],
            questions: [
              { q: 'What technique did they use to make the short film?', options: ['3D printing', 'Stop-motion with clay figures', 'Live actors'], correct: 1, explain: '"showed us how stop-motion works... photos of clay figures."' },
              { q: 'How many photos did they take?', options: ['20', '200', '2000'], correct: 1, explain: '"take two hundred photos".' }
            ]
          },
          writing: {
            title: 'Шаблон: Короткий відгук про фільм або книгу (Review)',
            phrases: ['Recently I watched/read ...', 'It is a ... (genre)', 'The story is about ...', 'I loved the ...', 'I definitely recommend it to ...'],
            model: 'Recently I watched "Mavka. The Forest Song". It is a fantasy animated film. The story is about protecting nature and friendship. I loved the soundtrack and bright colours. I recommend it to all teens!',
            fields: [
              { id: 'title', label: 'Назва фільму/мультфільму/книги', placeholder: 'Spider-Man: Into the Spider-Verse' },
              { id: 'genre', label: 'Жанр', placeholder: 'an action animation' },
              { id: 'plot', label: 'Про що сюжет (1–2 речення)', placeholder: 'a teenager who gets superpowers and meets heroes from other worlds' },
              { id: 'best', label: 'Що сподобалось найбільше', placeholder: 'the unique art style and amazing soundtrack' }
            ],
            buildTemplate: (v) => `My Review: ${v.title || '[Title]'}\nRecently I watched "${v.title || '[Title]'}". It is ${v.genre || '[genre]'}.\nThe plot is about ${v.plot || '[short plot]'}.\nWhat I liked most was ${v.best || '[favourite part]'}.\nI would recommend it to anyone who loves good stories!`
          }
        },
        {
          id: 'eng-7-3',
          num: 'Unit 3',
          title: 'Sports & Healthy Lifestyle',
          subtitle: 'Modal verbs (must, should, have to) • Olympic spirit',
          infographic: 'eng-b1-modals',
          grammar: {
            title: 'Modals: SHOULD / MUST / HAVE TO',
            summary: 'SHOULD дає дружню пораду («варто»). MUST означає суворий обов’язок або правило, а MUSTN’T — сувору заборону («не можна!»).',
            formulas: [
              { sign: '+', text: 'You should drink more water. • Athletes must train safely.' },
              { sign: '-', text: 'You shouldn’t skip breakfast. • You mustn’t run near the pool.' },
              { sign: '?', text: 'Should I join the volleyball team?' }
            ],
            tip: 'Різниця: mustn’t = ЗАБОРОНЕНО; don’t have to = НЕ ОБОВ’ЯЗКОВО (можеш, якщо хочеш).'
          },
          vocab: [
            { word: 'tournament', ipa: '/ˈtʊənəmənt/', ua: 'турнір', ex: 'Our school won the chess tournament.' },
            { word: 'referee', ipa: '/ˌrefəˈriː/', ua: 'суддя (у спорті)', ex: 'The referee blew the whistle.' },
            { word: 'injury', ipa: '/ˈɪndʒəri/', ua: 'травма', ex: 'Warming up prevents sports injuries.' },
            { word: 'balanced diet', ipa: '/ˈbælənst ˈdaɪət/', ua: 'збалансоване харчування', ex: 'A balanced diet gives energy.' },
            { word: 'stamina', ipa: '/ˈstæmɪnə/', ua: 'витривалість', ex: 'Swimming improves your stamina.' },
            { word: 'medal', ipa: '/ˈmedl/', ua: 'медаль', ex: 'Ukrainian athletes won many gold medals.' },
            { word: 'keep fit', ipa: '/kiːp fɪt/', ua: 'підтримувати форму', ex: 'Jogging helps me keep fit.' },
            { word: 'coach', ipa: '/kəʊtʃ/', ua: 'тренер', ex: 'Our coach gives great advice.' }
          ],
          reading: {
            title: 'Why Sleep Is a Superpower for Athletes',
            sentences: [
              'Many teenagers think that training for hours is enough to win competitions.',
              'However, sports doctors say that sleep is just as important as exercise.',
              'When you sleep eight to nine hours, your muscles recover and your brain gets faster.',
              'If you feel tired, you shouldn’t drink energy drinks — you should rest properly.',
              'A healthy routine includes sport, good food, and plenty of sleep.'
            ],
            questions: [
              { q: 'How many hours should teenagers sleep according to the text?', options: ['4–5 hours', '8–9 hours', '12 hours'], correct: 1, explain: '"sleep eight to nine hours".' },
              { q: 'Doctors recommend drinking energy drinks when tired.', options: ['True', 'False'], correct: 1, explain: '"you shouldn’t drink energy drinks."' }
            ]
          },
          writing: {
            title: 'Шаблон: Поради щодо здорового способу життя (Health Tips)',
            phrases: ['If you want to keep fit, you should ...', 'You shouldn’t ...', 'In the morning, it’s a good idea to ...', 'Remember: you mustn’t ...'],
            model: 'How to stay energetic at school: First, you should sleep 8 hours and eat a healthy breakfast. You shouldn’t use your phone late at night. Also, try to walk or cycle for 30 minutes every day!',
            fields: [
              { id: 'goal', label: 'Мета (keep fit / feel energetic)', placeholder: 'stay healthy and active' },
              { id: 'should1', label: 'Корисна порада 1 (you should)', placeholder: 'do morning stretching and drink water' },
              { id: 'shouldnt', label: 'Чого уникати (you shouldn’t)', placeholder: 'eat too much fast food or sit all day' },
              { id: 'sport', label: 'Який вид спорту радите', placeholder: 'swimming or cycling twice a week' }
            ],
            buildTemplate: (v) => `Top Tips to ${v.goal || '[Goal]'}\n1. You should ${v.should1 || '[good habit]'}.\n2. You shouldn't ${v.shouldnt || '[bad habit]'}.\n3. Try ${v.sport || '[sport activity]'} — your body will thank you!`
          }
        },
        {
          id: 'eng-7-4',
          num: 'Unit 4',
          title: 'Technology, Travel & Ukraine',
          subtitle: 'Present Perfect vs Past Simple • Cyber safety & Eco-travel',
          infographic: 'eng-perf',
          grammar: {
            title: 'Present Perfect vs Past Simple',
            summary: 'Використовуємо Present Perfect (have/has + V3) для життєвого досвіду БЕЗ точного часу (ever, never, already). Коли називаємо ТОЧНИЙ час у минулому (in 2023, last month) — переходимо на Past Simple!',
            formulas: [
              { sign: '?', text: 'Have you ever visited Bakota? — Yes, I have.' },
              { sign: '+', text: 'I went there last summer. (є точний час → Past Simple!)' },
              { sign: '+', text: 'Ukraine has developed amazing digital apps like Diia.' }
            ],
            tip: 'Ever (коли-небудь) ставимо у питанні: Have you ever tried...? Never (ніколи) — у ствердженні без not: I have never been to Japan.'
          },
          vocab: [
            { word: 'landmark', ipa: '/ˈlændmɑːk/', ua: 'визначна пам’ятка', ex: 'Sophia Cathedral is a famous landmark.' },
            { word: 'cybersecurity', ipa: '/ˌsaɪbəsɪˈkjʊərəti/', ua: 'кібербезпека', ex: 'Strong passwords improve cybersecurity.' },
            { word: 'eco-friendly', ipa: '/ˌiːkəʊ ˈfrendli/', ua: 'екологічний', ex: 'Trains are more eco-friendly than planes.' },
            { word: 'experience', ipa: '/ɪkˈspɪəriəns/', ua: 'досвід, враження', ex: 'Travelling gives unforgettable experiences.' },
            { word: 'heritage', ipa: '/ˈherɪtɪdʒ/', ua: 'спадщина', ex: 'We are proud of our cultural heritage.' },
            { word: 'guidebook', ipa: '/ˈɡaɪdbʊk/', ua: 'путівник', ex: 'Download a digital guidebook before the trip.' },
            { word: 'protect', ipa: '/prəˈtekt/', ua: 'захищати', ex: 'We must protect our natural parks.' },
            { word: 'destination', ipa: '/ˌdestɪˈneɪʃn/', ua: 'місце призначення', ex: 'Odesa was our summer destination.' }
          ],
          reading: {
            title: 'Discovering Bakota: Ukraine’s Hidden Gem',
            sentences: [
              'Have you ever seen a place that looks like a sea in the middle of hills?',
              'Bakota Bay on the Dnister River is one of the most peaceful landmarks in Ukraine.',
              'Last summer, thousands of eco-tourists visited this region.',
              'Visitors walked to an ancient rock monastery and watched breathtaking sunsets.',
              'Even if you haven’t travelled there yet, add Bakota to your travel bucket list!'
            ],
            questions: [
              { q: 'Where is Bakota Bay located?', options: ['By the Black Sea', 'On the Dnister River', 'In the Carpathians'], correct: 1, explain: '"Bakota Bay on the Dnister River".' },
              { q: 'What can tourists see there?', options: ['A modern skyscraper', 'An ancient rock monastery and sunsets', 'A desert'], correct: 1, explain: '"an ancient rock monastery and watched breathtaking sunsets."' }
            ]
          },
          writing: {
            title: 'Шаблон: Мій досвід подорожі Україною (Travel Blog)',
            phrases: ['Have you ever visited ...?', 'I went there ...', 'It is famous for ...', 'While there, I saw ...', 'You shouldn’t miss ...'],
            model: 'Have you ever visited Kamianets-Podilskyi? I went there two years ago with my family. It is famous for its old fortress above a canyon. You shouldn’t miss the sunset view from the bridge!',
            fields: [
              { id: 'place', label: 'Місто або природне місце', placeholder: 'Synevyr Lake' },
              { id: 'when', label: 'Коли там був/була (Past Simple)', placeholder: 'last July' },
              { id: 'famous', label: 'Чим воно відоме (famous for)', placeholder: 'clean mountain air and deep blue water' },
              { id: 'mustSee', label: 'Що порадиш побачити', placeholder: 'the wooden bridge and forest trails' }
            ],
            buildTemplate: (v) => `Travel Note: ${v.place || '[Place]'}\nHave you ever visited ${v.place || '[Place]'}? I went there ${v.when || '[when]'}.\nThis destination is famous for ${v.famous || '[reason]'}.\nWhen you go there, you shouldn't miss ${v.mustSee || '[highlight]'}!`
          }
        }
      ]
    },
    '8': {
      label: '8 клас (НУШ)',
      subtitle: 'Рівень B1 • Освіта, ментальне здоров’я, наука, медіаграмотність, екологія',
      topics: [
        {
          id: 'eng-8-1',
          num: 'Unit 1',
          title: 'Personality, Youth & Education',
          subtitle: 'Gerund vs Infinitive • Future goals & learning styles',
          infographic: 'eng-future',
          grammar: {
            title: 'Gerund (V-ing) vs Infinitive (to + V1)',
            summary: 'На рівні B1 важливо знати, після яких дієслів ставимо форму з -ing (enjoy, avoid, suggest, mind, look forward to), а після яких — to + дієслово (decide, hope, plan, promise, want).',
            formulas: [
              { sign: '+', text: 'I enjoy learning languages online. • She avoids wasting time.' },
              { sign: '+', text: 'We decided to launch a coding club. • He hopes to study robotics.' },
              { sign: '+', text: 'Learning (як іменник-підмет) takes patience.' }
            ],
            tip: 'Після прийменників (interested IN, good AT, tired OF) ЗАВЖДИ вживаємо V-ing: I’m good at solving puzzles!'
          },
          vocab: [
            { word: 'resilient', ipa: '/rɪˈzɪliənt/', ua: 'стійкий, витривалий до змін', ex: 'Resilient people learn from their mistakes.' },
            { word: 'ambitious', ipa: '/æmˈbɪʃəs/', ua: 'цілеспрямований, амбітний', ex: 'She has ambitious plans for her career.' },
            { word: 'motivate', ipa: '/ˈməʊtɪveɪt/', ua: 'мотивувати', ex: 'Small wins motivate students to keep going.' },
            { word: 'deadline', ipa: '/ˈdedlaɪn/', ua: 'кінцевий термін', ex: 'Please submit the essay before the deadline.' },
            { word: 'skill', ipa: '/skɪl/', ua: 'навичка', ex: 'Teamwork is an essential 21st-century skill.' },
            { word: 'curiosity', ipa: '/ˌkjʊəriˈɒsəti/', ua: 'допитливість', ex: 'Curiosity leads to scientific discoveries.' },
            { word: 'volunteer', ipa: '/ˌvɒlənˈtɪə(r)/', ua: 'волонтерити / волонтер', ex: 'Many teens volunteer at animal shelters.' },
            { word: 'manage time', ipa: '/ˈmænɪdʒ taɪm/', ua: 'керувати часом', ex: 'A planner helps you manage time effectively.' }
          ],
          reading: {
            title: 'The Pomodoro Trick for Smart Studying',
            sentences: [
              'Do you ever postpone doing homework until late at night?',
              'Many successful students avoid multitasking and use the Pomodoro technique instead.',
              'You set a timer for twenty-five minutes and focus on one task without checking messages.',
              'Then you take a five-minute break to stretch or drink water.',
              'After four rounds, you enjoy taking a longer rest because your brain has worked efficiently.'
            ],
            questions: [
              { q: 'How long is one focus session in the Pomodoro technique?', options: ['10 minutes', '25 minutes', '60 minutes'], correct: 1, explain: '"set a timer for twenty-five minutes."' },
              { q: 'What should you avoid during the focus session?', options: ['Taking notes', 'Checking messages and multitasking', 'Reading'], correct: 1, explain: '"avoid multitasking... without checking messages."' }
            ]
          },
          writing: {
            title: 'Шаблон: Мотиваційний абзац про мої цілі навчання (Personal Statement)',
            phrases: ['I am particularly interested in ...', 'I am good at ...', 'In the future, I plan to ...', 'I believe this skill will help me ...'],
            model: 'I am particularly interested in studying IT and English. I am good at working in a team and solving logic tasks. Next year, I plan to join a robotics competition to improve my practical skills.',
            fields: [
              { id: 'interest', label: 'Що тебе цікавить (interested in + V-ing / noun)', placeholder: 'designing eco-friendly buildings' },
              { id: 'strength', label: 'Твоя сильна сторона (good at + V-ing)', placeholder: 'drawing blueprints and organizing teamwork' },
              { id: 'plan', label: 'Твоя найближча мета (plan to + V1)', placeholder: 'take an online 3D-modelling course' }
            ],
            buildTemplate: (v) => `My Learning Goals\nI am particularly interested in ${v.interest || '[interest]'}.\nI think I am quite good at ${v.strength || '[strength]'}.\nOver the next year, I plan to ${v.plan || '[plan]'} because continuous learning opens great opportunities.`
          }
        },
        {
          id: 'eng-8-2',
          num: 'Unit 2',
          title: 'Science, AI & Inventions',
          subtitle: 'Passive Voice (Present & Past) • Modern technology',
          infographic: 'eng-b1-modals',
          grammar: {
            title: 'Passive Voice (Пасивний стан: am/is/are / was/were + V3)',
            summary: 'Пасивний стан використовуємо, коли важливіша сама ДІЯ або ОБ’ЄКТ, а не хто її виконав (або виконавця позначаємо через BY).',
            formulas: [
              { sign: '+', text: 'Smartphones are used by billions of people every day.' },
              { sign: '+', text: 'The first helicopter was designed by Igor Sikorsky.' },
              { sign: '?', text: 'When was this satellite launched? — In 2022.' }
            ],
            tip: 'Перевірка: якщо підмет САМ виконує дію → Active (Sikorsky designed it). Якщо над підметом виконують дію → Passive (It was designed by Sikorsky).'
          },
          vocab: [
            { word: 'artificial intelligence', ipa: '/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/', ua: 'штучний інтелект', ex: 'Artificial intelligence can analyse huge data.' },
            { word: 'invention', ipa: '/ɪnˈvenʃn/', ua: 'винахід', ex: 'The internet was a revolutionary invention.' },
            { word: 'breakthrough', ipa: '/ˈbreɪkθruː/', ua: 'науковий прорив', ex: 'Clean fusion energy would be a breakthrough.' },
            { word: 'experiment', ipa: '/ɪkˈsperɪmənt/', ua: 'експеримент', ex: 'Experiments were conducted in the lab.' },
            { word: 'sustainable', ipa: '/səˈsteɪnəbl/', ua: 'сталий, екологічно стійкий', ex: 'Solar panels create sustainable energy.' },
            { word: 'device', ipa: '/dɪˈvaɪs/', ua: 'пристрій', ex: 'This medical device saves lives.' },
            { word: 'discover', ipa: '/dɪˈskʌvə(r)/', ua: 'відкривати (існуюче)', ex: 'Who discovered penicillin?' },
            { word: 'accurate', ipa: '/ˈækjərət/', ua: 'точний', ex: 'Always check if AI answers are accurate.' }
          ],
          reading: {
            title: 'Ukrainian Inventors Who Changed the World',
            sentences: [
              'Many world-famous technologies were created by talented Ukrainian engineers and scientists.',
              'For example, the modern helicopter was developed by Igor Sikorsky, who was born in Kyiv.',
              'Today, artificial intelligence and medical devices are also being built by young Ukrainian startups.',
              'One student team created gloves that translate sign language into speech.',
              'Science shows that curiosity and education can turn bold ideas into real inventions.'
            ],
            questions: [
              { q: 'What did Igor Sikorsky develop?', options: ['The submarine', 'The modern helicopter', 'The telegraph'], correct: 1, explain: '"the modern helicopter was developed by Igor Sikorsky."' },
              { q: 'What do the smart gloves created by students do?', options: ['Warm hands', 'Translate sign language into speech', 'Charge phones'], correct: 1, explain: '"translate sign language into speech."' }
            ]
          },
          writing: {
            title: 'Шаблон: Коротка стаття про винахід (Invention Fact File)',
            phrases: ['... is considered one of the greatest inventions.', 'It was invented / developed by ... in ...', 'Today it is used for ...', 'Without it, our life would be ...'],
            model: 'The World Wide Web is one of the greatest inventions in history. It was invented by Tim Berners-Lee in 1989. Today it is used for education, communication and science all over the globe.',
            fields: [
              { id: 'inv', label: 'Назва винаходу', placeholder: 'The 3D Printer' },
              { id: 'who', label: 'Ким / коли створено (was invented by...)', placeholder: 'Chuck Hull in the 1980s' },
              { id: 'use', label: 'Для чого використовується сьогодні (is used to...)', placeholder: 'print medical parts, prototypes and eco-houses' }
            ],
            buildTemplate: (v) => `Invention Spotlight: ${v.inv || '[Invention]'}\n${v.inv || '[Invention]'} is an amazing technological breakthrough.\nIt was first developed by ${v.who || '[inventor and year]'}.\nToday, it is widely used to ${v.use || '[purpose]'}.\nTechnology continues to shape our future!`
          }
        },
        {
          id: 'eng-8-3',
          num: 'Unit 3',
          title: 'Media Literacy, Art & Wellbeing',
          subtitle: 'Conditionals (Zero & First) • Fact-checking & Mental health',
          infographic: 'eng-b1-modals',
          grammar: {
            title: 'Zero & First Conditional (Умовні речення)',
            summary: 'Zero Conditional (If + Present Simple, Present Simple) описує наукові факти й закономірності. First Conditional (If + Present Simple, WILL + V1) описує реальне майбутнє.',
            formulas: [
              { sign: '+', text: 'Zero: If you heat ice, it melts. (завжди так)' },
              { sign: '+', text: 'First: If you verify the source, you won’t believe fake news.' },
              { sign: '?', text: 'What will happen if we take a break from social media?' }
            ],
            tip: 'Увага! Після IF та WHEN майбутній час WILL не ставимо — лише Present Simple: If it rains (НЕ will rain), we will stay inside!'
          },
          vocab: [
            { word: 'reliable source', ipa: '/rɪˈlaɪəbl sɔːs/', ua: 'надійне джерело', ex: 'Always check if the article comes from a reliable source.' },
            { word: 'clickbait', ipa: '/ˈklɪkbeɪt/', ua: 'клікбейт (приманка)', ex: 'Clickbait headlines exaggerate the truth.' },
            { word: 'mindfulness', ipa: '/ˈmaɪndflnəs/', ua: 'усвідомленість, спокій', ex: 'Mindfulness reduces exam stress.' },
            { word: 'misleading', ipa: '/ˌmɪsˈliːdɪŋ/', ua: 'оманливий', ex: 'Edited photos can be misleading.' },
            { word: 'creativity', ipa: '/ˌkriːeɪˈtɪvəti/', ua: 'креативність', ex: 'Reading fiction boosts your creativity.' },
            { word: 'digital detox', ipa: '/ˈdɪdʒɪtl ˈdiːtɒks/', ua: 'цифровий детокс', ex: 'A weekend digital detox improves sleep.' },
            { word: 'opinion', ipa: '/əˈpɪnjən/', ua: 'думка', ex: 'Respect other people’s opinions.' },
            { word: 'inspire', ipa: '/ɪnˈspaɪə(r)/', ua: 'надихати', ex: 'Great art inspires positive change.' }
          ],
          reading: {
            title: 'Three Questions Before You Share a Post',
            sentences: [
              'Every minute, millions of posts are shared on social media.',
              'If a headline sounds shocking or makes you angry, pause for ten seconds.',
              'First, check who published the story and whether other trusted media confirm it.',
              'Second, look at the date — sometimes old photos are used to tell new lies.',
              'If we think critically before clicking “Share”, the internet will become a safer place.'
            ],
            questions: [
              { q: 'What should you do if a headline makes you feel shocked or angry?', options: ['Share it immediately', 'Pause and check the source', 'Delete your account'], correct: 1, explain: '"pause for ten seconds. First, check who published..."' },
              { q: 'Why is checking the date important?', options: ['Old photos are sometimes reused to mislead people', 'Newspapers expire daily', 'To count likes'], correct: 0, explain: '"sometimes old photos are used to tell new lies."' }
            ]
          },
          writing: {
            title: 'Шаблон: Есе-думка «Як почуватися добре онлайн» (Opinion Paragraph)',
            phrases: ['In my opinion, ...', 'If teens ..., they will ...', 'On the other hand, ...', 'To sum up, ...'],
            model: 'In my opinion, social media can be useful if we use it wisely. If teens check facts and limit screen time before bed, they will sleep better and feel calmer. To sum up, balance is the key!',
            fields: [
              { id: 'topic', label: 'Твоя головна теза (In my opinion...)', placeholder: 'media literacy and digital balance are vital for teens' },
              { id: 'cond1', label: 'Умова 1 (If we...)', placeholder: 'verify news sources and avoid clickbait' },
              { id: 'res1', label: 'Результат (we will...)', placeholder: 'make smarter decisions every day' },
              { id: 'summary', label: 'Висновок (To sum up...)', placeholder: 'smart habits protect both our mind and our time' }
            ],
            buildTemplate: (v) => `In my opinion, ${v.topic || '[main idea]'}.\nFor example, if we ${v.cond1 || '[action]'}, we will ${v.res1 || '[result]'}.\nTo sum up, ${v.summary || '[conclusion]'}.`
          }
        },
        {
          id: 'eng-8-4',
          num: 'Unit 4',
          title: 'Environment & Global Citizenship',
          subtitle: 'Relative Clauses (who, which, where) • Zero Waste & Ukraine',
          infographic: 'eng-b1-modals',
          grammar: {
            title: 'Relative Clauses (who / which / that / where)',
            summary: 'Підрядні означальні речення уточнюють, про кого чи про що йдеться, поєднуючи два коротких речення в одне красиве речення рівня B1.',
            formulas: [
              { sign: '+', text: 'WHO — для людей: Volunteers who clean parks help nature.' },
              { sign: '+', text: 'WHICH / THAT — для речей: Plastic which isn’t recycled pollutes oceans.' },
              { sign: '+', text: 'WHERE — для місць: This is the eco-centre where we sort paper.' }
            ],
            tip: 'Не додавай зайвий займенник в кінці: "the bottle which I bought" (НЕ "which I bought it"!).'
          },
          vocab: [
            { word: 'climate change', ipa: '/ˈklaɪmət tʃeɪndʒ/', ua: 'зміна клімату', ex: 'Climate change affects weather worldwide.' },
            { word: 'zero waste', ipa: '/ˌzɪərəʊ ˈweɪst/', ua: 'нуль відходів', ex: 'A zero-waste lifestyle avoids single-use plastic.' },
            { word: 'renewable', ipa: '/rɪˈnjuːəbl/', ua: 'відновлюваний', ex: 'Wind turbines produce renewable power.' },
            { word: 'endangered', ipa: '/ɪnˈdeɪndʒəd/', ua: 'під загрозою зникнення', ex: 'Carpathian lynx is an endangered species.' },
            { word: 'awareness', ipa: '/əˈweənəs/', ua: 'обізнаність', ex: 'Eco-posters raise environmental awareness.' },
            { word: 'reusable', ipa: '/ˌriːˈjuːzəbl/', ua: 'багаторазовий', ex: 'Carry a reusable water bottle to school.' },
            { word: 'community', ipa: '/kəˈmjuːnəti/', ua: 'громада, спільнота', ex: 'Our local community planted 100 trees.' },
            { word: 'biodiversity', ipa: '/ˌbaɪəʊdaɪˈvɜːsəti/', ua: 'біорізноманіття', ex: 'Forests protect Earth’s biodiversity.' }
          ],
          reading: {
            title: 'Zero Waste Starts in Your Backpack',
            sentences: [
              'Many people think that only governments can fight pollution, which is not completely true.',
              'Students who make small eco-friendly choices every day create a huge difference.',
              'Bring a reusable bottle and a lunchbox instead of buying plastic bags.',
              'At school, you can start a paper-recycling corner where classmates collect old notebooks.',
              'Every action counts when we care about Ukraine’s nature and our shared planet.'
            ],
            questions: [
              { q: 'What can students bring to avoid single-use plastic?', options: ['Paper cups', 'A reusable bottle and lunchbox', 'Nothing'], correct: 1, explain: '"Bring a reusable bottle and a lunchbox."' },
              { q: 'Can students make a difference without waiting for governments?', options: ['Yes, small daily choices create a huge difference', 'No'], correct: 0, explain: '"create a huge difference."' }
            ]
          },
          writing: {
            title: 'Шаблон: Пропозиція шкільного екопроєкту (Project Proposal)',
            phrases: ['Our school needs a project that ...', 'Students who join will ...', 'First, we can set up a place where ...', 'As a result, ...'],
            model: 'Our school needs a project that reduces plastic waste. Students who join our Eco-Team will design bright posters and organize battery collection. First, we can create a corner where everyone sorts paper. As a result, our school will become greener!',
            fields: [
              { id: 'proj', label: 'Ідея проєкту (that + action)', placeholder: 'saves electricity and sorts paper in every classroom' },
              { id: 'who', label: 'Хто долучиться (Students who...)', placeholder: 'care about nature and love teamwork' },
              { id: 'where', label: 'Місце дії (where...)', placeholder: 'classes can bring used batteries and paper' },
              { id: 'impact', label: 'Очікуваний результат (As a result...)', placeholder: 'we will reduce waste by 40% this year' }
            ],
            buildTemplate: (v) => `Eco-Project Proposal\nOur school needs an initiative that ${v.proj || '[goal]'}.\nStudents who ${v.who || '[participants]'} can lead this project.\nWe plan to set up a station where ${v.where || '[location/action]'}.\nAs a result, ${v.impact || '[impact]'}!`
          }
        }
      ]
    }
  }
};
