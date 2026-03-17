import type { QuizItem, ChapterInfo } from "@/types/quiz";

export const chapter1Data: QuizItem[] = [
  {
    id: 1,
    type: "선다형",
    question: "다음은 무엇에 대한 설명인가?",
    description:
      "가. 태내에서 죽음에 이르기까지 전 생애에 걸쳐 나타나는 신체적, 인지적, 정서적, 사회적인 모든 측면의 상호작용을 통한 질서와 연속성 및 상승과 퇴행의 변화 과정\n나. 대개 개인의 상승적 변화를 의미함.",
    choices: ["성장", "발달", "학습", "사회화", "성장발달"],
    answer: "성장발달",
  },
  {
    id: 2,
    type: "선다형",
    question: "다음은 무엇에 대한 설명인가?",
    description:
      "가. 유연성이라고도 한다.\n나. 학습이나 환경적 조건에 의해 변화할 수 있는 개체가 갖는 역량을 의미한다.\n다. 회복의 개념에서도 찾아볼 수 있다.\n라. 발달을 저해하는 환경에서 효율적으로 적응할 수 있는 개인의 능력이다.",
    choices: ["발달", "진화론", "가소성", "다방향성", "다차원성"],
    answer: "가소성",
  },
  {
    id: 3,
    type: "선다형",
    question: "성장발달 기본 원리에 대한 내용으로 가장 거리가 먼 것은?",
    description: null,
    choices: [
      "성장발달은 개인차가 있다.",
      "성장발달은 고유성이 있다.",
      "성장발달은 비연속성이 있다.",
      "성장발달은 순서와 방향이 있다.",
      "성장발달은 유전과 환경의 상호작용을 통해 진행된다.",
    ],
    answer: "성장발달은 비연속성이 있다.",
  },
  {
    id: 4,
    type: "단답형",
    question: "성장발달 기본 원리에 대한 내용이다. 무엇에 대한 설명인가?",
    description:
      "가. 발달이 머리에서 발 방향으로 진행되는 것을 말한다.\n나. 머리의 구조와 기능이 신체 하부보다 먼저 발달한다.",
    choices: null,
    answer: "두미의 법칙",
  },
  {
    id: 5,
    type: "단답형",
    question: "성장발달 기본 원리에 대한 내용이다. 무엇에 대한 설명인가?",
    description:
      "가. 발달이 신체 중심부에서 말초 방향으로 진행되는 것을 말한다.\n나. 신체 중심부의 조정능력이 발달한 뒤에 말초부위의 조정능력이 발달한다.",
    choices: null,
    answer: "근원법칙",
  },
  {
    id: 6,
    type: "단답형",
    question: "성장발달 기본 원리에 대한 내용이다. 무엇에 대한 설명인가?",
    description:
      "가. 발달이 전체적, 일반적인 활동에서 세분화되고, 정교한 활동으로 성장 발달한다.",
    choices: null,
    answer: "전체-특수의 법칙",
  },
  {
    id: 7,
    type: "단답형",
    question: "성장발달 기본 원리에 대한 내용이다. 무엇에 대한 설명인가?",
    description: "가. 단순한 조작에서부터 복잡한 활동과 기능으로 발달한다.",
    choices: null,
    answer: "단순-복잡의 원리",
  },
  {
    id: 8,
    type: "단답형",
    question: "성장발달 기본 원리에 대한 내용이다. 무엇에 대한 설명인가?",
    description:
      "인간의 특정 신체 기관이나 지적 기능의 발달이 급격히 진행되는 시기가 존재한다.",
    choices: null,
    answer: "결정적 시기",
  },
  {
    id: 9,
    type: "선다형",
    question: "다음은 인간 성장발달 단계중 어느 단계에 대한 설명인가?",
    description:
      "가. 출생부터 1개월까지의 시기이다.\n나. 외부의 환경에 새롭게 적응하기 위해 호흡, 소화, 배설, 운동기능을 발달시켜야 한다.",
    choices: ["태아기", "신생아기", "영아기", "유아기", "학령전기"],
    answer: "신생아기",
  },
  {
    id: 10,
    type: "선다형",
    question: "다음은 인간 성장발달 단계중 어느 단계에 대한 설명인가?",
    description:
      "가. 65세 이후부터 죽음에 이르기까지의 시기이다.\n나. 의료기술의 발달로 수명이 증가하였다.\n다. 새로운 흥미의 개발, 죽음에 대한 인식과 적응 등이 이루어지는 시기이다.",
    choices: ["학령기", "청소년기", "성인기", "중년기", "노년기"],
    answer: "노년기",
  },
];

