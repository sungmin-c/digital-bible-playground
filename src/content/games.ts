import type { Text } from './types.ts'

export type GameId = 'noah-ark' | 'red-sea' | 'peter-fishing' | 'lost-sheep' | 'memory'

// Games shown on the home screen. intro = the 2-3 sentence story shown before choosing a level.
export const GAMES: { id: GameId; title: Text; intro: Text }[] = [
  {
    id: 'noah-ark',
    title: { ko: '노아의 방주', en: 'Noah’s Ark' },
    intro: {
      ko: '하나님은 노아에게 큰 방주를 만들라고 하셨어요. 큰 비가 오기 전에 동물들이 짝을 지어 방주로 들어갔어요. 같은 동물 두 마리를 찾아 방주에 태워요.',
      en: 'God told Noah to build a big ark. Before the great rain came, the animals went into the ark in pairs. Find two of the same animal and bring them into the ark.',
    },
  },
  {
    id: 'red-sea',
    title: { ko: '홍해를 건너라', en: 'Cross the Red Sea' },
    intro: {
      ko: '이스라엘 백성 앞에는 바다가, 뒤에는 이집트 군대가 있었어요. 모세가 바다 위로 손을 내밀자 하나님이 바닷물을 가르셨어요. 구름 기둥을 따라 백성을 바다 건너편까지 이끌어요.',
      en: 'The people of Israel had the sea in front of them and the Egyptian army behind them. When Moses stretched out his hand over the sea, God parted the water. Follow the pillar of cloud and lead the people to the other side.',
    },
  },
  {
    id: 'peter-fishing',
    title: { ko: '베드로의 고기잡이', en: 'Peter’s Big Catch' },
    intro: {
      ko: '베드로와 친구들은 밤새 그물을 던졌지만 물고기를 한 마리도 잡지 못했어요. 아침이 밝자 바닷가에서 누군가 그물을 던질 곳을 알려 주었어요. 그 말씀대로 그물을 던지고 끌어올려요.',
      en: 'Peter and his friends threw their net all night but caught nothing. When morning came, someone on the shore told them where to throw the net. Do what he says and pull in the net.',
    },
  },
  {
    id: 'lost-sheep',
    title: { ko: '잃은 양 찾기', en: 'Find the Lost Sheep' },
    intro: {
      ko: '목자에게는 양이 많이 있었는데 그중 한 마리를 잃어버렸어요. 목자는 잃은 양을 찾을 때까지 찾아다녔어요. 덤불과 바위 뒤를 잘 살펴서 숨은 양을 찾아요.',
      en: 'A shepherd had many sheep, but one of them got lost. The shepherd kept looking until he found it. Look carefully behind bushes and rocks to find the hiding sheep.',
    },
  },
  {
    id: 'memory',
    title: { ko: '성경 인물 카드 뒤집기', en: 'Bible People Match' },
    intro: {
      ko: '구약과 신약에 나오는 성경 인물 카드가 엎어져 있어요. 두 장씩 뒤집어서 같은 인물을 찾아요. 짝을 찾으면 그 인물이 나오는 성경 장을 알려 줘요.',
      en: 'Cards with people from the Old and New Testament are face down. Turn over two at a time to find the same person. When you find a pair, you will see where to read about them in the Bible.',
    },
  },
]
