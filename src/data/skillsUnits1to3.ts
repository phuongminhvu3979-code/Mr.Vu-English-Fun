import type { UnitData } from '../types';

type UnitSkillsBundle = Pick<UnitData, 'reading' | 'listening' | 'speaking' | 'grammar' | 'writing'>;

export const UNIT1_SKILLS: UnitSkillsBundle = {
  reading: {
    part1Notice: {
      title: 'School Canteen & Lunch Club Notice',
      noticeType: 'Thông báo nhà trường',
      text: `WELCOME TO SUNRISE SECONDARY SCHOOL CANTEEN!
Dear Grade 6 Students,
Our school canteen is open every weekday from 6:45 a.m. to 4:00 p.m. Every morning, we serve fresh milk, bread, eggs, and warm noodles for breakfast. At lunchtime, from 11:30 a.m. to 12:45 p.m., students can enjoy healthy rice meals with vegetables, soup, and seasonal fruit. Please bring your student card when you buy lunch and always keep the tables clean after eating. On Fridays, we have a special "Green Lunch" with free orange juice for every student who brings a reusable water bottle. Join us for happy, healthy school days!`,
      questions: [
        {
          id: 'u1-r1-q1',
          question: 'When is the school canteen open?',
          options: [
            'From Monday to Friday, 6:45 a.m. to 4:00 p.m.',
            'Every day of the week including Sundays.',
            'Only at lunchtime from 11:30 a.m. to 12:45 p.m.',
            'Only on Friday mornings.',
          ],
          correctIndex: 0,
          explanationVi: 'Thông báo ghi "every weekday from 6:45 a.m. to 4:00 p.m." (các ngày trong tuần từ thứ Hai đến thứ Sáu).',
        },
        {
          id: 'u1-r1-q2',
          question: 'What must students bring when they buy lunch?',
          options: ['A school uniform', 'A student card', 'A textbook', 'A lunch ticket from teachers'],
          correctIndex: 1,
          explanationVi: 'Câu "Please bring your student card when you buy lunch" nêu rõ học sinh cần mang thẻ học sinh.',
        },
        {
          id: 'u1-r1-q3',
          question: 'How can students get free orange juice on Fridays?',
          options: [
            'By eating breakfast early',
            'By cleaning the classroom',
            'By bringing a reusable water bottle',
            'By buying two meals at once',
          ],
          correctIndex: 2,
          explanationVi: 'Thông báo viết: "free orange juice for every student who brings a reusable water bottle" (mang bình nước tái sử dụng).',
        },
        {
          id: 'u1-r1-q4',
          question: 'What should students do after eating in the canteen?',
          options: [
            'Leave their trays on the floor',
            'Keep the tables clean',
            'Stay in the canteen until 5:00 p.m.',
            'Share their student card with friends',
          ],
          correctIndex: 1,
          explanationVi: 'Thông báo nhắc nhở "always keep the tables clean after eating" (luôn giữ bàn sạch sẽ sau khi ăn).',
        },
      ],
    },
    part2Passage: {
      title: "Vernon's School Day at a Boarding School",
      text: `My name is Vernon, and I am twelve years old. I study in Grade 6 at Oakridge Boarding School in the countryside. My school is very big and peaceful because it has green fields, tall trees, and a modern library around the main building. About four hundred students study here, and most of us live in the school dormitories from Monday to Friday.

Every morning, I get up at six thirty, put on my smart blue uniform, and have breakfast with my roommates in the dining hall. Classes start at eight o'clock. I study many interesting subjects such as English, Maths, Science, History, and Art. My favourite subject is Science because we often do exciting experiments in the laboratory with our friendly teacher, Mr. Clark. I rarely forget my calculator or compass because I always pack my school bag the night before.

At midday, we have a one-hour lunch break. In the afternoon, we have two more lessons and then join after-school clubs. I usually play football on the school pitch, while my best friend Leo prefers judo in the gym. In the evening, we do our homework together and chat before bedtime at ten o'clock. I really love my new school because my teachers are helpful and my classmates are like a big family.`,
      questions: [
        {
          id: 'u1-r2-q1',
          statement: 'Oakridge Boarding School is in the noisy city centre.',
          isTrue: false,
          explanationVi: 'Sai (False). Đoạn văn ghi "at Oakridge Boarding School in the countryside" (ở vùng nông thôn) và "very big and peaceful".',
        },
        {
          id: 'u1-r2-q2',
          statement: "Vernon's favourite subject is Science because he likes doing experiments.",
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 2 viết: "My favourite subject is Science because we often do exciting experiments in the laboratory".',
        },
        {
          id: 'u1-r2-q3',
          statement: 'Vernon packs his school bag in the morning before breakfast.',
          isTrue: false,
          explanationVi: 'Sai (False). Vernon chuẩn bị cặp vào tối hôm trước ("I always pack my school bag the night before").',
        },
        {
          id: 'u1-r2-q4',
          statement: 'After lessons in the afternoon, Vernon usually plays football and Leo does judo.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 3 viết: "I usually play football on the school pitch, while my best friend Leo prefers judo in the gym."',
        },
      ],
    },
    part3Signs: [
      {
        id: 'u1-r3-s1',
        signKey: 'switch_off_lights',
        signLabel: 'Turn Switch Off When Not In Use',
        question: 'What does this sign in the classroom mean?',
        options: [
          'You should turn off the lights when nobody is in the room.',
          'You must turn on all lights before leaving the classroom.',
          'The classroom lights are broken today.',
          'Only teachers can open the classroom door.',
        ],
        correctIndex: 0,
        explanationVi: 'Biển báo "TURN SWITCH OFF WHEN NOT IN USE" có nghĩa là hãy tắt công tắc/đèn khi không sử dụng để tiết kiệm điện.',
      },
      {
        id: 'u1-r3-s2',
        signKey: 'no_pick_flowers',
        signLabel: 'Do Not Pick The Flowers',
        question: 'What does this sign in the school garden tell students?',
        options: [
          'You can water the flowers after class.',
          'You must not pick the flowers in the garden.',
          'You should buy flowers at the school gate.',
          'You can play football inside the flower garden.',
        ],
        correctIndex: 1,
        explanationVi: 'Biển báo có hình bông hoa bị gạch chéo và dòng chữ "DO NOT PICK THE FLOWERS" nghĩa là không được hái hoa.',
      },
      {
        id: 'u1-r3-s3',
        signKey: 'open_24_7',
        signLabel: 'Open 24/7',
        question: 'What information does this sign give?',
        options: [
          'The place is only open on July 24th.',
          'The place closes at 7:00 p.m. every day.',
          'The place is open 24 hours a day, 7 days a week.',
          'Only 24 students can enter at one time.',
        ],
        correctIndex: 2,
        explanationVi: '"OPEN 24/7" nghĩa là mở cửa 24 giờ mỗi ngày và 7 ngày trong tuần (mở cửa suốt ngày đêm).',
      },
      {
        id: 'u1-r3-s4',
        signKey: 'wash_hands',
        signLabel: 'Please Wash Your Hands',
        question: 'What does this sign ask you to do?',
        options: [
          'Drink clean water here.',
          'Wash your hands to stay clean and healthy.',
          'Do not touch the water tap.',
          'Throw paper towels on the floor.',
        ],
        correctIndex: 1,
        explanationVi: 'Biển báo "PLEASE WASH YOUR HANDS" nhắc nhở mọi người hãy rửa tay sạch sẽ.',
      },
    ],
  },
  listening: {
    exercise1TF: {
      title: 'Listening 1: Janet talks about Palmer School',
      introVi: 'Nghe đoạn giới thiệu của Janet về trường của bạn ấy và chọn Đúng (True) hoặc Sai (False).',
      audioScript: `Hi everyone! My name is Janet. I am eleven years old and I am now in Year 6 at Palmer School. I really like my new school because the teachers are very kind and helpful. My favourite teacher is Mrs. Smith. She teaches us Maths and she makes every lesson easy to understand. At school, we wear a smart dark blue uniform every day. I always have lunch in the school canteen with my best friend Anna. After school, I usually go to the library to read English storybooks, or I play badminton in the playground. I never walk to school because my house is quite far, so my dad drives me there every morning.`,
      questions: [
        {
          id: 'u1-l1-q1',
          statement: 'Janet is in Year 6 at Palmer School.',
          isTrue: true,
          explanationVi: 'Đúng (True). Janet nói: "I am now in Year 6 at Palmer School."',
        },
        {
          id: 'u1-l1-q2',
          statement: "Janet's favourite teacher Mrs. Smith teaches History.",
          isTrue: false,
          explanationVi: 'Sai (False). Cô Smith dạy môn Toán ("She teaches us Maths").',
        },
        {
          id: 'u1-l1-q3',
          statement: 'Janet always eats lunch in the school canteen with Anna.',
          isTrue: true,
          explanationVi: 'Đúng (True). Cô bé nói: "I always have lunch in the school canteen with my best friend Anna."',
        },
        {
          id: 'u1-l1-q4',
          statement: 'Janet walks to school every morning because her house is near.',
          isTrue: false,
          explanationVi: 'Sai (False). Nhà Janet khá xa nên bố đưa bạn ấy đi học bằng ô tô ("I never walk to school... my dad drives me there").',
        },
      ],
    },
    exercise2MCQ: {
      title: 'Listening 2: First Day at a New School',
      introVi: 'Nghe đoạn hội thoại giữa Phong, Vy và Duy vào ngày đầu tiên đi học rồi chọn đáp án A, B, C hoặc D.',
      audioScript: `Vy: Hi Phong! Are you ready for our first day at the new secondary school?
Phong: Hi Vy! Yes, just a minute. Let me put on my uniform and pack my school bag. Oh, who is that boy?
Vy: Phong, this is Duy, my new friend. He lives near my house and he goes to the same school as us!
Duy: Nice to meet you, Phong. Wow, your school bag looks heavy!
Phong: Yes! I have new notebooks, a calculator, a compass, and a pencil sharpener inside.
Vy: Look! I am wearing my new uniform too. Do you think it looks smart?
Phong: Yes, you both look great! Let's ride our bicycles to school now. Classes start at seven thirty, and we don't want to be late!`,
      questions: [
        {
          id: 'u1-l2-q1',
          question: 'Who is Duy?',
          options: ["Phong's cousin", "Vy's new friend", 'A Maths teacher', "Phong's older brother"],
          correctIndex: 1,
          explanationVi: 'Vy giới thiệu: "Phong, this is Duy, my new friend." (Duy là bạn mới của Vy).',
        },
        {
          id: 'u1-l2-q2',
          question: 'Why does Phong’s school bag look heavy?',
          options: [
            'He brings his lunch and football.',
            'He has new notebooks, a calculator, a compass, and a sharpener.',
            'He carries Vy’s textbooks too.',
            'He has five dictionaries inside.',
          ],
          correctIndex: 1,
          explanationVi: 'Phong trả lời: "I have new notebooks, a calculator, a compass, and a pencil sharpener inside."',
        },
        {
          id: 'u1-l2-q3',
          question: 'How do the three friends go to school?',
          options: ['By bus', 'On foot', 'By bicycle', 'By car'],
          correctIndex: 2,
          explanationVi: 'Phong nói: "Let\'s ride our bicycles to school now." (đi xe đạp).',
        },
        {
          id: 'u1-l2-q4',
          question: 'What time do classes start?',
          options: ['At 7:00', 'At 7:15', 'At 7:30', 'At 8:00'],
          correctIndex: 2,
          explanationVi: 'Cuối đoạn hội thoại Phong nói: "Classes start at seven thirty" (7 giờ 30 phút).',
        },
      ],
    },
  },
  speaking: {
    sceneKey: 'unit1_school',
    sceneTitle: 'My New School — Trường mới của em',
    dialogueQuestions: [
      {
        id: 'u1-sp-d1',
        contextVi: 'Sắp xếp đoạn hội thoại giữa Ally và Brian hỏi thăm về ngôi trường mới:',
        lines: [
          { label: 'a', speaker: 'Brian', text: 'I love it! The teachers are very friendly and the playground is huge.' },
          { label: 'b', speaker: 'Ally', text: 'Hi Brian! How is your new secondary school?' },
          { label: 'c', speaker: 'Brian', text: 'Yes, my favourite subject is English because we play fun games in class.' },
          { label: 'd', speaker: 'Ally', text: 'That sounds awesome! Do you have a favourite subject yet?' },
        ],
        options: ['b - a - d - c', 'a - b - c - d', 'b - d - a - c', 'd - c - b - a'],
        correctIndex: 0,
        explanationVi: 'Thứ tự hợp lý: Ally hỏi thăm trường mới (b) -> Brian khen trường (a) -> Ally hỏi môn yêu thích (d) -> Brian trả lời môn Tiếng Anh (c).',
      },
      {
        id: 'u1-sp-d2',
        contextVi: 'Sắp xếp đoạn hội thoại mượn đồ dùng học tập trong giờ Toán:',
        lines: [
          { label: 'a', speaker: 'Nam', text: 'Sure, here you are. Do you also need a ruler?' },
          { label: 'b', speaker: 'Mai', text: 'Oh no! I forgot my compass at home. Can I borrow yours, Nam?' },
          { label: 'c', speaker: 'Mai', text: 'No, thanks. I have my ruler right here in my pencil case.' },
          { label: 'd', speaker: 'Nam', text: 'Okay, good luck with the Maths exercise!' },
        ],
        options: ['a - b - c - d', 'b - a - c - d', 'b - c - a - d', 'c - a - b - d'],
        correctIndex: 1,
        explanationVi: 'Mai nói quên compa và hỏi mượn (b) -> Nam đồng ý đưa và hỏi có cần thước không (a) -> Mai cảm ơn và bảo đã có thước (c) -> Nam chúc làm bài tốt (d).',
      },
      {
        id: 'u1-sp-d3',
        contextVi: 'Sắp xếp đoạn hội thoại rủ nhau tham gia câu lạc bộ sau giờ học:',
        lines: [
          { label: 'a', speaker: 'Linh', text: 'Great idea! What time does the Music Club start?' },
          { label: 'b', speaker: 'Minh', text: 'At 4:15 p.m. in Room 204. Let’s go together!' },
          { label: 'c', speaker: 'Minh', text: 'Hey Linh, what do you usually do after school on Fridays?' },
          { label: 'd', speaker: 'Linh', text: 'I usually go home, but today I want to join a school club.' },
        ],
        options: ['c - d - a - b', 'a - b - c - d', 'c - a - d - b', 'd - c - b - a'],
        correctIndex: 0,
        explanationVi: 'Minh hỏi lịch sau giờ học thứ Sáu (c) -> Linh bảo muốn tham gia CLB (d) -> Linh hỏi giờ CLB Âm nhạc bắt đầu (a) -> Minh báo giờ và phòng (b).',
      },
      {
        id: 'u1-sp-d4',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi cách đi học hàng ngày:',
        lines: [
          { label: 'a', speaker: 'Hoa', text: 'It only takes about ten minutes because it is quite close.' },
          { label: 'b', speaker: 'Tom', text: 'How do you usually go to school, Hoa?' },
          { label: 'c', speaker: 'Tom', text: 'How long does it take you to get there?' },
          { label: 'd', speaker: 'Hoa', text: 'I always ride my bicycle with my best friend.' },
        ],
        options: ['b - d - c - a', 'b - c - d - a', 'd - b - a - c', 'c - a - b - d'],
        correctIndex: 0,
        explanationVi: 'Tom hỏi phương tiện đi học (b) -> Hoa trả lời đi xe đạp (d) -> Tom hỏi mất bao lâu (c) -> Hoa đáp khoảng 10 phút (a).',
      },
    ],
    promptCards: [
      {
        id: 'u1-sp-p1',
        question: 'What is the name of your school and where is it?',
        frame: 'My school is ... Secondary School. It is in ...',
        hints: ['Nguyen Du / Chu Van An', 'big and modern', 'in the city / near my house'],
        sampleAnswer: 'My school is Le Quy Don Secondary School. It is big, clean, and near my house.',
        sampleVi: 'Trường của em là trường THCS Lê Quý Đôn. Trường to, sạch đẹp và ở gần nhà em.',
      },
      {
        id: 'u1-sp-p2',
        question: 'What subjects do you study and which is your favourite?',
        frame: 'I study many subjects like ... My favourite subject is ... because ...',
        hints: ['English, Maths, Science, History', 'interesting / fun', 'kind teacher'],
        sampleAnswer: 'I study English, Maths, Science, and Art. My favourite subject is English because it is fun and useful.',
        sampleVi: 'Em học Tiếng Anh, Toán, Khoa học và Mỹ thuật. Môn yêu thích nhất của em là Tiếng Anh vì nó vui và hữu ích.',
      },
      {
        id: 'u1-sp-p3',
        question: 'What do you usually do at break time or after school?',
        frame: 'At break time, I usually ... After school, I often ...',
        hints: ['chat with friends', 'read books in the library', 'play football / badminton / judo'],
        sampleAnswer: 'At break time, I usually chat with my classmates in the schoolyard. After school, I often play football.',
        sampleVi: 'Giờ ra chơi em thường trò chuyện với các bạn ở sân trường. Sau giờ học em thường chơi đá bóng.',
      },
      {
        id: 'u1-sp-p4',
        question: 'Why do you like your new school?',
        frame: 'I love my new school because my teachers are ... and my friends are ...',
        hints: ['friendly and helpful', 'smart uniform', 'modern classrooms'],
        sampleAnswer: 'I love my new school because my teachers are very helpful and my classmates are friendly.',
        sampleVi: 'Em rất yêu trường mới vì thầy cô rất tận tình và các bạn cùng lớp rất thân thiện.',
      },
    ],
  },
  grammar: {
    points: [
      {
        id: 'u1-gr-1',
        title: '1. Present Simple (Thì Hiện Tại Đơn)',
        subtitleVi: 'Dùng để diễn tả thói quen hàng ngày, sự thật hiển nhiên, thời khóa biểu ở trường.',
        formulaRows: [
          {
            label: 'Khẳng định (+)',
            formula: 'S + V(s/es)  |  S + am/is/are',
            example: 'She studies English every day. / He is a student.',
            exampleVi: 'Bạn ấy học tiếng Anh mỗi ngày. / Cậu ấy là học sinh.',
          },
          {
            label: 'Phủ định (-)',
            formula: 'S + do/does + not + V(nguyên mẫu)',
            example: 'I do not (don’t) walk to school. / Nam doesn’t like Maths.',
            exampleVi: 'Mình không đi bộ đến trường. / Nam không thích môn Toán.',
          },
          {
            label: 'Nghi vấn (?)',
            formula: 'Do/Does + S + V(nguyên mẫu)?',
            example: 'Do you wear a uniform? — Yes, I do. / Does she play judo?',
            exampleVi: 'Bạn có mặc đồng phục không? — Có. / Bạn ấy có tập judo không?',
          },
        ],
        notes: [
          'Với chủ ngữ ngôi thứ 3 số ít (He, She, It, tên riêng số ít): động từ thêm -s hoặc -es.',
          'Thêm -es khi động từ kết thúc bằng: o, s, sh, ch, x, z (go -> goes, watch -> watches, wash -> washes).',
          'Động từ kết thúc bằng phụ âm + y: đổi y -> ies (study -> studies, fly -> flies). Nhưng play -> plays.',
          'Động từ bất quy tắc: have -> has.',
        ],
        tips: [
          'Dấu hiệu nhận biết: every day/week, in the morning, on Mondays, once a week, và các trạng từ tần suất.',
        ],
      },
      {
        id: 'u1-gr-2',
        title: '2. Adverbs of Frequency (Trạng từ chỉ tần suất)',
        subtitleVi: 'Cho biết mức độ thường xuyên của một hành động (từ 100% đến 0%).',
        formulaRows: [
          {
            label: 'Mức độ',
            formula: 'always (100%) > usually (80%) > often (60%) > sometimes (40%) > rarely (15%) > never (0%)',
            example: 'I always do my homework after dinner.',
            exampleVi: 'Em luôn làm bài tập về nhà sau bữa tối.',
          },
          {
            label: 'Vị trí 1: Trước động từ thường',
            formula: 'S + Adv + V(thường)',
            example: 'Phong usually rides his bicycle to school.',
            exampleVi: 'Phong thường xuyên đạp xe đến trường.',
          },
          {
            label: 'Vị trí 2: Sau động từ "to be"',
            formula: 'S + am/is/are + Adv',
            example: 'Vy is never late for class.',
            exampleVi: 'Vy không bao giờ đi học muộn.',
          },
        ],
        notes: [
          'Trong câu hỏi tần suất, dùng "How often...?" (Ví dụ: How often do you go to the library?).',
          'Riêng "sometimes" có thể đứng ở đầu câu để nhấn mạnh: Sometimes, we eat lunch in the canteen.',
        ],
        tips: [
          'Mẹo nhớ nhanh vị trí: "TRƯỚC thường — SAU be" (Đứng trước động từ thường, đứng sau am/is/are).',
        ],
      },
    ],
    quickQuiz: [
      {
        id: 'u1-gq-1',
        question: 'My sister ______ English and Science at Sunrise Secondary School.',
        options: ['study', 'studies', 'studying', 'to study'],
        correctIndex: 1,
        explanationVi: 'Chủ ngữ "My sister" là ngôi thứ 3 số ít -> động từ "study" đổi y thành ies -> "studies".',
      },
      {
        id: 'u1-gq-2',
        question: '______ Phong and Duy walk to school every morning?',
        options: ['Does', 'Is', 'Do', 'Are'],
        correctIndex: 2,
        explanationVi: '"Phong and Duy" là chủ ngữ số nhiều và có động từ thường "walk" -> dùng trợ động từ "Do".',
      },
      {
        id: 'u1-gq-3',
        question: 'Our teacher ______ late for class. She is very punctual.',
        options: ['never is', 'is never', 'are never', 'does never'],
        correctIndex: 1,
        explanationVi: 'Trạng từ tần suất "never" đứng SAU động từ to be "is" -> "is never".',
      },
      {
        id: 'u1-gq-4',
        question: 'Nam ______ football after school; he prefers playing chess.',
        options: ["don't play", "doesn't plays", "doesn't play", "isn't play"],
        correctIndex: 2,
        explanationVi: 'Câu phủ định hiện tại đơn với chủ ngữ số ít "Nam": doesn’t + V nguyên mẫu -> "doesn’t play".',
      },
    ],
  },
  writing: {
    questions: [
      {
        id: 'u1-wr-1',
        typeLabel: 'Sắp xếp đoạn văn ngắn (My New School)',
        sentences: [
          { label: 'a', text: 'Every day, I wear my smart uniform and ride my bike there with my friends.' },
          { label: 'b', text: 'Hi, my name is Minh and I am in Grade 6 at Nguyen Trai Secondary School.' },
          { label: 'c', text: 'I really love my new school because everyone here is kind and helpful.' },
          { label: 'd', text: 'My school has twenty modern classrooms, a big library, and a green playground.' },
        ],
        options: ['b - d - a - c', 'a - b - c - d', 'b - a - d - c', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu bản thân và tên trường (b) -> Miêu tả cơ sở vật chất trường (d) -> Hoạt động đi học hàng ngày (a) -> Câu kết bày tỏ tình cảm (c).',
      },
      {
        id: 'u1-wr-2',
        typeLabel: 'Sắp xếp lá thư gửi bạn (A Letter about School)',
        greeting: 'Dear Nick,',
        closing: 'Best wishes, Phong',
        sentences: [
          { label: 'a', text: 'My favourite subject is Maths because our teacher makes every lesson fun.' },
          { label: 'b', text: 'How are you? I am writing to tell you about my first week at my new school.' },
          { label: 'c', text: 'Write back soon and tell me about your school in London!' },
          { label: 'd', text: 'I have many new classmates, and we often play football together at break time.' },
        ],
        options: ['b - a - d - c', 'a - b - c - d', 'b - d - c - a', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Mở thư hỏi thăm và nêu lý do viết thư (b) -> Kể về môn học yêu thích (a) -> Kể về bạn bè mới (d) -> Lời nhắn viết thư lại ở cuối thư (c).',
      },
      {
        id: 'u1-wr-3',
        typeLabel: 'Sắp xếp đoạn văn ngắn (School Uniforms)',
        sentences: [
          { label: 'a', text: 'First, wearing a uniform helps all students feel equal and proud of their school.' },
          { label: 'b', text: 'In short, school uniforms are both practical and meaningful for us.' },
          { label: 'c', text: 'At my school, students wear a white shirt and dark blue trousers every weekday.' },
          { label: 'd', text: 'Second, it saves time every morning because we do not have to choose what to wear.' },
        ],
        options: ['c - a - d - b', 'a - d - c - b', 'c - d - a - b', 'b - c - a - d'],
        correctIndex: 0,
        explanationVi: 'Câu chủ đề giới thiệu đồng phục (c) -> Lý do thứ nhất "First" (a) -> Lý do thứ hai "Second" (d) -> Câu kết "In short" (b).',
      },
      {
        id: 'u1-wr-4',
        typeLabel: 'Sắp xếp đoạn văn ngắn (My Favourite Club)',
        sentences: [
          { label: 'a', text: 'We meet every Thursday afternoon in the art room to paint and draw.' },
          { label: 'b', text: 'Last week, my teacher displayed my painting of the school garden on the wall.' },
          { label: 'c', text: 'I am a proud member of the Art Club at my new school.' },
          { label: 'd', text: 'Joining this club helps me relax and make many creative friends.' },
        ],
        options: ['c - a - b - d', 'a - c - b - d', 'c - b - a - d', 'd - c - a - b'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu CLB Mỹ thuật (c) -> Lịch sinh hoạt hàng tuần (a) -> Kỷ niệm cụ thể tuần trước (b) -> Kết luận lợi ích của CLB (d).',
      },
    ],
  },
};

export const UNIT2_SKILLS: UnitSkillsBundle = {
  reading: {
    part1Notice: {
      title: 'Sunny Home — Modern Family Apartment For Rent',
      noticeType: 'Quảng cáo nhà ở',
      text: `FIND YOUR DREAM APARTMENT AT SUNNY HOME!
Are you looking for a bright, comfortable flat for your family? Visit Sunny Home on Green Park Street today! Each apartment has a spacious living room with a soft sofa, a modern kitchen with a fridge and dishwasher, two cosy bedrooms, and a clean bathroom with a big shower. There is also a sunny balcony with lots of green plants. Our building is near a supermarket, a primary school, and a quiet park. Free bicycle parking is available downstairs. Call Mrs. Lan at 0912-345-678 between 8:00 a.m. and 6:00 p.m. to book a free tour!`,
      questions: [
        {
          id: 'u2-r1-q1',
          question: 'How many bedrooms does each Sunny Home apartment have?',
          options: ['One bedroom', 'Two bedrooms', 'Three bedrooms', 'Four bedrooms'],
          correctIndex: 1,
          explanationVi: 'Quảng cáo ghi rõ: "two cosy bedrooms" (hai phòng ngủ ấm cúng).',
        },
        {
          id: 'u2-r1-q2',
          question: 'What appliances are in the modern kitchen?',
          options: [
            'A television and a wardrobe',
            'A fridge and a dishwasher',
            'A washing machine and a sofa',
            'A desk and a lamp',
          ],
          correctIndex: 1,
          explanationVi: 'Câu "a modern kitchen with a fridge and dishwasher" cho biết bếp có tủ lạnh và máy rửa bát.',
        },
        {
          id: 'u2-r1-q3',
          question: 'What is FREE for residents downstairs?',
          options: ['Breakfast', 'Furniture', 'Bicycle parking', 'Cleaning service'],
          correctIndex: 2,
          explanationVi: 'Thông báo ghi: "Free bicycle parking is available downstairs." (đỗ xe đạp miễn phí ở tầng dưới).',
        },
        {
          id: 'u2-r1-q4',
          question: 'When can people call Mrs. Lan to book a tour?',
          options: [
            'From 8:00 a.m. to 6:00 p.m.',
            'Only after 7:00 p.m.',
            'Only on Sunday mornings',
            '24 hours a day',
          ],
          correctIndex: 0,
          explanationVi: 'Quảng cáo viết: "Call Mrs. Lan ... between 8:00 a.m. and 6:00 p.m.".',
        },
      ],
    },
    part2Passage: {
      title: "Cody's Countryside House",
      text: `My name is Cody, and I live with my parents and my younger sister Mia in a lovely country house near a small river. Our house is not very tall—it has only two floors—but it has a big yard in front and a colourful flower garden behind it. My father painted the walls light yellow, so the house always looks warm and cheerful.

Downstairs, there is a bright living room, a dining room, and a large kitchen. In the living room, there is a comfortable brown sofa opposite the television, and a wooden coffee table between them. My mother loves cooking, so our kitchen is full of modern things like a fridge, a microwave, a cooker, and a sink next to the big window.

Upstairs, there are three bedrooms and two bathrooms. My bedroom is my favourite place in the whole house! It is next to Mia’s room. In my bedroom, my bed is near the window so I can see the green trees every morning. There is a study desk in front of the window with a small lamp on it, and a big bookshelf behind my chair. On the wall above my bed, I put three posters of my favourite football players. Every Sunday, our whole family cleans the house together and then drinks tea in the garden. I love our sweet home very much.`,
      questions: [
        {
          id: 'u2-r2-q1',
          statement: "Cody's house is a tall five-floor building in the city.",
          isTrue: false,
          explanationVi: 'Sai (False). Nhà của Cody là nhà ở nông thôn và chỉ có 2 tầng ("a lovely country house... it has only two floors").',
        },
        {
          id: 'u2-r2-q2',
          statement: 'In the living room, the coffee table is between the sofa and the television.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 2 viết: "a comfortable brown sofa opposite the television, and a wooden coffee table between them."',
        },
        {
          id: 'u2-r2-q3',
          statement: "Cody's bedroom has a bookshelf behind his chair and posters on the wall.",
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 3 viết: "a big bookshelf behind my chair. On the wall above my bed, I put three posters...".',
        },
        {
          id: 'u2-r2-q4',
          statement: 'Cody cleans the house all by himself every Saturday.',
          isTrue: false,
          explanationVi: 'Sai (False). Cả gia đình cùng dọn nhà vào Chủ nhật ("Every Sunday, our whole family cleans the house together").',
        },
      ],
    },
    part3Signs: [
      {
        id: 'u2-r3-s1',
        signKey: 'recycling',
        signLabel: 'Please Recycle Here',
        question: 'What does this sign tell people to do?',
        options: [
          'Put recyclable bottles and paper in this bin.',
          'Do not throw anything near the house.',
          'Wash your hands with cold water.',
          'Leave old furniture on the street.',
        ],
        correctIndex: 0,
        explanationVi: 'Biểu tượng 3 mũi tên xoay vòng cùng dòng chữ "PLEASE RECYCLE HERE" kêu gọi bỏ rác tái chế đúng nơi quy định.',
      },
      {
        id: 'u2-r3-s2',
        signKey: 'no_stopping',
        signLabel: 'No Stopping',
        question: 'What does this traffic sign in front of the apartment gate mean?',
        options: [
          'Cars can park here for 30 minutes.',
          'Drivers must not stop or park their vehicles here.',
          'Bicycles are free to stop here.',
          'You should drive faster past the gate.',
        ],
        correctIndex: 1,
        explanationVi: 'Biển tròn đỏ có dấu X đỏ và chữ "NO STOPPING" nghĩa là cấm dừng và đỗ xe tại đây.',
      },
      {
        id: 'u2-r3-s3',
        signKey: 'dont_waste_water',
        signLabel: 'Save Water — Turn Off The Tap',
        question: 'What is the message of this sign in the bathroom?',
        options: [
          'Do not drink water from the tap.',
          'Leave the tap running after washing.',
          'Turn off the tap carefully to save water.',
          'The bathroom is closed for cleaning.',
        ],
        correctIndex: 2,
        explanationVi: 'Biển báo "SAVE WATER — TURN OFF THE TAP" nhắc nhở khóa vòi nước cẩn thận để tiết kiệm nước.',
      },
      {
        id: 'u2-r3-s4',
        signKey: 'no_walk_grass',
        signLabel: 'Keep Off The Grass',
        question: 'Where should you NOT walk when you see this sign?',
        options: [
          'On the garden footpath',
          'On the green grass',
          'In the living room',
          'On the stairs',
        ],
        correctIndex: 1,
        explanationVi: '"KEEP OFF THE GRASS" (kèm hình bàn chân bị gạch chéo trên bãi cỏ) có nghĩa là không giẫm lên cỏ.',
      },
    ],
  },
  listening: {
    exercise1TF: {
      title: "Listening 1: Mai's Flat in Ha Noi",
      introVi: 'Nghe Mai kể về căn hộ của gia đình bạn ấy ở Hà Nội và chọn True hoặc False.',
      audioScript: `Hello! My name is Mai. I live in a cosy flat on the tenth floor of a building in Ha Noi. I live there with my parents and my little brother, Minh. Our flat has a living room, a kitchen, two bedrooms, and two bathrooms. My parents share the big bedroom, and Minh and I have our own small bedrooms. Wait—actually, there are three bedrooms in our flat! Sorry, let me count again: one for my parents, one for me, and one for Minh. My bedroom is bright pink because pink is my favourite colour. There is a white wardrobe next to my bed, and a nice bookshelf on the wall. Every evening, we watch TV together in the living room.`,
      questions: [
        {
          id: 'u2-l1-q1',
          statement: 'Mai lives in a flat on the tenth floor in Ha Noi.',
          isTrue: true,
          explanationVi: 'Đúng (True). Mai nói: "I live in a cosy flat on the tenth floor of a building in Ha Noi."',
        },
        {
          id: 'u2-l1-q2',
          statement: "There are only two bedrooms in Mai's flat.",
          isTrue: false,
          explanationVi: 'Sai (False). Mai đã đính chính lại là có 3 phòng ngủ ("actually, there are three bedrooms in our flat").',
        },
        {
          id: 'u2-l1-q3',
          statement: "Mai's bedroom is bright pink.",
          isTrue: true,
          explanationVi: 'Đúng (True). Mai nói: "My bedroom is bright pink because pink is my favourite colour."',
        },
        {
          id: 'u2-l1-q4',
          statement: 'There is a brown wardrobe under Mai’s bed.',
          isTrue: false,
          explanationVi: 'Sai (False). Tủ quần áo màu trắng và ở bên cạnh giường ("a white wardrobe next to my bed").',
        },
      ],
    },
    exercise2MCQ: {
      title: "Listening 2: Nick and Mi talk about Mi's New Home",
      introVi: 'Nghe cuộc trò chuyện giữa Nick và Mi về ngôi nhà mới của Mi rồi chọn đáp án đúng.',
      audioScript: `Nick: Hi Mi! I heard your family is moving to a new house next week. Is that true?
Mi: Hi Nick! Yes, we are moving to a new flat near the city park. My grandparents live in a stilt house in the mountains, and my aunt lives in a town house, so I am excited to try living in a flat!
Nick: How many rooms does your new flat have?
Mi: It has a big living room, a kitchen, two bathrooms, and three bedrooms. My room is between my parents' bedroom and the bathroom.
Nick: What furniture do you want to put in your new bedroom?
Mi: I want a new desk under the window, a pink lamp, and a big chest of drawers for my clothes. You must come and visit me next Sunday!`,
      questions: [
        {
          id: 'u2-l2-q1',
          question: 'What kind of home is Mi’s family moving to?',
          options: ['A stilt house', 'A town house', 'A new flat', 'A country villa'],
          correctIndex: 2,
          explanationVi: 'Mi nói: "we are moving to a new flat near the city park." (một căn hộ mới).',
        },
        {
          id: 'u2-l2-q2',
          question: 'Who lives in a stilt house in the mountains?',
          options: ["Mi's aunt", "Mi's grandparents", "Nick's parents", "Mi's cousin"],
          correctIndex: 1,
          explanationVi: 'Mi kể: "My grandparents live in a stilt house in the mountains." (ông bà của Mi).',
        },
        {
          id: 'u2-l2-q3',
          question: "Where is Mi's bedroom in the new flat?",
          options: [
            'Opposite the kitchen',
            "Between her parents' bedroom and the bathroom",
            'Behind the living room',
            'Next to the balcony',
          ],
          correctIndex: 1,
          explanationVi: 'Mi nói rõ: "My room is between my parents\' bedroom and the bathroom."',
        },
        {
          id: 'u2-l2-q4',
          question: 'Where does Mi want to put her new desk?',
          options: ['Under the window', 'In front of the TV', 'Next to the door', 'Behind the wardrobe'],
          correctIndex: 0,
          explanationVi: 'Mi nói: "I want a new desk under the window." (dưới cửa sổ).',
        },
      ],
    },
  },
  speaking: {
    sceneKey: 'unit2_house',
    sceneTitle: 'My House — Ngôi nhà thân yêu của em',
    dialogueQuestions: [
      {
        id: 'u2-sp-d1',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi về loại nhà và số phòng:',
        lines: [
          { label: 'a', speaker: 'Brian', text: 'It has five rooms: a living room, a kitchen, two bedrooms, and a bathroom.' },
          { label: 'b', speaker: 'Ally', text: 'Do you live in a town house or a flat, Brian?' },
          { label: 'c', speaker: 'Brian', text: 'I live in a cosy flat on the fifth floor with my family.' },
          { label: 'd', speaker: 'Ally', text: 'Nice! How many rooms are there in your flat?' },
        ],
        options: ['b - c - d - a', 'b - a - d - c', 'c - b - a - d', 'd - a - b - c'],
        correctIndex: 0,
        explanationVi: 'Ally hỏi loại nhà (b) -> Brian trả lời ở căn hộ tầng 5 (c) -> Ally hỏi số phòng (d) -> Brian liệt kê 5 phòng (a).',
      },
      {
        id: 'u2-sp-d2',
        contextVi: 'Sắp xếp đoạn hội thoại tìm đồ vật trong phòng khách:',
        lines: [
          { label: 'a', speaker: 'Mom', text: 'Look under the coffee table, or maybe behind the sofa.' },
          { label: 'b', speaker: 'Lan', text: 'Mom, where is my English notebook? I cannot find it!' },
          { label: 'c', speaker: 'Lan', text: 'Aha! It is right here next to the lamp on the bookshelf. Thanks, Mom!' },
          { label: 'd', speaker: 'Mom', text: 'Remember to put it on your study desk next time, dear.' },
        ],
        options: ['b - a - c - d', 'a - b - c - d', 'b - c - a - d', 'c - b - d - a'],
        correctIndex: 0,
        explanationVi: 'Lan hỏi tìm vở (b) -> Mẹ gợi ý tìm quanh bàn và ghế sofa (a) -> Lan tìm thấy cạnh đèn trên giá sách (c) -> Mẹ dặn lần sau để gọn lên bàn học (d).',
      },
      {
        id: 'u2-sp-d3',
        contextVi: 'Sắp xếp đoạn hội thoại miêu tả phòng ngủ yêu thích:',
        lines: [
          { label: 'a', speaker: 'Khoa', text: 'Because it is quiet and has a big window looking at the garden.' },
          { label: 'b', speaker: 'Elena', text: 'Which room do you like best in your house, Khoa?' },
          { label: 'c', speaker: 'Elena', text: 'Why do you like your bedroom so much?' },
          { label: 'd', speaker: 'Khoa', text: 'Definitely my bedroom on the second floor!' },
        ],
        options: ['b - d - c - a', 'b - c - d - a', 'd - b - a - c', 'c - a - b - d'],
        correctIndex: 0,
        explanationVi: 'Elena hỏi thích phòng nào nhất (b) -> Khoa đáp phòng ngủ tầng 2 (d) -> Elena hỏi lý do (c) -> Khoa giải thích vì yên tĩnh và có cửa sổ nhìn ra vườn (a).',
      },
      {
        id: 'u2-sp-d4',
        contextVi: 'Sắp xếp đoạn hội thoại gợi ý sắp xếp lại đồ đạc:',
        lines: [
          { label: 'a', speaker: 'Dad', text: 'That is a smart idea! It will give you more light when you read.' },
          { label: 'b', speaker: 'Minh', text: 'Let’s put the study desk next to the window, Dad.' },
          { label: 'c', speaker: 'Dad', text: 'Where should we put your new wardrobe then?' },
          { label: 'd', speaker: 'Minh', text: 'How about putting it opposite the bed, near the door?' },
        ],
        options: ['b - a - c - d', 'c - d - b - a', 'b - c - a - d', 'a - b - d - c'],
        correctIndex: 0,
        explanationVi: 'Minh đề xuất đặt bàn học cạnh cửa sổ (b) -> Bố khen ý hay (a) -> Bố hỏi chỗ đặt tủ quần áo mới (c) -> Minh gợi ý đặt đối diện giường (d).',
      },
    ],
    promptCards: [
      {
        id: 'u2-sp-p1',
        question: 'What type of house do you live in and who do you live with?',
        frame: 'I live in a ... with my ...',
        hints: ['town house / flat / country house', 'parents and brother/sister', 'quiet street'],
        sampleAnswer: 'I live in a bright town house with my parents and my younger brother.',
        sampleVi: 'Em sống trong một căn nhà phố sáng sủa cùng bố mẹ và em trai.',
      },
      {
        id: 'u2-sp-p2',
        question: 'How many rooms are there in your house?',
        frame: 'There are ... rooms in my house: a living room, ...',
        hints: ['five / six rooms', 'kitchen, bedrooms, bathrooms', 'a small balcony / garden'],
        sampleAnswer: 'There are six rooms in my house: a living room, a kitchen, two bedrooms, and two bathrooms.',
        sampleVi: 'Nhà em có sáu phòng: một phòng khách, một phòng bếp, hai phòng ngủ và hai phòng tắm.',
      },
      {
        id: 'u2-sp-p3',
        question: 'Describe your favourite room and where the furniture is.',
        frame: 'My favourite room is my bedroom. There is a ... next to / in front of / on ...',
        hints: ['bed near the window', 'desk with a lamp on it', 'wardrobe opposite the bed'],
        sampleAnswer: 'My favourite room is my bedroom. There is a comfortable bed near the window and a tidy desk next to my bookshelf.',
        sampleVi: 'Phòng em thích nhất là phòng ngủ. Có một chiếc giường êm gần cửa sổ và bàn học gọn gàng cạnh giá sách.',
      },
      {
        id: 'u2-sp-p4',
        question: 'What do you like doing with your family at home?',
        frame: 'At home, my family often ... in the living room / kitchen.',
        hints: ['cook delicious dinners', 'watch TV together', 'water plants in the garden'],
        sampleAnswer: 'At home, my family often cooks dinner together in the kitchen and watches movies in the living room.',
        sampleVi: 'Ở nhà, gia đình em thường cùng nấu bữa tối trong bếp và xem phim ở phòng khách.',
      },
    ],
  },
  grammar: {
    points: [
      {
        id: 'u2-gr-1',
        title: '1. Possessive Case (Sở hữu cách với ’s)',
        subtitleVi: 'Dùng để chỉ sự sở hữu của người hoặc động vật (của ai đó).',
        formulaRows: [
          {
            label: 'Danh từ số ít / Tên riêng',
            formula: 'Danh từ số ít + ’s + Danh từ',
            example: "This is Mai’s bedroom. / My father’s car is blue.",
            exampleVi: 'Đây là phòng ngủ của Mai. / Xe ô tô của bố mình màu xanh.',
          },
          {
            label: 'Danh từ số nhiều tận cùng là -s',
            formula: 'Danh từ số nhiều(s) + ’ + Danh từ',
            example: "My parents’ room is on the second floor.",
            exampleVi: 'Phòng của bố mẹ mình ở tầng hai.',
          },
          {
            label: 'Danh từ số nhiều bất quy tắc',
            formula: 'children’s / men’s / women’s',
            example: "The children’s toys are under the sofa.",
            exampleVi: 'Đồ chơi của bọn trẻ ở dưới ghế sofa.',
          },
        ],
        notes: [
          'Với đồ vật vô tri, thường dùng cấu trúc "of": the roof of the house (mái của ngôi nhà), the door of the room.',
          'Nếu 2 người cùng sở hữu chung 1 vật: chỉ thêm ’s sau tên người thứ 2 (Nam and Minh’s room = phòng chung của Nam và Minh).',
        ],
        tips: [
          'Phân biệt ’s sở hữu cách (Mai’s house = nhà của Mai) với ’s viết tắt của "is" (Mai’s a student = Mai là học sinh).',
        ],
      },
      {
        id: 'u2-gr-2',
        title: '2. Prepositions of Place (Giới từ chỉ vị trí)',
        subtitleVi: 'Dùng để miêu tả vị trí của người hoặc đồ vật trong nhà.',
        formulaRows: [
          {
            label: 'in / on / under',
            formula: 'trong / trên (tiếp xúc) / ở dưới',
            example: 'The lamp is on the desk. The cat is under the bed.',
            exampleVi: 'Cái đèn ở trên bàn. Con mèo ở dưới gầm giường.',
          },
          {
            label: 'in front of / behind',
            formula: 'ở phía trước / ở phía sau',
            example: 'There is a small garden in front of my house.',
            exampleVi: 'Có một khu vườn nhỏ ở phía trước nhà mình.',
          },
          {
            label: 'next to / opposite / between ... and ...',
            formula: 'bên cạnh / đối diện / ở giữa ... và ...',
            example: 'The sofa is opposite the TV. The table is between two chairs.',
            exampleVi: 'Ghế sofa đối diện TV. Cái bàn ở giữa hai chiếc ghế.',
          },
        ],
        notes: [
          'Thường kết hợp với cấu trúc "There is + danh từ số ít" và "There are + danh từ số nhiều".',
          'Nhớ dùng đầy đủ "between A and B" (ở giữa A và B), không dùng "between A with B".',
        ],
        tips: [
          'Mẹo: "on" là chạm lên bề mặt (on the wall, on the table), còn "above" là ở phía trên không chạm vào.',
        ],
      },
    ],
    quickQuiz: [
      {
        id: 'u2-gq-1',
        question: 'This is ______ new apartment. It is very spacious.',
        options: ['Elena', "Elena's", 'Elenas', "Elenas'"],
        correctIndex: 1,
        explanationVi: 'Tên riêng số ít "Elena" dùng sở hữu cách thêm ’s -> "Elena\'s new apartment" (căn hộ mới của Elena).',
      },
      {
        id: 'u2-gq-2',
        question: 'The clock is hanging ______ the wall above the sofa.',
        options: ['in', 'under', 'on', 'between'],
        correctIndex: 2,
        explanationVi: 'Treo trên tường (tiếp xúc với bề mặt tường) dùng giới từ "on the wall".',
      },
      {
        id: 'u2-gq-3',
        question: 'My study desk is ______ the bed and the wardrobe.',
        options: ['next', 'between', 'opposite', 'behind'],
        correctIndex: 1,
        explanationVi: 'Có 2 vật nối với nhau bằng "and" (the bed and the wardrobe) -> dùng "between".',
      },
      {
        id: 'u2-gq-4',
        question: 'My ______ bedroom is big and has a sunny balcony.',
        options: ["parent's", "parents'", 'parents', "parent'"],
        correctIndex: 1,
        explanationVi: 'Bố mẹ (parents) là danh từ số nhiều đã có sẵn "s" ở cuối -> chỉ thêm dấu nháy đơn -> "parents\' bedroom".',
      },
    ],
  },
  writing: {
    questions: [
      {
        id: 'u2-wr-1',
        typeLabel: 'Sắp xếp đoạn văn ngắn (My Favourite Room)',
        sentences: [
          { label: 'a', text: 'There is a soft bed near the window and a wooden desk next to it.' },
          { label: 'b', text: 'Of all the rooms in my house, I love my bedroom the most.' },
          { label: 'c', text: 'I always keep my bedroom tidy because it helps me study and sleep well.' },
          { label: 'd', text: 'On the wall above my desk, there are colourful pictures of my family.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu phòng yêu thích (b) -> Miêu tả giường và bàn học (a) -> Miêu tả tranh trên tường phía trên bàn (d) -> Câu kết lý do giữ phòng gọn gàng (c).',
      },
      {
        id: 'u2-wr-2',
        typeLabel: 'Sắp xếp email gửi bạn (Email about My New Flat)',
        greeting: 'Hi Mi,',
        closing: 'See you soon, Nick',
        sentences: [
          { label: 'a', text: 'It has a bright living room, a modern kitchen, and two cosy bedrooms.' },
          { label: 'b', text: 'Thanks for your email! Today I want to tell you about my new flat.' },
          { label: 'c', text: 'Please come and visit my new home next weekend!' },
          { label: 'd', text: 'My favourite spot is the sunny balcony where my mum grows pretty flowers.' },
        ],
        options: ['b - a - d - c', 'a - b - c - d', 'b - d - a - c', 'd - a - b - c'],
        correctIndex: 0,
        explanationVi: 'Cảm ơn email và giới thiệu chủ đề (b) -> Liệt kê các phòng trong căn hộ (a) -> Nêu góc yêu thích nhất là ban công (d) -> Mời bạn đến chơi (c).',
      },
      {
        id: 'u2-wr-3',
        typeLabel: 'Sắp xếp đoạn văn ngắn (My Grandparents’ Country House)',
        sentences: [
          { label: 'a', text: 'In front of the house, there is a big yard with two mango trees.' },
          { label: 'b', text: 'My grandparents live in a peaceful country house in Nam Dinh.' },
          { label: 'c', text: 'I always feel happy and relaxed whenever I visit them in the summer.' },
          { label: 'd', text: 'Inside, the house is cool and has lovely wooden furniture.' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - b - d - c', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu nhà quê của ông bà (b) -> Miêu tả bên ngoài phía trước nhà (a) -> Miêu tả bên trong nhà "Inside" (d) -> Cảm xúc mỗi khi về thăm (c).',
      },
      {
        id: 'u2-wr-4',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Cleaning Day at Home)',
        sentences: [
          { label: 'a', text: 'While my dad washes the floor, my mum cleans the kitchen cooker and sink.' },
          { label: 'b', text: 'After two hours, our home looks spotless and smells fresh.' },
          { label: 'c', text: 'Every Sunday morning, my whole family cleans our house together.' },
          { label: 'd', text: 'My sister and I tidy our bedrooms and put all the books neatly on the shelves.' },
        ],
        options: ['c - a - d - b', 'a - c - d - b', 'c - d - b - a', 'b - c - a - d'],
        correctIndex: 0,
        explanationVi: 'Câu mở đầu thói quen Chủ nhật (c) -> Việc của bố mẹ (a) -> Việc của hai chị em (d) -> Kết quả sau hai tiếng dọn dẹp (b).',
      },
    ],
  },
};

export const UNIT3_SKILLS: UnitSkillsBundle = {
  reading: {
    part1Notice: {
      title: 'Superstar Summer Camp — Make New Friends!',
      noticeType: 'Thông báo trại hè',
      text: `JOIN SUPERSTAR SUMMER CAMP FOR GRADE 6!
Do you want to make new friends and have an unforgettable weekend? Come to Superstar Summer Camp at Green Valley Park from June 14th to June 16th! Students aged 11 to 13 can join exciting team games, a funny talent show, a campfire party, and a friendly English quiz. Our camp leaders are caring, patient, and creative. Bring comfortable sports shoes, a hat, a jacket, and a big smile! Lunch and healthy snacks are included in the ticket. Register at the Youth Club office before June 5th to get a free camp T-shirt!`,
      questions: [
        {
          id: 'u3-r1-q1',
          question: 'Who can join Superstar Summer Camp?',
          options: [
            'Children aged 5 to 8',
            'Students aged 11 to 13',
            'Only high school teachers',
            'University students',
          ],
          correctIndex: 1,
          explanationVi: 'Thông báo nêu rõ: "Students aged 11 to 13 can join..." (học sinh từ 11 đến 13 tuổi).',
        },
        {
          id: 'u3-r1-q2',
          question: 'Which activity is NOT mentioned in the notice?',
          options: ['Team games', 'A campfire party', 'An English quiz', 'A swimming race'],
          correctIndex: 3,
          explanationVi: 'Thông báo chỉ nhắc đến team games, talent show, campfire party và English quiz; không có bơi lội (swimming race).',
        },
        {
          id: 'u3-r1-q3',
          question: 'What do students get if they register before June 5th?',
          options: ['A pair of sports shoes', 'A free camp T-shirt', 'A free English dictionary', 'A backpack'],
          correctIndex: 1,
          explanationVi: 'Câu cuối viết: "Register ... before June 5th to get a free camp T-shirt!" (áo thun trại hè miễn phí).',
        },
        {
          id: 'u3-r1-q4',
          question: 'How are the camp leaders described?',
          options: [
            'Shy and quiet',
            'Strict and serious',
            'Caring, patient, and creative',
            'Talkative and sporty',
          ],
          correctIndex: 2,
          explanationVi: 'Thông báo ghi: "Our camp leaders are caring, patient, and creative."',
        },
      ],
    },
    part2Passage: {
      title: 'My Best Friend Janet',
      text: `My name is Julie, and I am very lucky to have a wonderful best friend named Janet. We are both twelve years old and we are in the same class, 6.2. Janet is quite tall and slim. She has long wavy brown hair, bright brown eyes, and a warm smile. She usually wears round glasses when she reads books or works on the computer.

Janet has a really lovely personality. She is hard-working, clever, and very kind to everyone. Whenever I do not understand a difficult Maths or English problem, she is always patient and helps me step by step. She is also very creative and funny—she draws cute cartoons in her notebook and often tells jokes that make our whole group laugh out loud. However, she is a little shy when she meets strangers for the first time.

At weekends, we love spending time together. Right now, it is Saturday afternoon and we are sitting at a small table in the park near my house. Janet is drawing a picture of two cute puppies, and I am writing a short story for our school magazine. Next to us, my little dog Milo is playing happily with a yellow ball. Later this evening, we are going to make cupcakes in my kitchen. I hope Janet and I will stay best friends forever.`,
      questions: [
        {
          id: 'u3-r2-q1',
          statement: 'Julie and Janet are in different classes at school.',
          isTrue: false,
          explanationVi: 'Sai (False). Hai bạn học chung lớp 6.2 ("we are in the same class, 6.2").',
        },
        {
          id: 'u3-r2-q2',
          statement: 'Janet has long wavy brown hair and wears round glasses when reading.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 1 ghi rõ: "long wavy brown hair... usually wears round glasses when she reads books".',
        },
        {
          id: 'u3-r2-q3',
          statement: 'Janet is confident and outgoing when she first meets strangers.',
          isTrue: false,
          explanationVi: 'Sai (False). Đoạn 2 viết: "she is a little shy when she meets strangers for the first time" (hơi nhút nhát khi gặp người lạ).',
        },
        {
          id: 'u3-r2-q4',
          statement: 'At the moment, Janet is drawing puppies in the park while Julie is writing a story.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 3 viết: "Janet is drawing a picture of two cute puppies, and I am writing a short story".',
        },
      ],
    },
    part3Signs: [
      {
        id: 'u3-r3-s1',
        signKey: 'no_horn',
        signLabel: 'No Honking — Quiet Zone',
        question: 'What does this sign near the school and hospital mean?',
        options: [
          'Drivers must not use their car horns here.',
          'You can play loud music here.',
          'Only buses can drive on this street.',
          'Students must ring their bicycle bells.',
        ],
        correctIndex: 0,
        explanationVi: 'Biển báo có hình chiếc còi bị gạch chéo và chữ "NO HONKING" nghĩa là cấm bấm còi (khu vực cần yên tĩnh).',
      },
      {
        id: 'u3-r3-s2',
        signKey: 'emergency_exit',
        signLabel: 'Emergency Exit',
        question: 'What does this green sign show?',
        options: [
          'The entrance to the sports gym',
          'The way to leave quickly in an emergency',
          'A place for running races',
          'A room for storing school bags',
        ],
        correctIndex: 1,
        explanationVi: 'Biển xanh "EMERGENCY EXIT" chỉ lối thoát hiểm khẩn cấp.',
      },
      {
        id: 'u3-r3-s3',
        signKey: 'car_parking',
        signLabel: 'Car Parking',
        question: 'What can drivers do where they see this blue "P" sign?',
        options: [
          'Wash their cars for free',
          'Park their cars in this area',
          'Drive at high speed',
          'Buy petrol for their cars',
        ],
        correctIndex: 1,
        explanationVi: 'Biển chữ P màu xanh kèm hình ô tô "CAR PARKING" nghĩa là bãi đỗ xe ô tô.',
      },
      {
        id: 'u3-r3-s4',
        signKey: 'no_skateboarding',
        signLabel: 'No Skateboarding',
        question: 'What is NOT allowed in this park area?',
        options: [
          'Walking with friends',
          'Riding a skateboard',
          'Sitting on the benches',
          'Reading a book',
        ],
        correctIndex: 1,
        explanationVi: 'Biển cấm có hình ván trượt và chữ "NO SKATEBOARDING" nghĩa là không được trượt ván ở khu vực này.',
      },
    ],
  },
  listening: {
    exercise1TF: {
      title: 'Listening 1: Mi and Minh talk about their Best Friends',
      introVi: 'Nghe Mi và Minh miêu tả hai người bạn thân là Lan và Chi, sau đó chọn True hoặc False.',
      audioScript: `Mi: Hello! I'd like to talk about my best friend, Lan. She is eleven years old. She is short with long straight black hair and big brown eyes. Lan is very active and friendly. She loves sports, especially volleyball, and she always helps her classmates.
Minh: Hi everyone! My best friend is Chi. We live in the same street. Chi is tall and slim with short curly hair. She is very hard-working and clever. She isn't very talkative, because she is a bit shy, but she is super kind. Right now, she is helping me prepare for our English presentation tomorrow!`,
      questions: [
        {
          id: 'u3-l1-q1',
          statement: 'Lan has short curly hair and blue eyes.',
          isTrue: false,
          explanationVi: 'Sai (False). Lan có mái tóc đen dài thẳng và đôi mắt nâu to ("long straight black hair and big brown eyes").',
        },
        {
          id: 'u3-l1-q2',
          statement: 'Lan is active, friendly, and loves playing volleyball.',
          isTrue: true,
          explanationVi: 'Đúng (True). Mi miêu tả Lan: "very active and friendly. She loves sports, especially volleyball".',
        },
        {
          id: 'u3-l1-q3',
          statement: 'Chi is very talkative and loves talking to everyone.',
          isTrue: false,
          explanationVi: 'Sai (False). Minh nói Chi không nói nhiều lắm vì hơi nhút nhát ("She isn\'t very talkative, because she is a bit shy").',
        },
        {
          id: 'u3-l1-q4',
          statement: 'Right now, Chi is helping Minh prepare for an English presentation.',
          isTrue: true,
          explanationVi: 'Đúng (True). Minh nói: "Right now, she is helping me prepare for our English presentation tomorrow!"',
        },
      ],
    },
    exercise2MCQ: {
      title: 'Listening 2: A Surprise Picnic in the Park',
      introVi: 'Nghe đoạn hội thoại giữa Phong, Nam, Mai và Châu trong buổi dã ngoại rồi chọn A, B, C hoặc D.',
      audioScript: `Phong: What a lovely Sunday! Pass me the biscuits, please, Nam.
Nam: Here you are! Look, who is coming over there?
Phong: Oh, that is Mai and her friend Chau! Hi Mai! Hi Chau!
Mai: Hi Phong and Nam! What are you doing here?
Nam: We are having a small picnic and reading comic books. Look at Chau—she is wearing glasses and carrying a guitar!
Chau: Yes! I love music. Would you like to listen to a song?
Phong: Yes, please! Mai, you always bring the best snacks. What are you making in that lunchbox?
Mai: I am sharing some fresh fruit sandwiches with everyone. Let's sit together and enjoy the music!`,
      questions: [
        {
          id: 'u3-l2-q1',
          question: 'What are Phong and Nam doing in the park?',
          options: [
            'Playing football',
            'Having a picnic and reading comic books',
            'Studying for a Maths test',
            'Riding their bicycles',
          ],
          correctIndex: 1,
          explanationVi: 'Nam trả lời: "We are having a small picnic and reading comic books."',
        },
        {
          id: 'u3-l2-q2',
          question: 'What is Chau carrying?',
          options: ['A camera', 'A basketball', 'A guitar', 'A drawing book'],
          correctIndex: 2,
          explanationVi: 'Nam nhận xét: "she is wearing glasses and carrying a guitar!" (Châu mang theo đàn ghi-ta).',
        },
        {
          id: 'u3-l2-q3',
          question: 'What food does Mai share with her friends?',
          options: ['Biscuits', 'Pizza', 'Fresh fruit sandwiches', 'Ice cream'],
          correctIndex: 2,
          explanationVi: 'Mai nói: "I am sharing some fresh fruit sandwiches with everyone."',
        },
        {
          id: 'u3-l2-q4',
          question: 'What day of the week is the picnic?',
          options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
          correctIndex: 2,
          explanationVi: 'Câu mở đầu Phong nói: "What a lovely Sunday!" (Ngày Chủ nhật).',
        },
      ],
    },
  },
  speaking: {
    sceneKey: 'unit3_friends',
    sceneTitle: 'My Friends — Những người bạn thân của em',
    dialogueQuestions: [
      {
        id: 'u3-sp-d1',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi về ngoại hình và tính cách bạn mới:',
        lines: [
          { label: 'a', speaker: 'Brian', text: 'He is tall with short black hair and bright eyes.' },
          { label: 'b', speaker: 'Ally', text: 'What does your new classmate Kevin look like?' },
          { label: 'c', speaker: 'Brian', text: 'He is very funny and confident. Everyone in class likes him!' },
          { label: 'd', speaker: 'Ally', text: 'And what is he like?' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - b - c - d', 'd - c - b - a'],
        correctIndex: 0,
        explanationVi: 'Ally hỏi ngoại hình "look like" (b) -> Brian tả ngoại hình (a) -> Ally hỏi tính cách "be like" (d) -> Brian tả tính cách (c).',
      },
      {
        id: 'u3-sp-d2',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi các bạn đang làm gì lúc này:',
        lines: [
          { label: 'a', speaker: 'Mai', text: 'Look! She is painting a poster for our English Club in the art room.' },
          { label: 'b', speaker: 'Huy', text: 'Hi Mai! Where is Linh? Is she playing badminton outside?' },
          { label: 'c', speaker: 'Huy', text: 'Wow, she is so creative! Let’s go and help her.' },
          { label: 'd', speaker: 'Mai', text: 'No, she isn’t. She is busy right now.' },
        ],
        options: ['b - d - a - c', 'b - a - d - c', 'd - b - a - c', 'a - c - b - d'],
        correctIndex: 0,
        explanationVi: 'Huy hỏi Linh có đang chơi cầu lông không (b) -> Mai phủ định "No, she isn\'t" (d) -> Mai chỉ Linh đang vẽ áp phích (a) -> Huy khen và rủ sang giúp (c).',
      },
      {
        id: 'u3-sp-d3',
        contextVi: 'Sắp xếp đoạn hội thoại rủ bạn đi xem phim cuối tuần:',
        lines: [
          { label: 'a', speaker: 'An', text: 'I’d love to! What time shall we meet?' },
          { label: 'b', speaker: 'Kien', text: 'Are you free this Saturday evening, An?' },
          { label: 'c', speaker: 'Kien', text: 'Would you like to go to the cinema with me and Nam?' },
          { label: 'd', speaker: 'An', text: 'Yes, I am! Why do you ask?' },
        ],
        options: ['b - d - c - a', 'b - c - d - a', 'c - a - b - d', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Kiên hỏi An có rảnh tối thứ Bảy không (b) -> An bảo có và hỏi lý do (d) -> Kiên mời đi xem phim (c) -> An đồng ý và hỏi giờ hẹn (a).',
      },
      {
        id: 'u3-sp-d4',
        contextVi: 'Sắp xếp đoạn hội thoại kể về người bạn cùng bàn:',
        lines: [
          { label: 'a', speaker: 'Trang', text: 'Yes, we often do our homework together after school.' },
          { label: 'b', speaker: 'Ben', text: 'Who sits next to you in class, Trang?' },
          { label: 'c', speaker: 'Ben', text: 'She sounds really helpful! Do you study together?' },
          { label: 'd', speaker: 'Trang', text: 'That is Ngoc. She is clever and always shares her notes with me.' },
        ],
        options: ['b - d - c - a', 'd - b - c - a', 'b - c - d - a', 'c - a - b - d'],
        correctIndex: 0,
        explanationVi: 'Ben hỏi ai ngồi cạnh Trang (b) -> Trang giới thiệu Ngọc (d) -> Ben khen Ngọc hay giúp đỡ và hỏi có học chung không (c) -> Trang xác nhận (a).',
      },
    ],
    promptCards: [
      {
        id: 'u3-sp-p1',
        question: 'Who is your best friend and what does he/she look like?',
        frame: 'My best friend is ... He/She is ... and has ...',
        hints: ['tall / slim / sporty', 'short curly / long straight hair', 'big eyes / a bright smile'],
        sampleAnswer: 'My best friend is Minh. He is tall and sporty with short black hair and a bright smile.',
        sampleVi: 'Bạn thân nhất của em là Minh. Bạn ấy cao, khỏe khoắn với mái tóc đen ngắn và nụ cười rạng rỡ.',
      },
      {
        id: 'u3-sp-p2',
        question: 'What is your best friend like? (Personality)',
        frame: 'He/She is very ... because he/she always ...',
        hints: ['kind and caring', 'hard-working and clever', 'funny and creative'],
        sampleAnswer: 'She is very kind and hard-working because she always helps me with difficult Maths exercises.',
        sampleVi: 'Bạn ấy rất tốt bụng và chăm chỉ vì bạn ấy luôn giúp em giải những bài Toán khó.',
      },
      {
        id: 'u3-sp-p3',
        question: 'What do you and your best friend like doing together?',
        frame: 'At weekends, we love ... and ...',
        hints: ['riding bikes in the park', 'playing badminton / football', 'reading comic books'],
        sampleAnswer: 'At weekends, we love riding our bikes in the park and reading funny comic books together.',
        sampleVi: 'Cuối tuần, chúng em thích đạp xe trong công viên và cùng đọc truyện tranh vui nhộn.',
      },
      {
        id: 'u3-sp-p4',
        question: 'What are you and your classmates doing right now?',
        frame: 'Right now, I am ... and my friends are ...',
        hints: ['practising English', 'listening to the teacher', 'drawing / writing notes'],
        sampleAnswer: 'Right now, I am practising English speaking, and my classmates are preparing for our group project.',
        sampleVi: 'Ngay lúc này, em đang luyện nói tiếng Anh còn các bạn cùng lớp đang chuẩn bị cho dự án nhóm.',
      },
    ],
  },
  grammar: {
    points: [
      {
        id: 'u3-gr-1',
        title: '1. Present Continuous (Thì Hiện Tại Tiếp Diễn)',
        subtitleVi: 'Diễn tả hành động ĐANG xảy ra ngay lúc nói hoặc kế hoạch đã sắp xếp trong tương lai gần.',
        formulaRows: [
          {
            label: 'Khẳng định (+)',
            formula: 'S + am / is / are + V-ing',
            example: 'Look! Nam is playing football with his friends.',
            exampleVi: 'Nhìn kìa! Nam đang chơi đá bóng với các bạn.',
          },
          {
            label: 'Phủ định (-)',
            formula: 'S + am / is / are + not + V-ing',
            example: 'They aren’t watching TV at the moment.',
            exampleVi: 'Lúc này họ không đang xem TV.',
          },
          {
            label: 'Nghi vấn (?)',
            formula: 'Am / Is / Are + S + V-ing?',
            example: 'Are you doing your homework now? — Yes, I am.',
            exampleVi: 'Bạn đang làm bài tập phải không? — Đúng rồi.',
          },
        ],
        notes: [
          'Dấu hiệu nhận biết: now, right now, at the moment, at present, Look!, Listen!, Be quiet!',
          'Quy tắc thêm -ing: bỏ "e" câm (make -> making, write -> writing); gấp đôi phụ âm cuối với từ 1 âm tiết C-V-C (run -> running, sit -> sitting, swim -> swimming); đổi "ie" -> "y" (lie -> lying).',
          'KHÔNG dùng thì tiếp diễn với các động từ chỉ trạng thái: like, love, hate, want, know, understand, need.',
        ],
        tips: [
          'Phân biệt nhanh: Hiện tại đơn (thói quen: every day, usually) vs Hiện tại tiếp diễn (đang diễn ra: now, Look!).',
        ],
      },
      {
        id: 'u3-gr-2',
        title: '2. Mô tả ngoại hình & tính cách (Appearance vs Personality)',
        subtitleVi: 'Phân biệt hai câu hỏi cực hay gặp trong đề thi lớp 6.',
        formulaRows: [
          {
            label: 'Hỏi ngoại hình',
            formula: 'What + do/does + S + look like?',
            example: 'What does she look like? — She is tall and has long hair.',
            exampleVi: 'Bạn ấy trông như thế nào? — Bạn ấy cao và có tóc dài.',
          },
          {
            label: 'Hỏi tính cách',
            formula: 'What + am/is/are + S + like?',
            example: 'What is he like? — He is friendly, clever, and caring.',
            exampleVi: 'Cậu ấy có tính cách thế nào? — Cậu ấy thân thiện, thông minh và chu đáo.',
          },
        ],
        notes: [
          'Dùng động từ "to be" với tính từ chỉ vóc dáng/tính cách: She is slim / kind / funny.',
          'Dùng "have / has" với đặc điểm bộ phận cơ thể: She has long curly hair and big eyes.',
        ],
        tips: [
          'Nhớ: có chữ "look" -> hỏi bề ngoài; KHÔNG có "look" (be like) -> hỏi tính cách!',
        ],
      },
    ],
    quickQuiz: [
      {
        id: 'u3-gq-1',
        question: 'Listen! Someone ______ the guitar in the music room.',
        options: ['plays', 'is playing', 'play', 'are playing'],
        correctIndex: 1,
        explanationVi: 'Có dấu hiệu "Listen!" (Nghe kìa!) -> thì Hiện tại tiếp diễn. "Someone" đi với số ít -> "is playing".',
      },
      {
        id: 'u3-gq-2',
        question: 'Mai and Chau ______ sandwiches for the picnic right now.',
        options: ['is making', 'makes', 'are making', 'make'],
        correctIndex: 2,
        explanationVi: 'Có "right now" và chủ ngữ số nhiều "Mai and Chau" -> "are making" (bỏ e rồi thêm -ing).',
      },
      {
        id: 'u3-gq-3',
        question: 'What ______ your new friend ______? — He is patient and funny.',
        options: ['does / look like', 'is / like', 'does / like', 'is / look like'],
        correctIndex: 1,
        explanationVi: 'Câu trả lời nói về tính cách (patient and funny) -> dùng cấu trúc hỏi tính cách "What is ... like?".',
      },
      {
        id: 'u3-gq-4',
        question: 'My best friend ______ curly black hair and a round face.',
        options: ['is', 'are', 'have', 'has'],
        correctIndex: 3,
        explanationVi: 'Miêu tả đặc điểm mái tóc và khuôn mặt với chủ ngữ số ít "My best friend" -> dùng "has".',
      },
    ],
  },
  writing: {
    questions: [
      {
        id: 'u3-wr-1',
        typeLabel: 'Sắp xếp đoạn văn ngắn (My Best Friend)',
        sentences: [
          { label: 'a', text: 'He is tall and sporty with short black hair and a friendly smile.' },
          { label: 'b', text: 'My best friend at school is Hoang, who sits next to me in Class 6.3.' },
          { label: 'c', text: 'I feel really lucky to have such a wonderful friend like Hoang.' },
          { label: 'd', text: 'Besides being clever, he is very kind and always helps me with Maths.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu bạn thân (b) -> Miêu tả ngoại hình (a) -> Miêu tả tính cách (d) -> Câu kết bày tỏ cảm xúc (c).',
      },
      {
        id: 'u3-wr-2',
        typeLabel: 'Sắp xếp lá thư gửi bạn (A Letter from Summer Camp)',
        greeting: 'Dear Mom and Dad,',
        closing: 'Lots of love, Linh',
        sentences: [
          { label: 'a', text: 'Right now, we are sitting around a big campfire and singing English songs.' },
          { label: 'b', text: 'I am having an amazing time here at the Superstar Summer Camp!' },
          { label: 'c', text: 'See you both on Sunday afternoon!' },
          { label: 'd', text: 'I have two new friends from Da Nang; they are very funny and creative.' },
        ],
        options: ['b - d - a - c', 'b - a - c - d', 'd - b - a - c', 'a - b - d - c'],
        correctIndex: 0,
        explanationVi: 'Mở đầu thông báo vui ở trại hè (b) -> Kể về bạn mới quen (d) -> Kể hoạt động đang diễn ra lúc viết thư (a) -> Lời hẹn gặp lại (c).',
      },
      {
        id: 'u3-wr-3',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Our Weekend Picnic)',
        sentences: [
          { label: 'a', text: 'First, we spread a large blanket under a shady tree near the lake.' },
          { label: 'b', text: 'This Sunday morning, my friends and I are enjoying a fun picnic in the park.' },
          { label: 'c', text: 'We are laughing so much because everyone is telling funny stories.' },
          { label: 'd', text: 'Then, Mai shares her tasty sandwiches while Nam plays his guitar.' },
        ],
        options: ['b - a - d - c', 'a - d - b - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Câu mở đầu giới thiệu buổi dã ngoại (b) -> Đầu tiên "First" (a) -> Tiếp theo "Then" (d) -> Không khí vui vẻ kết đoạn (c).',
      },
      {
        id: 'u3-wr-4',
        typeLabel: 'Sắp xếp đoạn văn ngắn (A Good Friend)',
        sentences: [
          { label: 'a', text: 'A true friend always listens carefully when you feel sad or worried.' },
          { label: 'b', text: 'In my opinion, being a good friend is very simple and meaningful.' },
          { label: 'c', text: 'When we care for each other, our friendship grows stronger every day.' },
          { label: 'd', text: 'Good friends also share happy moments and help one another at school.' },
        ],
        options: ['b - a - d - c', 'a - b - c - d', 'b - d - c - a', 'd - a - b - c'],
        correctIndex: 0,
        explanationVi: 'Nêu quan điểm mở đoạn (b) -> Phẩm chất 1: lắng nghe khi buồn (a) -> Phẩm chất 2 "also": chia sẻ niềm vui và giúp học tập (d) -> Kết luận (c).',
      },
    ],
  },
};
