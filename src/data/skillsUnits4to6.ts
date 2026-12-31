import type { UnitData } from '../types';

type UnitSkillsBundle = Pick<UnitData, 'reading' | 'listening' | 'speaking' | 'grammar' | 'writing'>;

export const UNIT4_SKILLS: UnitSkillsBundle = {
  reading: {
    part1Notice: {
      title: 'Green Street Neighbourhood Charity Shop',
      noticeType: 'Thông báo cộng đồng',
      text: `VISIT OUR NEIGHBOURHOOD CHARITY SHOP!
Looking for good books, clean toys, or warm clothes at super low prices? Come to Green Street Charity Shop, right opposite the post office and next to the bakery! We are open from Tuesday to Sunday, 9:00 a.m. to 5:30 p.m. All the money we collect helps poor children in our town buy school supplies. Do you have storybooks or board games you no longer use? Please donate them to our friendly volunteers at the front desk. Everything here is cheaper than at big shopping malls, and your visit makes our neighbourhood kinder and greener!`,
      questions: [
        {
          id: 'u4-r1-q1',
          question: 'Where is Green Street Charity Shop located?',
          options: [
            'Behind the railway station',
            'Opposite the post office and next to the bakery',
            'Inside a big shopping mall',
            'Near the cathedral',
          ],
          correctIndex: 1,
          explanationVi: 'Thông báo ghi: "right opposite the post office and next to the bakery!" (đối diện bưu điện và cạnh tiệm bánh).',
        },
        {
          id: 'u4-r1-q2',
          question: 'On which day is the charity shop CLOSED?',
          options: ['Monday', 'Tuesday', 'Saturday', 'Sunday'],
          correctIndex: 0,
          explanationVi: 'Cửa hàng mở cửa "from Tuesday to Sunday" (từ thứ Ba đến Chủ nhật), nên đóng cửa vào thứ Hai (Monday).',
        },
        {
          id: 'u4-r1-q3',
          question: 'How is the money from the shop used?',
          options: [
            'To build a new cinema',
            'To help poor children buy school supplies',
            'To pay for street lights',
            'To open a modern café',
          ],
          correctIndex: 1,
          explanationVi: 'Câu "All the money we collect helps poor children in our town buy school supplies" nêu rõ mục đích quyên góp.',
        },
        {
          id: 'u4-r1-q4',
          question: 'What are the prices like compared to big shopping malls?',
          options: ['More expensive', 'Cheaper', 'The same', 'Twice as high'],
          correctIndex: 1,
          explanationVi: 'Thông báo viết: "Everything here is cheaper than at big shopping malls" (rẻ hơn ở trung tâm thương mại lớn).',
        },
      ],
    },
    part2Passage: {
      title: 'City Centre vs. Suburbs: Two Neighbourhoods',
      text: `Last year, my family moved from the busy city centre of London to a quiet suburb about fifteen kilometres away. At first, I missed our old neighbourhood because everything there was so exciting and convenient. In the city centre, there were wide streets, bright shopping malls, famous art galleries, cinemas, and restaurants on almost every corner. You could walk to a bookstore or a coffee shop in just five minutes! However, living in the centre also had some disadvantages. The streets were always crowded with buses and cars, the air was polluted, and the shops were much more expensive than in other areas.

Now, I really enjoy living in our new suburban neighbourhood. It is much quieter, cleaner, and more peaceful than the city centre. Our new street is lined with green trees, and there is a lovely square with a fountain where children ride bikes every afternoon. There is a local supermarket, a small library, a chemist’s, and a fantastic bakery only two blocks from my house. The people here are friendlier and always say hello when we walk past. Although it takes my parents a little longer to go to work by train, we all agree that life in the suburbs is healthier and happier for our family.`,
      questions: [
        {
          id: 'u4-r2-q1',
          statement: 'The writer’s family moved from the suburbs to the city centre last year.',
          isTrue: false,
          explanationVi: 'Sai (False). Gia đình chuyển từ trung tâm thành phố RA vùng ngoại ô ("moved from the busy city centre... to a quiet suburb").',
        },
        {
          id: 'u4-r2-q2',
          statement: 'In the city centre, the air was polluted and shops were more expensive.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 1 viết: "the air was polluted, and the shops were much more expensive".',
        },
        {
          id: 'u4-r2-q3',
          statement: 'There is no supermarket or bakery near the new house in the suburbs.',
          isTrue: false,
          explanationVi: 'Sai (False). Có cả siêu thị địa phương và tiệm bánh cách nhà chỉ hai dãy nhà ("a local supermarket... and a fantastic bakery only two blocks from my house").',
        },
        {
          id: 'u4-r2-q4',
          statement: 'The new neighbourhood is quieter, cleaner, and friendlier than the old one.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 2 viết: "much quieter, cleaner, and more peaceful... The people here are friendlier".',
        },
      ],
    },
    part3Signs: [
      {
        id: 'u4-r3-s1',
        signKey: 'opening_hours',
        signLabel: 'Opening Hours: 8:00 - 16:00',
        question: 'When can you visit the local art gallery with this sign?',
        options: [
          'At 7:30 in the morning',
          'Between 8:00 a.m. and 4:00 p.m.',
          'At 6:00 in the evening',
          'Only at midnight',
        ],
        correctIndex: 1,
        explanationVi: 'Biển "OPENING HOURS 8:00 - 16:00" nghĩa là giờ mở cửa từ 8 giờ sáng đến 4 giờ chiều (16:00).',
      },
      {
        id: 'u4-r3-s2',
        signKey: 'service_24h',
        signLabel: '24 Hour Service',
        question: 'What does this sign on a neighbourhood pharmacy mean?',
        options: [
          'It opens only for 24 minutes a day.',
          'It serves customers day and night without closing.',
          'It is closed on Sundays.',
          'You must wait 24 hours for medicine.',
        ],
        correctIndex: 1,
        explanationVi: '"24 HOUR SERVICE" nghĩa là phục vụ liên tục 24 giờ cả ngày lẫn đêm.',
      },
      {
        id: 'u4-r3-s3',
        signKey: 'reduced_speed',
        signLabel: 'Reduced Speed Ahead — 30 km/h',
        question: 'What must drivers do when they see this street sign?',
        options: [
          'Drive faster than 50 km/h',
          'Slow down carefully ahead',
          'Stop and leave their cars',
          'Turn left immediately',
        ],
        correctIndex: 1,
        explanationVi: '"REDUCED SPEED AHEAD" nhắc người lái xe giảm tốc độ ở phía trước (ví dụ qua khu dân cư/trường học).',
      },
      {
        id: 'u4-r3-s4',
        signKey: 'camera_area',
        signLabel: 'CCTV Security Cameras In Operation',
        question: 'What does this sign in the neighbourhood square tell you?',
        options: [
          'You can buy cameras at a cheap price here.',
          'You are not allowed to take selfies here.',
          'Security cameras are recording this area for safety.',
          'There is a photography contest today.',
        ],
        correctIndex: 2,
        explanationVi: 'Biển hình camera và chữ "CCTV SECURITY CAMERAS IN OPERATION" báo khu vực có camera an ninh giám sát.',
      },
    ],
  },
  listening: {
    exercise1TF: {
      title: "Listening 1: Vy's Neighbourhood in Ho Chi Minh City",
      introVi: 'Nghe Vy giới thiệu về khu phố nơi bạn ấy sống và chọn Đúng (True) hoặc Sai (False).',
      audioScript: `Hi! My name is Vy and I live in the suburbs of Ho Chi Minh City. I really love my neighbourhood because it is spacious and peaceful. There are many parks, shops, and markets near my house, so it is very convenient for my family. The streets here are wider and cleaner than the streets in the city centre. My favourite place is the green park next to the local library. Every afternoon, I walk there with my dog. However, there is one thing I dislike: my school is quite far from home, so it takes me twenty-five minutes to get there by bus.`,
      questions: [
        {
          id: 'u4-l1-q1',
          statement: 'Vy lives in the busy centre of Ho Chi Minh City.',
          isTrue: false,
          explanationVi: 'Sai (False). Vy sống ở vùng ngoại ô ("in the suburbs of Ho Chi Minh City").',
        },
        {
          id: 'u4-l1-q2',
          statement: 'There are parks, shops, and markets near Vy’s house.',
          isTrue: true,
          explanationVi: 'Đúng (True). Vy nói: "There are many parks, shops, and markets near my house".',
        },
        {
          id: 'u4-l1-q3',
          statement: 'The streets in Vy’s neighbourhood are narrower than in the city centre.',
          isTrue: false,
          explanationVi: 'Sai (False). Đường ở khu Vy rộng hơn và sạch hơn ("wider and cleaner than the streets in the city centre").',
        },
        {
          id: 'u4-l1-q4',
          statement: 'It takes Vy twenty-five minutes to go to school by bus.',
          isTrue: true,
          explanationVi: 'Đúng (True). Cuối đoạn Vy nói: "it takes me twenty-five minutes to get there by bus."',
        },
      ],
    },
    exercise2MCQ: {
      title: 'Listening 2: Asking for Directions in Hoi An',
      introVi: 'Nghe Phong, Nick và Khang hỏi đường ở Hội An rồi chọn đáp án A, B, C hoặc D.',
      audioScript: `Nick: Wow, Hoi An is so beautiful! Where shall we go first, Khang?
Khang: Let's go to Tan Ky House first, then the art gallery, and finally the temple.
Phong: Oh no, I think we are lost! Let's ask that local girl for directions. Excuse me, could you tell us the way to Tan Ky House?
Girl: Sure! Go straight along this street, then take the second turning on the left. Walk past the bakery, and Tan Ky House is on your right, opposite a small café.
Nick: Thank you so much! Is the art gallery near there too?
Girl: Yes, it is just five minutes on foot from Tan Ky House. Have a lovely day in Hoi An!`,
      questions: [
        {
          id: 'u4-l2-q1',
          question: 'Which place do the boys want to visit FIRST?',
          options: ['The temple', 'Tan Ky House', 'The railway station', 'The market'],
          correctIndex: 1,
          explanationVi: 'Khang đề xuất: "Let\'s go to Tan Ky House first" (đi Nhà cổ Tấn Ký đầu tiên).',
        },
        {
          id: 'u4-l2-q2',
          question: 'Which turning should they take to reach Tan Ky House?',
          options: [
            'The first turning on the right',
            'The second turning on the left',
            'The third turning on the left',
            'The first turning on the left',
          ],
          correctIndex: 1,
          explanationVi: 'Cô gái chỉ đường: "take the second turning on the left" (rẽ trái ở ngã rẽ thứ hai).',
        },
        {
          id: 'u4-l2-q3',
          question: 'Where is Tan Ky House located?',
          options: [
            'On the left, next to a temple',
            'On the right, opposite a small café',
            'Behind the post office',
            'Between two supermarkets',
          ],
          correctIndex: 1,
          explanationVi: 'Đoạn nghe nêu rõ: "Tan Ky House is on your right, opposite a small café."',
        },
        {
          id: 'u4-l2-q4',
          question: 'How far is the art gallery from Tan Ky House?',
          options: ['Five minutes on foot', 'Twenty minutes by bus', 'Ten minutes by bike', 'Thirty minutes on foot'],
          correctIndex: 0,
          explanationVi: 'Cô gái đáp: "it is just five minutes on foot from Tan Ky House." (chỉ 5 phút đi bộ).',
        },
      ],
    },
  },
  speaking: {
    sceneKey: 'unit4_neighbourhood',
    sceneTitle: 'My Neighbourhood — Khu phố nơi em sống',
    dialogueQuestions: [
      {
        id: 'u4-sp-d1',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi đường đến bưu điện:',
        lines: [
          { label: 'a', speaker: 'Local', text: 'Go straight ahead, then take the first turning on your right.' },
          { label: 'b', speaker: 'Tourist', text: 'Excuse me! Could you tell me the way to the post office?' },
          { label: 'c', speaker: 'Tourist', text: 'Thank you very much for your help!' },
          { label: 'd', speaker: 'Local', text: 'You’re welcome! It is right next to the big bakery.' },
        ],
        options: ['b - a - c - d', 'b - d - a - c', 'a - b - c - d', 'c - d - b - a'],
        correctIndex: 0,
        explanationVi: 'Du khách hỏi đường (b) -> Người dân chỉ đi thẳng rồi rẽ phải ngã đầu tiên (a) -> Du khách cảm ơn (c) -> Người dân đáp lại và nhắc vị trí cạnh tiệm bánh (d).',
      },
      {
        id: 'u4-sp-d2',
        contextVi: 'Sắp xếp đoạn hội thoại so sánh hai khu phố:',
        lines: [
          { label: 'a', speaker: 'Brian', text: 'Yes, it is much quieter and cleaner than my old flat in the centre.' },
          { label: 'b', speaker: 'Ally', text: 'Do you like your new neighbourhood in the suburbs, Brian?' },
          { label: 'c', speaker: 'Brian', text: 'True, but the air is fresher and the people are friendlier!' },
          { label: 'd', speaker: 'Ally', text: 'Really? Isn’t it a bit more boring than the city centre?' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - b - d - c', 'd - c - b - a'],
        correctIndex: 0,
        explanationVi: 'Ally hỏi Brian có thích khu phố mới không (b) -> Brian khen yên tĩnh và sạch hơn (a) -> Ally hỏi có hơi buồn hơn trung tâm không (d) -> Brian đồng ý nhưng nêu điểm tốt (c).',
      },
      {
        id: 'u4-sp-d3',
        contextVi: 'Sắp xếp đoạn hội thoại tìm hiệu sách gần nhà:',
        lines: [
          { label: 'a', speaker: 'Nam', text: 'Is it far from here?' },
          { label: 'b', speaker: 'Linh', text: 'Yes, there is a big one on Le Loi Street, opposite the square.' },
          { label: 'c', speaker: 'Nam', text: 'Excuse me, is there a bookstore near here?' },
          { label: 'd', speaker: 'Linh', text: 'No, it only takes about five minutes to walk there.' },
        ],
        options: ['c - b - a - d', 'c - a - b - d', 'b - c - d - a', 'a - d - c - b'],
        correctIndex: 0,
        explanationVi: 'Nam hỏi có hiệu sách gần đây không (c) -> Linh chỉ vị trí trên phố Lê Lợi (b) -> Nam hỏi có xa không (a) -> Linh đáp chỉ đi bộ 5 phút (d).',
      },
      {
        id: 'u4-sp-d4',
        contextVi: 'Sắp xếp đoạn hội thoại rủ nhau khám phá quảng trường mới:',
        lines: [
          { label: 'a', speaker: 'Mai', text: 'Sounds great! Let’s meet in front of the cinema at 4:00 p.m.' },
          { label: 'b', speaker: 'Phong', text: 'Have you seen the new square in our neighbourhood, Mai?' },
          { label: 'c', speaker: 'Phong', text: 'Shall we ride our bikes there this afternoon?' },
          { label: 'd', speaker: 'Mai', text: 'Not yet! My brother says it is wider and prettier than the old park.' },
        ],
        options: ['b - d - c - a', 'b - c - d - a', 'd - b - c - a', 'c - a - b - d'],
        correctIndex: 0,
        explanationVi: 'Phong hỏi Mai đã thấy quảng trường mới chưa (b) -> Mai nói chưa và khen theo lời anh trai (d) -> Phong rủ chiều nay đạp xe tới đó (c) -> Mai đồng ý và hẹn giờ (a).',
      },
    ],
    promptCards: [
      {
        id: 'u4-sp-p1',
        question: 'Where is your neighbourhood and what is it like?',
        frame: 'I live in a ... neighbourhood in ... It is ...',
        hints: ['quiet / peaceful / modern', 'wide streets and green trees', 'friendly neighbours'],
        sampleAnswer: 'I live in a peaceful neighbourhood in the suburbs. It has wide streets, tall trees, and very friendly neighbours.',
        sampleVi: 'Em sống ở một khu phố yên bình ở ngoại ô. Nơi đây có đường rộng, cây cao và hàng xóm rất thân thiện.',
      },
      {
        id: 'u4-sp-p2',
        question: 'What places are there near your house?',
        frame: 'Near my house, there is a ..., a ..., and a ...',
        hints: ['supermarket / bakery / park', 'post office / library / café', 'convenient for shopping'],
        sampleAnswer: 'Near my house, there is a clean park, a supermarket, a bakery, and a small library. It is very convenient!',
        sampleVi: 'Gần nhà em có công viên sạch đẹp, siêu thị, tiệm bánh và thư viện nhỏ. Rất tiện lợi!',
      },
      {
        id: 'u4-sp-p3',
        question: 'Compare your neighbourhood with the city centre.',
        frame: 'My neighbourhood is ...er / more ... than the city centre.',
        hints: ['quieter and cleaner', 'cheaper than', 'more peaceful / less crowded'],
        sampleAnswer: 'My neighbourhood is quieter, cleaner, and more peaceful than the noisy city centre.',
        sampleVi: 'Khu phố của em yên tĩnh hơn, sạch sẽ hơn và bình yên hơn trung tâm thành phố ồn ào.',
      },
      {
        id: 'u4-sp-p4',
        question: 'Give directions from your house to your school or nearest park.',
        frame: 'First, go straight ... Then, turn left/right ... It is on your ...',
        hints: ['go straight along the street', 'take the first turning on the left', 'opposite the market'],
        sampleAnswer: 'First, go straight along Hoa Binh Street. Then, take the second turning on the right. The park is on your left.',
        sampleVi: 'Đầu tiên đi thẳng theo đường Hòa Bình. Sau đó rẽ phải ở ngã rẽ thứ hai. Công viên nằm bên trái bạn.',
      },
    ],
  },
  grammar: {
    points: [
      {
        id: 'u4-gr-1',
        title: '1. Comparative Adjectives — Tính từ ngắn (Short Adjectives)',
        subtitleVi: 'Dùng để so sánh 2 người, 2 vật hoặc 2 địa điểm với nhau.',
        formulaRows: [
          {
            label: 'Công thức chuẩn',
            formula: 'S1 + be + adj-er + than + S2',
            example: 'My street is quieter and cleaner than Main Street.',
            exampleVi: 'Phố của mình yên tĩnh và sạch sẽ hơn đường Main.',
          },
          {
            label: 'Tận cùng là -e',
            formula: 'Chỉ thêm -r (wide -> wider, large -> larger)',
            example: 'This square is larger than the old park.',
            exampleVi: 'Quảng trường này rộng hơn công viên cũ.',
          },
          {
            label: '1 âm tiết (C-V-C)',
            formula: 'Gấp đôi phụ âm cuối + er (big -> bigger, hot -> hotter)',
            example: 'Ho Chi Minh City is bigger than Da Nang.',
            exampleVi: 'TP. Hồ Chí Minh lớn hơn Đà Nẵng.',
          },
          {
            label: '2 âm tiết tận cùng là -y',
            formula: 'Đổi y -> ier (noisy -> noisier, busy -> busier)',
            example: 'The city centre is noisier than the suburbs.',
            exampleVi: 'Trung tâm thành phố ồn ào hơn vùng ngoại ô.',
          },
        ],
        notes: [
          'Tính từ ngắn là tính từ có 1 âm tiết (tall, big, cheap, wide) hoặc 2 âm tiết tận cùng bằng -y, -er, -ow, -le (busy, quiet, narrow, simple).',
        ],
        tips: [
          'Đừng bao giờ quên từ "than" khi có đối tượng thứ hai để so sánh!',
        ],
      },
      {
        id: 'u4-gr-2',
        title: '2. Tính từ dài & Tính từ bất quy tắc',
        subtitleVi: 'Cách chia so sánh hơn cho tính từ từ 2 âm tiết trở lên và các trường hợp đặc biệt.',
        formulaRows: [
          {
            label: 'Tính từ dài (≥ 2 âm tiết)',
            formula: 'S1 + be + more + adj + than + S2',
            example: 'Life in the suburbs is more peaceful than in the city.',
            exampleVi: 'Cuộc sống ở ngoại ô thanh bình hơn ở thành phố.',
          },
          {
            label: 'Bất quy tắc cần thuộc lòng',
            formula: 'good -> better | bad -> worse | far -> farther/further',
            example: 'The food at this bakery is better than at the supermarket.',
            exampleVi: 'Đồ ăn ở tiệm bánh này ngon hơn ở siêu thị.',
          },
        ],
        notes: [
          'Tuyệt đối KHÔNG kết hợp cả "more" và "-er" (Sai: more cheaper -> Đúng: cheaper).',
          'Các tính từ dài thường gặp Unit 4: expensive, convenient, peaceful, polluted, exciting, modern, crowded.',
        ],
        tips: [
          'Mẹo nhớ 3 từ bất quy tắc: Good -> Better (tốt hơn), Bad -> Worse (tệ hơn), Far -> Farther (xa hơn).',
        ],
      },
    ],
    quickQuiz: [
      {
        id: 'u4-gq-1',
        question: 'The streets in my neighbourhood are ______ than those in the old town.',
        options: ['wide', 'more wide', 'wider', 'widest'],
        correctIndex: 2,
        explanationVi: '"wide" là tính từ ngắn kết thúc bằng -e -> chỉ cần thêm -r thành "wider".',
      },
      {
        id: 'u4-gq-2',
        question: 'Living in the city centre is ______ than living in the countryside.',
        options: ['expensive', 'expensiver', 'more expensive', 'most expensive'],
        correctIndex: 2,
        explanationVi: '"expensive" là tính từ dài (3 âm tiết) -> so sánh hơn dùng "more expensive than".',
      },
      {
        id: 'u4-gq-3',
        question: 'A big shopping mall is usually ______ than a small local bookstore.',
        options: ['noisy', 'more noisy', 'noisier', 'noisiest'],
        correctIndex: 2,
        explanationVi: '"noisy" có 2 âm tiết tận cùng là -y -> đổi y thành ier -> "noisier".',
      },
      {
        id: 'u4-gq-4',
        question: 'The air in the green park is much ______ than on the crowded highway.',
        options: ['gooder', 'more good', 'better', 'best'],
        correctIndex: 2,
        explanationVi: 'So sánh hơn bất quy tắc của "good" là "better".',
      },
    ],
  },
  writing: {
    questions: [
      {
        id: 'u4-wr-1',
        typeLabel: 'Sắp xếp đoạn văn ngắn (My Neighbourhood)',
        sentences: [
          { label: 'a', text: 'There are wide streets, a sunny park, a supermarket, and a bakery near my house.' },
          { label: 'b', text: 'I live in a peaceful neighbourhood in the suburbs of Da Nang.' },
          { label: 'c', text: 'Overall, I love living here because it is convenient and very safe.' },
          { label: 'd', text: 'The air here is fresher and the people are friendlier than in the city centre.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu nơi sống (b) -> Kể các địa điểm tiện ích xung quanh (a) -> So sánh ưu điểm với trung tâm (d) -> Câu kết "Overall" (c).',
      },
      {
        id: 'u4-wr-2',
        typeLabel: 'Sắp xếp email chỉ đường (Directions to My House)',
        greeting: 'Dear Tom,',
        closing: 'See you at 3:00 p.m., Khang',
        sentences: [
          { label: 'a', text: 'First, get off the bus at the Central Square stop and walk straight ahead.' },
          { label: 'b', text: 'I am so happy that you are coming to visit my house this Saturday!' },
          { label: 'c', text: 'My house is number 15, right opposite the green pharmacy.' },
          { label: 'd', text: 'Then, take the second turning on the left into Lotus Street.' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - d - c - b', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Chào mừng bạn đến chơi (b) -> Bước 1 "First" (a) -> Bước 2 "Then" (d) -> Chỉ rõ số nhà và điểm nhận diện đối diện hiệu thuốc (c).',
      },
      {
        id: 'u4-wr-3',
        typeLabel: 'Sắp xếp đoạn văn ngắn (City Life vs. Suburbs)',
        sentences: [
          { label: 'a', text: 'On the other hand, the suburbs are quieter, greener, and cheaper for families.' },
          { label: 'b', text: 'Life in the city centre and life in the suburbs are quite different.' },
          { label: 'c', text: 'For me, I prefer the suburbs because I love fresh air and peaceful streets.' },
          { label: 'd', text: 'The city centre is exciting with many cinemas and malls, but it is often crowded.' },
        ],
        options: ['b - d - a - c', 'b - a - d - c', 'd - a - b - c', 'c - b - d - a'],
        correctIndex: 0,
        explanationVi: 'Câu mở đầu so sánh hai nơi (b) -> Nói về trung tâm thành phố (d) -> Đối lập với ngoại ô "On the other hand" (a) -> Quan điểm cá nhân "For me" (c).',
      },
      {
        id: 'u4-wr-4',
        typeLabel: 'Sắp xếp đoạn văn ngắn (A Walk in Hoi An)',
        sentences: [
          { label: 'a', text: 'Next, we visited an art gallery and bought two lovely lanterns at a small shop.' },
          { label: 'b', text: 'Yesterday afternoon, my friends and I went for a walk in Hoi An Ancient Town.' },
          { label: 'c', text: 'It was a wonderful trip, and we took dozens of colourful photos!' },
          { label: 'd', text: 'First, we walked along the narrow streets to see the historic yellow houses.' },
        ],
        options: ['b - d - a - c', 'b - a - d - c', 'd - a - b - c', 'c - b - d - a'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu chuyến đi bộ ở Hội An (b) -> Đầu tiên "First" (d) -> Tiếp theo "Next" (a) -> Câu kết cảm nhận (c).',
      },
    ],
  },
};

export const UNIT5_SKILLS: UnitSkillsBundle = {
  reading: {
    part1Notice: {
      title: 'Discover Cuc Phuong National Park!',
      noticeType: 'Quảng cáo du lịch thiên nhiên',
      text: `EXPLORE CUC PHUONG NATIONAL PARK!
Welcome to Viet Nam’s oldest national park, located only 120 km south of Ha Noi! Visitors can hike through lush green forests, see thousand-year-old trees, explore mysterious caves, and watch colourful butterflies in spring. Don’t forget to bring comfortable walking shoes, a hat, suncream, a water bottle, and a waterproof coat just in case it rains. Remember our park rules: you must stay on the marked paths, and you mustn’t litter or feed wild animals. Entrance tickets are 60,000 VND for adults and 20,000 VND for students. Come and enjoy nature!`,
      questions: [
        {
          id: 'u5-r1-q1',
          question: 'How far is Cuc Phuong National Park from Ha Noi?',
          options: ['About 20 km', 'About 60 km', 'About 120 km', 'About 200 km'],
          correctIndex: 2,
          explanationVi: 'Thông báo ghi: "located only 120 km south of Ha Noi!" (cách Hà Nội 120 km về phía nam).',
        },
        {
          id: 'u5-r1-q2',
          question: 'What should visitors bring in case it rains?',
          options: ['A sleeping bag', 'A waterproof coat', 'A plaster', 'A pair of scissors'],
          correctIndex: 1,
          explanationVi: 'Câu "and a waterproof coat just in case it rains" khuyên mang áo mưa/áo khoác chống nước phòng khi trời mưa.',
        },
        {
          id: 'u5-r1-q3',
          question: 'Which rule MUST visitors follow in the park?',
          options: [
            'You must feed the wild animals.',
            'You must pick butterflies.',
            'You must stay on the marked paths.',
            'You must camp anywhere you like.',
          ],
          correctIndex: 2,
          explanationVi: 'Nội quy công viên ghi: "you must stay on the marked paths, and you mustn\'t litter or feed wild animals."',
        },
        {
          id: 'u5-r1-q4',
          question: 'How much is an entrance ticket for a Grade 6 student?',
          options: ['Free', '20,000 VND', '60,000 VND', '120,000 VND'],
          correctIndex: 1,
          explanationVi: 'Giá vé vào cổng là "20,000 VND for students" (20.000 đồng cho học sinh).',
        },
      ],
    },
    part2Passage: {
      title: 'Nha Trang — A Wonderful Coastal City',
      text: `Nha Trang is one of the most famous seaside cities in central Viet Nam. Every year, thousands of Vietnamese and international tourists travel here to enjoy its sunny weather, clear blue water, and long white sandy beaches. Unlike some big cities that are rainy for many months, Nha Trang has pleasant sunshine almost all year round, making it an ideal place for swimming, boat trips, and water sports.

One of the most exciting places to visit in Nha Trang is Hon Mun Island, where the sea is crystal clear. Tourists can take a wooden boat there, put on snorkels, and watch colourful coral reefs and hundreds of tiny tropical fish swimming below. Families with children also love visiting Tri Nguyen Aquarium, which is shaped like a giant ancient pirate ship! Inside, you can see sea turtles, friendly sharks, and many rare ocean creatures.

Before you explore Nha Trang’s islands and beaches, remember to pack a few essential items: suncream to protect your skin, a wide sun hat, sunglasses, and plenty of drinking water. You must keep the beaches clean and mustn’t leave any plastic bottles in the sand. With delicious fresh seafood, friendly local people, and amazing natural landscapes, Nha Trang is truly a gem of Viet Nam.`,
      questions: [
        {
          id: 'u5-r2-q1',
          statement: 'Nha Trang is located in northern Viet Nam and is rainy all year round.',
          isTrue: false,
          explanationVi: 'Sai (False). Nha Trang ở miền Trung ("central Viet Nam") và có nắng đẹp gần như quanh năm ("pleasant sunshine almost all year round").',
        },
        {
          id: 'u5-r2-q2',
          statement: 'At Hon Mun Island, visitors can see colourful coral reefs and tropical fish.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 2 viết: "watch colourful coral reefs and hundreds of tiny tropical fish swimming below."',
        },
        {
          id: 'u5-r2-q3',
          statement: 'Tri Nguyen Aquarium looks like a giant ancient pirate ship.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 2 viết: "Tri Nguyen Aquarium, which is shaped like a giant ancient pirate ship!"',
        },
        {
          id: 'u5-r2-q4',
          statement: 'Tourists do not need suncream or a hat when visiting Nha Trang.',
          isTrue: false,
          explanationVi: 'Sai (False). Đoạn 3 nhắc cần mang kem chống nắng và mũ rộng vành ("suncream to protect your skin, a wide sun hat").',
        },
      ],
    },
    part3Signs: [
      {
        id: 'u5-r3-s1',
        signKey: 'sale_50_off',
        signLabel: 'Only Today — 50% OFF',
        question: 'What does this notice in a travel gear shop mean?',
        options: [
          'Everything in the shop costs 50 dollars.',
          'Prices are reduced by half only for today.',
          'The shop is open for 50 days.',
          'Only 50 customers can buy backpacks.',
        ],
        correctIndex: 1,
        explanationVi: '"ONLY TODAY — 50% OFF" nghĩa là giảm giá một nửa (50%) chỉ trong duy nhất hôm nay.',
      },
      {
        id: 'u5-r3-s2',
        signKey: 'takeaway_only',
        signLabel: 'Open For Takeaway Only',
        question: 'What does this sign at the beach café mean?',
        options: [
          'You can sit inside and eat lunch with friends.',
          'You can buy food and drinks to carry away, not eat inside.',
          'The café is completely closed today.',
          'Drinks are free for tourists.',
        ],
        correctIndex: 1,
        explanationVi: '"OPEN FOR TAKEAWAY ONLY" nghĩa là quán chỉ mở bán mang đi, không phục vụ ngồi ăn tại chỗ.',
      },
      {
        id: 'u5-r3-s3',
        signKey: 'pedestrian_crossing',
        signLabel: 'Pedestrian Crossing',
        question: 'What does this blue sign show?',
        options: [
          'A lane only for fast motorcycles',
          'A safe place for people on foot to cross the street',
          'No walking allowed here',
          'A bus station ahead',
        ],
        correctIndex: 1,
        explanationVi: 'Biển xanh hình người đi bộ qua vạch kẻ đường "PEDESTRIAN CROSSING" là lối sang đường dành cho người đi bộ.',
      },
      {
        id: 'u5-r3-s4',
        signKey: 'wild_animals',
        signLabel: 'Caution: Wild Animals Crossing',
        question: 'What does this yellow warning sign in a national park mean?',
        options: [
          'You can hunt animals in this forest.',
          'There is a pet shop ahead.',
          'Be careful because wild animals may cross the road.',
          'You must bring your dog here.',
        ],
        correctIndex: 2,
        explanationVi: 'Biển cảnh báo vàng hình hươu/nai "CAUTION: WILD ANIMALS CROSSING" nhắc cẩn thận vì động vật hoang dã có thể băng qua đường.',
      },
    ],
  },
  listening: {
    exercise1TF: {
      title: 'Listening 1: Phu Quoc — The Pearl Island',
      introVi: 'Nghe đoạn giới thiệu về đảo Phú Quốc và chọn True hoặc False.',
      audioScript: `Welcome to our travel show! Today we are exploring Phu Quoc, a very beautiful island in Kien Giang Province, southern Viet Nam. People call it the Pearl Island because of its stunning white beaches and clear emerald sea. There is an international airport on the island, so it is very easy to get there by plane. Visitors can go swimming, go snorkelling, visit peaceful fishing villages, and explore Phu Quoc National Park. You can also taste delicious fresh seafood at the lively night market. Remember, you mustn’t drop rubbish on the beaches so we can keep this natural wonder clean forever!`,
      questions: [
        {
          id: 'u5-l1-q1',
          statement: 'Phu Quoc Island is in northern Viet Nam.',
          isTrue: false,
          explanationVi: 'Sai (False). Phú Quốc thuộc tỉnh Kiên Giang, miền Nam Việt Nam ("southern Viet Nam").',
        },
        {
          id: 'u5-l1-q2',
          statement: 'Tourists can travel to Phu Quoc easily by plane.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn nghe nói: "There is an international airport on the island, so it is very easy to get there by plane."',
        },
        {
          id: 'u5-l1-q3',
          statement: 'There is no national park on Phu Quoc Island.',
          isTrue: false,
          explanationVi: 'Sai (False). Du khách có thể khám phá Vườn Quốc gia Phú Quốc ("explore Phu Quoc National Park").',
        },
        {
          id: 'u5-l1-q4',
          statement: 'Visitors mustn’t drop rubbish on the beaches.',
          isTrue: true,
          explanationVi: 'Đúng (True). Câu cuối nhắc: "you mustn\'t drop rubbish on the beaches".',
        },
      ],
    },
    exercise2MCQ: {
      title: 'Listening 2: Geography Club — Natural Wonders of Viet Nam',
      introVi: 'Nghe buổi họp CLB Địa lý của Alice, Elena và Nick nói về Gành Đá Đĩa và Vịnh Hạ Long rồi chọn đáp án đúng.',
      audioScript: `Alice: Welcome to the Geography Club! Today let's look at some amazing natural wonders of Viet Nam. Look at this first photo!
Elena: Wow, those black rocks look like giant stone plates stacked together! What is it, Alice?
Alice: That is Ganh Da Dia in Phu Yen Province. It is a famous rocky coast created by nature millions of years ago.
Nick: Incredible! And what about the second photo with thousands of green islands in blue water?
Alice: That is Ha Long Bay in Quang Ninh Province! It is a UNESCO World Heritage Site. People love taking boat cruises and exploring amazing caves there.
Elena: I want to visit Ha Long Bay next summer! What must I bring?
Nick: Don't forget suncream, a camera, and a little extra money for boat tickets!`,
      questions: [
        {
          id: 'u5-l2-q1',
          question: 'Where is Ganh Da Dia located?',
          options: ['In Quang Ninh', 'In Phu Yen', 'In Kien Giang', 'In Ha Noi'],
          correctIndex: 1,
          explanationVi: 'Alice nói: "That is Ganh Da Dia in Phu Yen Province." (tỉnh Phú Yên).',
        },
        {
          id: 'u5-l2-q2',
          question: 'What do the rocks at Ganh Da Dia look like according to Elena?',
          options: [
            'Tall waterfalls',
            'Giant stone plates stacked together',
            'Golden sand dunes',
            'White snow mountains',
          ],
          correctIndex: 1,
          explanationVi: 'Elena nhận xét: "those black rocks look like giant stone plates stacked together!" (những chiếc đĩa đá khổng lồ xếp chồng lên nhau).',
        },
        {
          id: 'u5-l2-q3',
          question: 'What can tourists do at Ha Long Bay?',
          options: [
            'Go skiing on snow',
            'Ride camels in the desert',
            'Take boat cruises and explore caves',
            'Climb the tallest skyscraper',
          ],
          correctIndex: 2,
          explanationVi: 'Alice giới thiệu: "People love taking boat cruises and exploring amazing caves there."',
        },
        {
          id: 'u5-l2-q4',
          question: 'Which item does Nick remind Elena to bring to Ha Long Bay?',
          options: ['A compass and scissors', 'Suncream and a camera', 'A thick winter coat', 'A skateboard'],
          correctIndex: 1,
          explanationVi: 'Nick nhắc: "Don\'t forget suncream, a camera, and a little extra money".',
        },
      ],
    },
  },
  speaking: {
    sceneKey: 'unit5_wonders',
    sceneTitle: 'Natural Wonders of Viet Nam — Kỳ quan thiên nhiên Việt Nam',
    dialogueQuestions: [
      {
        id: 'u5-sp-d1',
        contextVi: 'Sắp xếp đoạn hội thoại chuẩn bị đồ đi dã ngoại trên núi:',
        lines: [
          { label: 'a', speaker: 'Brian', text: 'You must bring a backpack, a compass, a waterproof coat, and some plasters.' },
          { label: 'b', speaker: 'Ally', text: 'We are going hiking on Fansipan Mountain next week! What must I pack?' },
          { label: 'c', speaker: 'Brian', text: 'Yes! Take a little suncream and plenty of water too.' },
          { label: 'd', speaker: 'Ally', text: 'Good idea! Should I also pack suncream and water?' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - b - c - d', 'd - c - b - a'],
        correctIndex: 0,
        explanationVi: 'Ally hỏi cần mang gì khi đi leo núi Fansipan (b) -> Brian liệt kê ba lô, la bàn, áo chống nước, băng cá nhân (a) -> Ally hỏi thêm về kem chống nắng và nước (d) -> Brian đồng ý (c).',
      },
      {
        id: 'u5-sp-d2',
        contextVi: 'Sắp xếp đoạn hội thoại nói về quy định khi tham quan hang động:',
        lines: [
          { label: 'a', speaker: 'Guide', text: 'Remember, you must stay with our group and wear your safety helmet.' },
          { label: 'b', speaker: 'Student', text: 'Excuse me, can we touch the beautiful rocks inside Phong Nha Cave?' },
          { label: 'c', speaker: 'Student', text: 'Got it! We will only take photos and keep the cave clean.' },
          { label: 'd', speaker: 'Guide', text: 'No, you mustn’t touch the stalactites because they take thousands of years to grow.' },
        ],
        options: ['b - d - a - c', 'a - b - d - c', 'b - a - d - c', 'd - b - c - a'],
        correctIndex: 0,
        explanationVi: 'Học sinh hỏi có được chạm vào đá trong động Phong Nha không (b) -> Hướng dẫn viên nói không được chạm (d) -> Hướng dẫn viên dặn thêm quy định đi theo đoàn và đội mũ (a) -> Học sinh vâng lời (c).',
      },
      {
        id: 'u5-sp-d3',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi về một kỳ quan muốn đến thăm:',
        lines: [
          { label: 'a', speaker: 'Minh', text: 'It is in Quang Ninh Province, in the north of Viet Nam.' },
          { label: 'b', speaker: 'Sarah', text: 'Which natural wonder in Viet Nam do you want to visit most, Minh?' },
          { label: 'c', speaker: 'Sarah', text: 'Where is Ha Long Bay located?' },
          { label: 'd', speaker: 'Minh', text: 'I really want to visit Ha Long Bay to see its thousands of limestone islands.' },
        ],
        options: ['b - d - c - a', 'b - c - d - a', 'd - b - a - c', 'c - a - b - d'],
        correctIndex: 0,
        explanationVi: 'Sarah hỏi Minh muốn thăm kỳ quan nào nhất (b) -> Minh đáp Vịnh Hạ Long (d) -> Sarah hỏi vị trí ở đâu (c) -> Minh trả lời ở tỉnh Quảng Ninh (a).',
      },
      {
        id: 'u5-sp-d4',
        contextVi: 'Sắp xếp đoạn hội thoại nói về đồi cát Mũi Né:',
        lines: [
          { label: 'a', speaker: 'Lan', text: 'You can go sandboarding, fly kites, and watch the golden sunrise!' },
          { label: 'b', speaker: 'Kien', text: 'Have you ever been to the Mui Ne Sand Dunes?' },
          { label: 'c', speaker: 'Kien', text: 'Wow, what can visitors do there?' },
          { label: 'd', speaker: 'Lan', text: 'Yes! I went there last summer and it looked just like a real desert.' },
        ],
        options: ['b - d - c - a', 'b - c - d - a', 'd - b - c - a', 'c - a - b - d'],
        correctIndex: 0,
        explanationVi: 'Kiên hỏi Lan từng đi Đồi cát Mũi Né chưa (b) -> Lan kể hè trước đã đi (d) -> Kiên hỏi du khách làm gì ở đó (c) -> Lan kể trượt cát, thả diều, ngắm bình minh (a).',
      },
    ],
    promptCards: [
      {
        id: 'u5-sp-p1',
        question: 'Name a famous natural wonder in Viet Nam and say where it is.',
        frame: '... is a famous natural wonder in ... Province, Viet Nam.',
        hints: ['Ha Long Bay (Quang Ninh)', 'Phong Nha Cave (Quang Binh)', 'Phu Quoc Island (Kien Giang)'],
        sampleAnswer: 'Ha Long Bay is a world-famous natural wonder in Quang Ninh Province, in northern Viet Nam.',
        sampleVi: 'Vịnh Hạ Long là kỳ quan thiên nhiên nổi tiếng thế giới ở tỉnh Quảng Ninh, miền Bắc Việt Nam.',
      },
      {
        id: 'u5-sp-p2',
        question: 'What is special about this place and what can visitors do there?',
        frame: 'It is famous for ... Visitors can ... and ...',
        hints: ['limestone islands / clear beaches / amazing caves', 'take a boat trip / swim / take photos', 'eat fresh seafood'],
        sampleAnswer: 'It is famous for thousands of green islands and magical caves. Visitors can take a boat cruise and go kayaking.',
        sampleVi: 'Nơi đây nổi tiếng với hàng nghìn hòn đảo xanh và hang động kỳ ảo. Du khách có thể đi du thuyền và chèo thuyền kayak.',
      },
      {
        id: 'u5-sp-p3',
        question: 'What travel items must you pack for this trip?',
        frame: 'When you go there, you must bring ..., ..., and ...',
        hints: ['suncream and a sun hat', 'comfortable walking shoes', 'a waterproof coat and a camera'],
        sampleAnswer: 'When you go there, you must bring suncream, a sun hat, a camera, and plenty of water.',
        sampleVi: 'Khi đến đó, bạn phải mang kem chống nắng, mũ che nắng, máy ảnh và nhiều nước uống.',
      },
      {
        id: 'u5-sp-p4',
        question: 'What rules must tourists follow to protect natural wonders?',
        frame: 'Tourists must ... and they mustn’t ...',
        hints: ['put rubbish in bins', 'stay on the paths', 'mustn’t litter or pick flowers'],
        sampleAnswer: 'Tourists must keep the beaches clean and they mustn’t throw plastic rubbish into the sea.',
        sampleVi: 'Du khách phải giữ bãi biển sạch sẽ và không được vứt rác nhựa xuống biển.',
      },
    ],
  },
  grammar: {
    points: [
      {
        id: 'u5-gr-1',
        title: '1. Countable & Uncountable Nouns + Lượng từ (Quantifiers)',
        subtitleVi: 'Phân biệt danh từ đếm được (island, cave, plaster) và không đếm được (water, suncream, sand).',
        formulaRows: [
          {
            label: 'many / a few (+ Đếm được số nhiều)',
            formula: 'many + N(s/es)  |  a few + N(s/es)',
            example: 'There are many islands and a few caves in the bay.',
            exampleVi: 'Có nhiều hòn đảo và một vài hang động trong vịnh.',
          },
          {
            label: 'much / a little (+ Không đếm được)',
            formula: 'much + N(không đếm được)  |  a little + N(không đếm được)',
            example: 'We need a little suncream. There isn’t much water left.',
            exampleVi: 'Chúng ta cần một chút kem chống nắng. Không còn nhiều nước nữa.',
          },
          {
            label: 'a lot of / lots of / some / any',
            formula: 'Dùng được cho CẢ danh từ đếm được số nhiều VÀ không đếm được',
            example: 'There is a lot of sand and lots of tourists on the beach.',
            exampleVi: 'Có rất nhiều cát và rất nhiều du khách trên bãi biển.',
          },
        ],
        notes: [
          'Danh từ không đếm được KHÔNG có hình thức số nhiều (-s) và KHÔNG dùng với "a / an" (Sai: a suncream -> Đúng: some suncream / a tube of suncream).',
          'Không đếm được hay gặp Unit 5: suncream, water, sand, rain, scenery, luggage, advice, bread, food.',
        ],
        tips: [
          'Mẹo: "Many - Few" đi với thứ đếm 1, 2, 3 được; "Much - Little" đi với chất lỏng/bột/không đếm được!',
        ],
      },
      {
        id: 'u5-gr-2',
        title: '2. Modal Verb: MUST & MUSTN’T',
        subtitleVi: 'Diễn tả quy định bắt buộc (phải làm) và điều cấm kỵ (không được phép làm).',
        formulaRows: [
          {
            label: 'Bắt buộc (Must)',
            formula: 'S + must + V(nguyên mẫu)',
            example: 'You must arrive on time for the boat tour.',
            exampleVi: 'Bạn phải đến đúng giờ cho chuyến đi thuyền.',
          },
          {
            label: 'Cấm đoán (Mustn’t)',
            formula: 'S + mustn’t + V(nguyên mẫu)',
            example: 'Visitors mustn’t litter in the national park.',
            exampleVi: 'Du khách không được phép xả rác trong vườn quốc gia.',
          },
        ],
        notes: [
          'Sau "must / mustn’t" luôn là động từ nguyên mẫu KHÔNG "to" và KHÔNG chia -s/-es.',
          '"mustn’t" nghĩa là CẤM không được làm (rất mạnh), khác với "don’t have to" (không cần thiết).',
        ],
        tips: [
          'Nhớ phát âm: trong "mustn’t" /ˈmʌsnt/, chữ "t" ở giữa bị câm!',
        ],
      },
    ],
    quickQuiz: [
      {
        id: 'u5-gq-1',
        question: 'How ______ islands are there in Ha Long Bay?',
        options: ['much', 'many', 'a little', 'any'],
        correctIndex: 1,
        explanationVi: '"islands" là danh từ đếm được số nhiều -> hỏi số lượng dùng "How many".',
      },
      {
        id: 'u5-gq-2',
        question: 'Remember to pack ______ suncream because the beach is very sunny.',
        options: ['a few', 'many', 'a little', 'a'],
        correctIndex: 2,
        explanationVi: '"suncream" (kem chống nắng) là danh từ không đếm được -> dùng "a little" (một ít).',
      },
      {
        id: 'u5-gq-3',
        question: 'You ______ throw plastic rubbish into the sea. It hurts sea animals!',
        options: ['must', "mustn't", 'should', 'do'],
        correctIndex: 1,
        explanationVi: 'Vứt rác nhựa xuống biển là hành động bị cấm -> dùng "mustn\'t".',
      },
      {
        id: 'u5-gq-4',
        question: 'Students ______ listen carefully to the tour guide inside the cave.',
        options: ['must', "mustn't", 'must to', 'musts'],
        correctIndex: 0,
        explanationVi: 'Quy định bắt buộc để đảm bảo an toàn -> "must" + động từ nguyên mẫu "listen".',
      },
    ],
  },
  writing: {
    questions: [
      {
        id: 'u5-wr-1',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Ha Long Bay)',
        sentences: [
          { label: 'a', text: 'There are nearly two thousand limestone islands rising from the emerald sea.' },
          { label: 'b', text: 'Ha Long Bay in Quang Ninh is one of Viet Nam’s greatest natural wonders.' },
          { label: 'c', text: 'If you ever visit Viet Nam, you must put Ha Long Bay on your travel list!' },
          { label: 'd', text: 'Tourists love taking boat cruises, swimming, and exploring amazing caves here.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu Vịnh Hạ Long (b) -> Miêu tả cảnh quan đảo đá vôi (a) -> Các hoạt động du lịch (d) -> Lời khuyên kết đoạn (c).',
      },
      {
        id: 'u5-wr-2',
        typeLabel: 'Sắp xếp bưu thiếp du lịch (Postcard from Phu Quoc)',
        greeting: 'Dear Mai,',
        closing: 'Wish you were here! Huy',
        sentences: [
          { label: 'a', text: 'Yesterday, we went snorkelling and saw hundreds of colourful fish.' },
          { label: 'b', text: 'Greetings from sunny Phu Quoc Island! The weather here is fantastic.' },
          { label: 'c', text: 'I bought a cute seashell keychain for you at the night market!' },
          { label: 'd', text: 'Tomorrow morning, we are going to hike in Phu Quoc National Park.' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - b - d - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Lời chào từ Phú Quốc (b) -> Hoạt động hôm qua "Yesterday" (a) -> Kế hoạch ngày mai "Tomorrow" (d) -> Quà mua cho bạn (c).',
      },
      {
        id: 'u5-wr-3',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Camping Rules)',
        sentences: [
          { label: 'a', text: 'First, you must pack a tent, a sleeping bag, a compass, and plenty of water.' },
          { label: 'b', text: 'Going camping in a national park is fun, but you must follow safety rules.' },
          { label: 'c', text: 'Following these simple rules keeps both you and nature safe.' },
          { label: 'd', text: 'Second, you mustn’t light fires near dry trees or leave rubbish behind.' },
        ],
        options: ['b - a - d - c', 'a - d - b - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Câu chủ đề về cắm trại an toàn (b) -> Quy tắc 1 "First" (a) -> Quy tắc 2 "Second" (d) -> Câu kết (c).',
      },
      {
        id: 'u5-wr-4',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Ban Gioc Waterfall)',
        sentences: [
          { label: 'a', text: 'The white water falls down three rocky levels with a loud, exciting sound.' },
          { label: 'b', text: 'Ban Gioc Waterfall in Cao Bang is one of the most stunning waterfalls in Asia.' },
          { label: 'c', text: 'I hope I can visit this magical landscape with my family next autumn.' },
          { label: 'd', text: 'Around the waterfall, there are green rice fields and peaceful bamboo groves.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu thác Bản Giốc (b) -> Miêu tả dòng thác đổ xuống (a) -> Miêu tả cảnh vật xung quanh thác (d) -> Ước muốn ghé thăm (c).',
      },
    ],
  },
};

export const UNIT6_SKILLS: UnitSkillsBundle = {
  reading: {
    part1Notice: {
      title: 'Join Our School Spring Festival!',
      noticeType: 'Thông báo lễ hội Tết',
      text: `WELCOME TO SUNRISE SCHOOL SPRING FESTIVAL!
Tet is coming soon! Let’s celebrate together at our annual Spring Festival on Saturday, January 25th, from 8:00 a.m. to 11:30 a.m. in the schoolyard. Students and parents can join fun traditional activities: wrapping banh chung, painting calligraphy wishes, making paper peach blossoms, and playing folk games. There will also be a colourful Ao Dai fashion show at 10:00 a.m.! Every class should decorate a small festival stall with red lanterns. Please bring reusable bags and don’t throw rubbish on the ground. Let’s welcome a lucky and joyful New Year!`,
      questions: [
        {
          id: 'u6-r1-q1',
          question: 'When will the School Spring Festival take place?',
          options: [
            'On Sunday afternoon, January 26th',
            'On Saturday morning, January 25th, from 8:00 to 11:30',
            'On Friday evening, January 24th',
            'Every weekend in January',
          ],
          correctIndex: 1,
          explanationVi: 'Thông báo ghi rõ: "on Saturday, January 25th, from 8:00 a.m. to 11:30 a.m."',
        },
        {
          id: 'u6-r1-q2',
          question: 'What special event happens at 10:00 a.m.?',
          options: [
            'A fireworks display',
            'A cooking competition',
            'An Ao Dai fashion show',
            'A lion dance contest',
          ],
          correctIndex: 2,
          explanationVi: 'Thông báo viết: "a colourful Ao Dai fashion show at 10:00 a.m.!" (trình diễn thời trang Áo dài lúc 10 giờ sáng).',
        },
        {
          id: 'u6-r1-q3',
          question: 'How should every class decorate their festival stall?',
          options: ['With red lanterns', 'With blue balloons', 'With Christmas trees', 'With white flags'],
          correctIndex: 0,
          explanationVi: 'Câu "Every class should decorate a small festival stall with red lanterns" (trang trí bằng đèn lồng đỏ).',
        },
        {
          id: 'u6-r1-q4',
          question: 'What does the notice ask visitors to bring?',
          options: ['Lucky money envelopes', 'Fireworks', 'Reusable bags', 'New uniforms'],
          correctIndex: 2,
          explanationVi: 'Thông báo nhắc: "Please bring reusable bags" (mang túi tái sử dụng).',
        },
      ],
    },
    part2Passage: {
      title: 'New Year Traditions Around the World',
      text: `People around the world welcome the New Year in many colourful and exciting ways, and each country has its own special traditions for good luck. In Viet Nam, Tet is the biggest holiday of the year. Before Tet, families clean and decorate their houses with peach blossoms or apricot blossoms, buy new clothes, and cook special food like banh chung. On New Year’s Day, children wear smart clothes, wish their grandparents good health, and receive lucky money in red envelopes.

In other countries, New Year customs are just as fascinating! In Spain, people gather at midnight and eat twelve sweet grapes—one for each chime of the clock—to bring twelve months of happiness. In the United States, thousands of people watch the famous sparkling crystal ball drop in Times Square, New York, while singing "Auld Lang Syne" together. Meanwhile, in Brazil, many people wear white clothes and go to the beach to jump over seven ocean waves for good fortune.

In Japan, families eat a warm bowl of long soba noodles on New Year’s Eve to wish for a long, healthy life, and temple bells ring 108 times to welcome a fresh start. Even though people celebrate with different foods, colours, and songs, everyone shares the same warm wish: a happy, peaceful, and lucky New Year!`,
      questions: [
        {
          id: 'u6-r2-q1',
          statement: 'In Viet Nam, children receive lucky money in red envelopes during Tet.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 1 viết: "receive lucky money in red envelopes."',
        },
        {
          id: 'u6-r2-q2',
          statement: 'In Spain, people eat twelve apples at midnight for good luck.',
          isTrue: false,
          explanationVi: 'Sai (False). Người Tây Ban Nha ăn 12 quả nho ("eat twelve sweet grapes"), không phải táo.',
        },
        {
          id: 'u6-r2-q3',
          statement: 'In Brazil, many people wear white clothes and jump over seven ocean waves.',
          isTrue: true,
          explanationVi: 'Đúng (True). Đoạn 2 viết: "in Brazil, many people wear white clothes and go to the beach to jump over seven ocean waves".',
        },
        {
          id: 'u6-r2-q4',
          statement: 'In Japan, families eat banh chung on New Year’s Eve for a long life.',
          isTrue: false,
          explanationVi: 'Sai (False). Ở Nhật Bản, mọi người ăn mì soba sợi dài ("a warm bowl of long soba noodles"), còn bánh chưng là của Việt Nam.',
        },
      ],
    },
    part3Signs: [
      {
        id: 'u6-r3-s1',
        signKey: 'no_parking',
        signLabel: 'No Parking',
        question: 'What does this traffic sign outside the flower market mean?',
        options: [
          'You can park your car here all day.',
          'You must not park your vehicle here.',
          'Parking is free during Tet.',
          'Only red cars can park here.',
        ],
        correctIndex: 1,
        explanationVi: 'Biển chữ P có gạch chéo đỏ "NO PARKING" nghĩa là cấm đỗ xe.',
      },
      {
        id: 'u6-r3-s2',
        signKey: 'no_smoking',
        signLabel: 'No Smoking',
        question: 'What is prohibited in this festival hall?',
        options: ['Eating snacks', 'Taking photographs', 'Smoking cigarettes', 'Talking loudly'],
        correctIndex: 2,
        explanationVi: 'Biển hình điếu thuốc bị gạch chéo đỏ "NO SMOKING" nghĩa là cấm hút thuốc.',
      },
      {
        id: 'u6-r3-s3',
        signKey: 'no_littering',
        signLabel: 'No Littering — Keep Clean',
        question: 'What should you do when you see this sign at the spring fair?',
        options: [
          'Drop empty cups on the street.',
          'Put all rubbish into a waste bin.',
          'Leave old flowers on the benches.',
          'Burn paper in the square.',
        ],
        correctIndex: 1,
        explanationVi: 'Biển "NO LITTERING — KEEP CLEAN" nhắc không được xả rác bừa bãi, hãy bỏ rác vào thùng.',
      },
      {
        id: 'u6-r3-s4',
        signKey: 'dont_touch',
        signLabel: 'Do Not Touch',
        question: 'What does this sign next to a fragile Tet decoration mean?',
        options: [
          'You should pick it up and look closely.',
          'You must not touch the decoration with your hands.',
          'You can buy this item at the gate.',
          'You should paint it red.',
        ],
        correctIndex: 1,
        explanationVi: 'Biển bàn tay bị gạch chéo "DO NOT TOUCH" nghĩa là không được chạm tay vào hiện vật/đồ trang trí.',
      },
    ],
  },
  listening: {
    exercise1TF: {
      title: 'Listening 1: Preparing for Tet with Family',
      introVi: 'Nghe đoạn chia sẻ của Lan về việc gia đình chuẩn bị đón Tết rồi chọn True hoặc False.',
      audioScript: `Tet is my favourite time of the year! A week before Tet, my whole family gets very busy. My dad and I clean the living room and decorate our house with a big pink peach blossom tree and some red lanterns. My mum goes to the flower market to buy fruit, candied ginger, and ingredients to make banh chung. We don't buy any fireworks, because we always watch the colourful fireworks display on TV on New Year's Eve! On the first day of Tet, we shouldn't sweep the floor because people believe it sweeps away good luck. Instead, we wear our new clothes and visit our grandparents to wish them a Happy New Year!`,
      questions: [
        {
          id: 'u6-l1-q1',
          statement: 'Lan and her dad decorate the house with a peach blossom tree and red lanterns.',
          isTrue: true,
          explanationVi: 'Đúng (True). Lan kể: "My dad and I... decorate our house with a big pink peach blossom tree and some red lanterns."',
        },
        {
          id: 'u6-l1-q2',
          statement: 'Lan’s family buys a lot of fireworks to light in their garden.',
          isTrue: false,
          explanationVi: 'Sai (False). Họ không mua pháo hoa mà xem pháo hoa trên TV ("We don\'t buy any fireworks, because we always watch... on TV").',
        },
        {
          id: 'u6-l1-q3',
          statement: 'People believe you shouldn’t sweep the floor on the first day of Tet.',
          isTrue: true,
          explanationVi: 'Đúng (True). Lan giải thích: "we shouldn\'t sweep the floor because people believe it sweeps away good luck."',
        },
        {
          id: 'u6-l1-q4',
          statement: 'On the first day of Tet, Lan stays at home all day and doesn’t visit anyone.',
          isTrue: false,
          explanationVi: 'Sai (False). Gia đình Lan mặc quần áo mới và đi thăm ông bà ("visit our grandparents to wish them a Happy New Year").',
        },
      ],
    },
    exercise2MCQ: {
      title: 'Listening 2: Phong tells Linda about Tet in Viet Nam',
      introVi: 'Nghe Phong giải thích cho người bạn quốc tế Linda về Tết Việt Nam rồi chọn A, B, C hoặc D.',
      audioScript: `Linda: Happy New Year, Phong! Can you tell me what Vietnamese people do at Tet?
Phong: Sure, Linda! Tet usually comes in late January or early February. Before Tet, we clean our houses and go shopping for new clothes and special foods.
Linda: What special food do you eat?
Phong: We always have banh chung—a square sticky rice cake with green beans and pork inside. Would you like some?
Linda: Oh yes, please! And what do children love most about Tet?
Phong: Definitely lucky money! Adults put new money in red envelopes and give it to children after they make good New Year wishes. Remember, at Tet we should smile a lot and we shouldn't break any bowls or plates!`,
      questions: [
        {
          id: 'u6-l2-q1',
          question: 'When does Tet usually take place?',
          options: [
            'In late December',
            'In late January or early February',
            'In mid-March',
            'In early October',
          ],
          correctIndex: 1,
          explanationVi: 'Phong nói: "Tet usually comes in late January or early February." (cuối tháng 1 hoặc đầu tháng 2).',
        },
        {
          id: 'u6-l2-q2',
          question: 'What is inside banh chung according to Phong?',
          options: [
            'Fruit and sugar',
            'Green beans and pork with sticky rice',
            'Noodles and vegetables',
            'Fish and eggs',
          ],
          correctIndex: 1,
          explanationVi: 'Phong miêu tả bánh chưng: "a square sticky rice cake with green beans and pork inside." (gạo nếp, đậu xanh và thịt lợn).',
        },
        {
          id: 'u6-l2-q3',
          question: 'What do children love most about Tet?',
          options: ['Cleaning the house', 'Lucky money in red envelopes', 'Going to school early', 'Sweeping the yard'],
          correctIndex: 1,
          explanationVi: 'Phong trả lời: "Definitely lucky money!" (tiền lì xì trong phong bao đỏ).',
        },
        {
          id: 'u6-l2-q4',
          question: 'What shouldn’t people do at Tet according to Phong?',
          options: [
            'Smile a lot',
            'Visit grandparents',
            'Break any bowls or plates',
            'Wear new clothes',
          ],
          correctIndex: 2,
          explanationVi: 'Cuối đoạn Phong dặn: "we shouldn\'t break any bowls or plates!" (không nên làm vỡ bát đĩa).',
        },
      ],
    },
  },
  speaking: {
    sceneKey: 'unit6_tet',
    sceneTitle: 'Our Tet Holiday — Ngày Tết cổ truyền của em',
    dialogueQuestions: [
      {
        id: 'u6-sp-d1',
        contextVi: 'Sắp xếp đoạn hội thoại hỏi về phong tục ngày Tết:',
        lines: [
          { label: 'a', speaker: 'Mai', text: 'You should wear bright clothes and wish everyone good health and happiness.' },
          { label: 'b', speaker: 'Tom', text: 'Mai, I am visiting a Vietnamese family at Tet! What should I do?' },
          { label: 'c', speaker: 'Mai', text: 'You shouldn’t sweep the floor or break things because it is considered unlucky.' },
          { label: 'd', speaker: 'Tom', text: 'That is helpful! And is there anything I shouldn’t do?' },
        ],
        options: ['b - a - d - c', 'b - d - a - c', 'a - b - c - d', 'd - c - b - a'],
        correctIndex: 0,
        explanationVi: 'Tom hỏi nên làm gì khi đến thăm nhà dịp Tết (b) -> Mai khuyên mặc đồ tươi sáng và chúc Tết (a) -> Tom hỏi điều không nên làm (d) -> Mai nhắc không quét nhà hay làm vỡ đồ (c).',
      },
      {
        id: 'u6-sp-d2',
        contextVi: 'Sắp xếp đoạn hội thoại đi chợ hoa Tết cùng mẹ:',
        lines: [
          { label: 'a', speaker: 'Mom', text: 'Yes, let’s buy a pretty pink peach blossom branch for our living room.' },
          { label: 'b', speaker: 'Nam', text: 'Mom, should we buy some flowers at the market today?' },
          { label: 'c', speaker: 'Nam', text: 'Great! Can we also buy some red envelopes for lucky money?' },
          { label: 'd', speaker: 'Mom', text: 'Of course! There is a lovely stall selling them right over there.' },
        ],
        options: ['b - a - c - d', 'a - b - c - d', 'b - c - a - d', 'c - d - b - a'],
        correctIndex: 0,
        explanationVi: 'Nam hỏi mẹ có nên mua hoa không (b) -> Mẹ đồng ý mua cành đào (a) -> Nam hỏi mua thêm bao lì xì đỏ (c) -> Mẹ chỉ gian hàng ngay kia (d).',
      },
      {
        id: 'u6-sp-d3',
        contextVi: 'Sắp xếp đoạn hội thoại chúc Tết ông bà:',
        lines: [
          { label: 'a', speaker: 'Grandpa', text: 'Thank you, my dear! Here is some lucky money for you.' },
          { label: 'b', speaker: 'Linh', text: 'Happy New Year, Grandpa! I wish you good health and a long life.' },
          { label: 'c', speaker: 'Linh', text: 'Thank you so much, Grandpa! I will save it to buy new storybooks.' },
          { label: 'd', speaker: 'Grandpa', text: 'What a smart girl! Let’s have some tea and banh chung together.' },
        ],
        options: ['b - a - c - d', 'a - b - d - c', 'b - c - a - d', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Linh chúc Tết ông (b) -> Ông cảm ơn và mừng tuổi lì xì (a) -> Linh cảm ơn và bảo sẽ tiết kiệm mua sách (c) -> Ông khen và mời ăn bánh chưng uống trà (d).',
      },
      {
        id: 'u6-sp-d4',
        contextVi: 'Sắp xếp đoạn hội thoại mời bạn dùng đồ ăn ngày Tết:',
        lines: [
          { label: 'a', speaker: 'Nick', text: 'Yes, please! It looks delicious. Is there any green tea too?' },
          { label: 'b', speaker: 'Phong', text: 'Welcome to my home, Nick! Would you like some banh chung?' },
          { label: 'c', speaker: 'Phong', text: 'Sure, here is a warm cup of tea for you. Enjoy!' },
          { label: 'd', speaker: 'Nick', text: 'Thank you, Phong! Happy New Year to your whole family!' },
        ],
        options: ['b - a - c - d', 'b - c - a - d', 'a - b - c - d', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Phong chào đón và mời Nick ăn bánh chưng (b) -> Nick đồng ý và hỏi có trà xanh không (a) -> Phong mời trà (c) -> Nick cảm ơn và chúc mừng năm mới (d).',
      },
    ],
    promptCards: [
      {
        id: 'u6-sp-p1',
        question: 'What does your family do before Tet?',
        frame: 'Before Tet, my family cleans ..., decorates ..., and buys ...',
        hints: ['clean the furniture', 'peach / apricot blossoms', 'new clothes and banh chung'],
        sampleAnswer: 'Before Tet, my family cleans our house, decorates it with pink peach blossoms, and buys new clothes.',
        sampleVi: 'Trước Tết, gia đình em dọn dẹp nhà cửa, trang trí hoa đào hồng và mua quần áo mới.',
      },
      {
        id: 'u6-sp-p2',
        question: 'What do you like doing most during Tet?',
        frame: 'During Tet, I love ... and ...',
        hints: ['watching fireworks on New Year’s Eve', 'visiting relatives', 'getting lucky money'],
        sampleAnswer: 'During Tet, I love watching fireworks on New Year’s Eve, visiting my grandparents, and getting lucky money.',
        sampleVi: 'Trong dịp Tết, em thích nhất là xem pháo hoa đêm giao thừa, đi thăm ông bà và nhận tiền lì xì.',
      },
      {
        id: 'u6-sp-p3',
        question: 'What should people do at Tet?',
        frame: 'At Tet, people should ... and ...',
        hints: ['make good wishes', 'wear bright clothes', 'be kind and polite'],
        sampleAnswer: 'At Tet, people should wear bright clothes, visit their relatives, and make kind wishes for everyone.',
        sampleVi: 'Vào ngày Tết, mọi người nên mặc quần áo tươi sáng, thăm họ hàng và gửi những lời chúc tốt đẹp.',
      },
      {
        id: 'u6-sp-p4',
        question: 'What shouldn’t people do at Tet?',
        frame: 'At Tet, people shouldn’t ... or ...',
        hints: ['break bowls or plates', 'sweep the house on the first day', 'fight or say unlucky words'],
        sampleAnswer: 'At Tet, people shouldn’t break things, fight, or sweep the floor on the first day of the New Year.',
        sampleVi: 'Vào ngày Tết, mọi người không nên làm vỡ đồ, cãi nhau hay quét nhà vào mùng Một.',
      },
    ],
  },
  grammar: {
    points: [
      {
        id: 'u6-gr-1',
        title: '1. Modal Verb: SHOULD & SHOULDN’T (Lời khuyên)',
        subtitleVi: 'Dùng để khuyên nên làm gì (should) hoặc không nên làm gì (shouldn’t), đặc biệt về phong tục ngày Tết.',
        formulaRows: [
          {
            label: 'Nên làm (Should)',
            formula: 'S + should + V(nguyên mẫu)',
            example: 'You should make a good wish when visiting grandparents.',
            exampleVi: 'Bạn nên chúc Tết thật hay khi đi thăm ông bà.',
          },
          {
            label: 'Không nên làm (Shouldn’t)',
            formula: 'S + shouldn’t + V(nguyên mẫu)',
            example: 'Children shouldn’t eat too many sweets at Tet.',
            exampleVi: 'Trẻ em không nên ăn quá nhiều kẹo ngọt vào dịp Tết.',
          },
          {
            label: 'Câu hỏi xin lời khuyên',
            formula: 'Should + S + V(nguyên mẫu)?',
            example: 'Should we buy apricot blossoms? — Yes, we should.',
            exampleVi: 'Chúng ta có nên mua hoa mai không? — Có chứ.',
          },
        ],
        notes: [
          'Sau "should / shouldn’t" luôn dùng động từ nguyên mẫu không "to".',
          '"should" nhẹ nhàng hơn "must": dùng để khuyên bảo, gợi ý điều tốt nên làm.',
        ],
        tips: [
          'Phát âm: chữ "l" trong "should" /ʃʊd/ là âm câm, không đọc là "sun-đờ"!',
        ],
      },
      {
        id: 'u6-gr-2',
        title: '2. SOME & ANY (Một vài / Một ít)',
        subtitleVi: 'Cả hai đều đi được với danh từ đếm được số nhiều và danh từ không đếm được.',
        formulaRows: [
          {
            label: 'SOME — Câu khẳng định (+)',
            formula: 'S + V + some + N(số nhiều / không đếm được)',
            example: 'My mum bought some red envelopes and some fruit.',
            exampleVi: 'Mẹ mình đã mua một ít bao lì xì đỏ và một ít trái cây.',
          },
          {
            label: 'SOME — Lời mời / Đề nghị (?)',
            formula: 'Would you like some ...? / Can I have some ...?',
            example: 'Would you like some banh chung and green tea?',
            exampleVi: 'Bạn có muốn dùng một ít bánh chưng và trà xanh không?',
          },
          {
            label: 'ANY — Câu phủ định (-) & Nghi vấn (?)',
            formula: 'not ... any  |  Is/Are there any ...?',
            example: 'We don’t have any fireworks. Are there any peach blossoms left?',
            exampleVi: 'Nhà mình không có pháo hoa nào. Có còn cành hoa đào nào không?',
          },
        ],
        notes: [
          'Cực kỳ hay bẫy trong bài kiểm tra: câu hỏi có "Would you like...?" hoặc "Can I have...?" là lời mời/yêu cầu lịch sự -> DÙNG SOME, không dùng any!',
        ],
        tips: [
          'Mẹo nhớ nhanh: Khẳng định & Lời mời -> SOME; Phủ định & Câu hỏi thường -> ANY.',
        ],
      },
    ],
    quickQuiz: [
      {
        id: 'u6-gq-1',
        question: 'At Tet, children ______ help their parents clean and decorate the house.',
        options: ['should', "shouldn't", 'should to', "mustn't"],
        correctIndex: 0,
        explanationVi: 'Giúp bố mẹ dọn dẹp và trang trí nhà đón Tết là việc tốt nên làm -> dùng "should" + V nguyên mẫu.',
      },
      {
        id: 'u6-gq-2',
        question: 'You ______ break bowls or plates on the first day of the New Year.',
        options: ['should', "shouldn't", 'must', 'are'],
        correctIndex: 1,
        explanationVi: 'Theo phong tục Tết, không nên làm vỡ bát đĩa -> dùng "shouldn\'t".',
      },
      {
        id: 'u6-gq-3',
        question: 'There aren’t ______ fireworks in our backyard, because we watch them in the square.',
        options: ['some', 'a', 'any', 'an'],
        correctIndex: 2,
        explanationVi: 'Câu phủ định ("aren\'t") -> dùng "any" trước danh từ số nhiều "fireworks".',
      },
      {
        id: 'u6-gq-4',
        question: 'Would you like ______ candied fruit and warm tea, Linda?',
        options: ['any', 'some', 'a', 'many'],
        correctIndex: 1,
        explanationVi: '"Would you like...?" là câu mời lịch sự -> dùng "some" thay vì "any".',
      },
    ],
  },
  writing: {
    questions: [
      {
        id: 'u6-wr-1',
        typeLabel: 'Sắp xếp email gửi bạn quốc tế (Tet in Viet Nam)',
        greeting: 'Dear Tom,',
        closing: 'Happy New Year! Phong',
        sentences: [
          { label: 'a', text: 'Before Tet, my family cleans our house and buys a lovely peach blossom tree.' },
          { label: 'b', text: 'Tet is coming next week, and I want to tell you how we celebrate it!' },
          { label: 'c', text: 'I hope you can visit Viet Nam during Tet one day.' },
          { label: 'd', text: 'During Tet, we eat banh chung, visit our relatives, and get lucky money.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Mở đầu thông báo Tết sắp đến (b) -> Việc làm trước Tết "Before Tet" (a) -> Việc làm trong Tết "During Tet" (d) -> Lời mời kết thư (c).',
      },
      {
        id: 'u6-wr-2',
        typeLabel: 'Sắp xếp đoạn văn ngắn (New Year’s Eve)',
        sentences: [
          { label: 'a', text: 'At midnight, we go out to the balcony to watch the bright fireworks in the sky.' },
          { label: 'b', text: 'New Year’s Eve is my favourite night of the whole year.' },
          { label: 'c', text: 'After that, everyone hugs and wishes each other a joyful and healthy year.' },
          { label: 'd', text: 'First, my whole family enjoys a delicious dinner together in the dining room.' },
        ],
        options: ['b - d - a - c', 'b - a - d - c', 'd - a - b - c', 'c - b - d - a'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu đêm Giao thừa (b) -> Đầu tiên ăn tối cùng gia đình "First" (d) -> Lúc nửa đêm xem pháo hoa "At midnight" (a) -> Sau đó chúc mừng nhau "After that" (c).',
      },
      {
        id: 'u6-wr-3',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Tet Customs: Should & Shouldn’t)',
        sentences: [
          { label: 'a', text: 'First, we should wear nice clothes, smile often, and say kind words to everyone.' },
          { label: 'b', text: 'In Viet Nam, there are many meaningful customs for a lucky New Year.' },
          { label: 'c', text: 'By following these lovely traditions, we start the new year with joy.' },
          { label: 'd', text: 'However, we shouldn’t sweep the floor or break things on the first day.' },
        ],
        options: ['b - a - d - c', 'a - d - b - c', 'b - d - a - c', 'c - b - a - d'],
        correctIndex: 0,
        explanationVi: 'Câu chủ đề về phong tục Tết (b) -> Điều nên làm "First, should" (a) -> Điều không nên làm "However, shouldn\'t" (d) -> Câu kết (c).',
      },
      {
        id: 'u6-wr-4',
        typeLabel: 'Sắp xếp đoạn văn ngắn (Going to the Flower Market)',
        sentences: [
          { label: 'a', text: 'The market is crowded with colourful peach blossoms, yellow apricot trees, and red lanterns.' },
          { label: 'b', text: 'Every year before Tet, my parents take me to the spring flower market.' },
          { label: 'c', text: 'Going to the flower market always makes me feel the warm spirit of Tet.' },
          { label: 'd', text: 'We usually choose a bright peach tree and take lots of happy family photos there.' },
        ],
        options: ['b - a - d - c', 'a - b - d - c', 'b - d - a - c', 'd - b - a - c'],
        correctIndex: 0,
        explanationVi: 'Giới thiệu thói quen đi chợ hoa xuân (b) -> Miêu tả khung cảnh chợ hoa (a) -> Việc gia đình làm ở chợ hoa (d) -> Cảm xúc kết đoạn (c).',
      },
    ],
  },
};