export const chapter2Data: QuizItem[] = [
  {
    id: 1,
    type: "단답형",
    question: "다음은 무엇에 대한 설명인가?",
    description:
      "가. 한 개인이 자신과 가장 가까운 사람에 대해서 느끼는 강한 감정적 유대관계\n나. 영아가 태어나 양육자에 대해 형성하는 강력한 정서적 유대",
    choices: null,
    answer: "애착",
  },
  {
    id: 2,
    type: "진위형",
    question:
      "보울비(Bowlby) 애착이론에 대한 내용이다. OX로 표기하세요.",
    description:
      "부모가 항상 영아의 곁에서 정서적 욕구를 충족시켜주고, 영아에게 애정적, 지지적인 경우, 영아는 자신을 사랑받을 가치가 있으며, 자신감 있는 유능한 사람이라고 인식한다.",
    choices: null,
    answer: "O",
  },
  {
    id: 3,
    type: "진위형",
    question:
      "보울비(Bowlby) 애착이론에 대한 내용이다. OX로 표기하세요.",
    description:
      "양육자를 통해 정서적 욕구가 충족되지 않은 경우, 자신은 무가치하고 매사에 자신감 없는 사람으로 인식하게 된다.",
    choices: null,
    answer: "O",
  },
  {
    id: 4,
    type: "단답형",
    question:
      "보울비(Bowlby)가 구분한 애착 형성 단계 네 단계는 무엇인가?",
    description: null,
    choices: null,
    answer: "전 애착 단계, 애착형성 단계, 애착 단계, 상호관계 형성 단계",
  },
  {
    id: 5,
    type: "단답형",
    question:
      "보울비(Bowlby)의 애착 형성 단계에 대한 내용이다. 어느 단계에 대한 설명인가?",
    description:
      "가. 애착이 명확히 나타나는 시기이다.\n나. 이미 애착이 형성된 양육자에게 더 적극적으로 접근하고, 그 외의 대상자에게는 배타적인 행동을 보이게 된다.\n다. 애착대상이 보이지 않으면 찾으며 울고 분리불안을 경험한다.",
    choices: null,
    answer: "애착단계",
  },
  {
    id: 6,
    type: "단답형",
    question:
      "보울비(Bowlby)의 애착 형성 단계에 대한 내용이다. 어느 단계에 대한 설명인가?",
    description:
      "가. 주 양육자가 아닌, 형제자매, 조부모 등과 같은 다른 사람에게 애착을 맺는 복잡한 애착형성 단계이다.\n나. 영아의 인지기술과 언어기술이 성장한다.\n다. 부모와 협상을 하는 등 상호관계를 주도하려는 모습이 나타난다.",
    choices: null,
    answer: "상호관계 형성 단계",
  },
  {
    id: 7,
    type: "단답형",
    question:
      "보울비(Bowlby)의 애착 형성 단계에 대한 내용이다. 어느 단계에 대한 설명인가?",
    description:
      "가. 영아는 잡기, 미소짓기, 울기, 시각적 추적 등을 통해 다른 사람들과 밀접한 접촉을 시도한다.\n나. 영아는 주위의 누구에게나 접근하려고 시도한다.",
    choices: null,
    answer: "전 애착 단계",
  },
  {
    id: 8,
    type: "단답형",
    question:
      "보울비(Bowlby)의 애착 형성 단계에 대한 내용이다. 어느 단계에 대한 설명인가?",
    description:
      "가. 낯선 사람과 친숙한 사람을 구분하기 시작한다.\n나. 낯선 사람과 친숙한 사람에게 반응하는 모습이 다르다.\n다. 부모와의 상호작용을 통해 부모가 자신을 편하게 해준다는 것과 자신의 행동이 주변 사람들에게 영향을 미친다는 것을 알게 된다.\n라. 부모와의 상호작용을 통해 신뢰감을 발전시켜 나가게 된다.",
    choices: null,
    answer: "애착형성 단계",
  },
  {
    id: 9,
    type: "단답형",
    question: "애착 유형 이론을 만든 이론가는?",
    description: null,
    choices: null,
    answer: "에인스워스",
  },
  {
    id: 10,
    type: "단답형",
    question: "에인스워스(Ainsworth)가 구분한 애착 유형은 무엇인가?",
    description: null,
    choices: null,
    answer: "안정애착, 불안정 회피애착, 불안정 양가애착, 혼돈애착",
  },
  {
    id: 11,
    type: "단답형",
    question:
      "에인스워스(Ainsworth)의 애착 유형에 대한 내용이다. 어느 유형에 대한 설명인가?",
    description:
      "가. 약 70%의 아동\n나. 일관되고 자녀의 요구에 민감하게 반응하는 양육자 아동\n다. 아동은 양육자를 안전의 기조로 인식",
    choices: null,
    answer: "안정애착",
  },
  {
    id: 12,
    type: "단답형",
    question:
      "에인스워스(Ainsworth)의 애착 유형에 대한 내용이다. 어느 유형에 대한 설명인가?",
    description:
      "가. 약 5~10%의 아동\n나. 아동은 멍하고 혼동되거나 두려워 하는 반응 표출\n다. 아동은 안정되지 못하고 매우 비조직적인 행동반응을 표출",
    choices: null,
    answer: "혼돈애착",
  },
  {
    id: 13,
    type: "단답형",
    question: "다음은 무엇에 대한 설명인가?",
    description:
      "가. 어머니와 OOO을 많이 할수록 아동의 기질을 변화시킬 정도로 많은 영향을 미친다.\n나. OOO의 질적인 느낌 뿐만 아니라, 시간과 빈도도 중요하다.",
    choices: null,
    answer: "스킨십",
  },
  {
    id: 14,
    type: "단답형",
    question: "다음은 무엇에 대한 설명인가?",
    description:
      "가. 주 양육자가 자녀를 돌볼 수 없는 경우 대리 양육자로서 기능할 수 있는 인적 자원\n나. 맞벌이 부부를 위한 보육서비스이며, 자녀 양육에 대한 경제적 부담과 신체적 부담을 경감시키는 효과가 있다.",
    choices: null,
    answer: "지원체계",
  },
  {
    id: 15,
    type: "진위형",
    question:
      "아동 애착 영향요인에 대한 설명이다. OX로 표기하세요.",
    description:
      "비언어적인 아동기의 양육 경험, 기억, 당시 형성된 애착 패턴은 아동기와 성인기의 무의식적인 관계 행동에 지속적으로 영향을 준다.",
    choices: null,
    answer: "O",
  },
  {
    id: 16,
    type: "단답형",
    question:
      "다음은 애착이론에 대한 내용이다. OOO에 들어갈 용어는 무엇인가? 순서대로 적으세요.",
    description:
      "애착이론은 아기가 돌보는 이와 맺는 관계의 질이 이후에 OOOO를 맺는 OO와 OO에 결정적인 영향을 미친다고 주장한다.",
    choices: null,
    answer: "인간관계, 태도, 양식",
  },
  {
    id: 17,
    type: "단답형",
    question:
      "다음은 애착이론에 대한 내용이다. OOO에 들어갈 용어는 무엇인가?",
    description:
      "OOOOOO는 인간의 생물학적 특성과 초기 경험이 개인의 이후 정신적 건강 혹은 병리상태를 유도할 수 있다는 전제 하에 애착이론을 제시하였다.",
    choices: null,
    answer: "Bowlby",
  },
];

export const chapters: ChapterInfo[] = [
  {
    id: "chapter1",
    title: "1단원",
    subtitle: "성장발달의 기본 개념",
    data: chapter1Data,
  },
  {
    id: "chapter2",
    title: "2단원",
    subtitle: "애착이론",
    data: chapter2Data,
  },
];
