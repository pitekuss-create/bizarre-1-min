export const products = [
  { id: 1, category: "F&B", name: "[극한 타격] 공원 덜덜이 위에서 라면 먹기", price: 80000, emoji: "🫨", desc: "동네 공원 진동 운동기(덜덜이) 위에서 면발 흘리지 않고 먹는 처절한 사투.", badge: "BEST" },
  { id: 2, category: "F&B", name: "[중력 역행] 철봉 거꾸로 매달려 디저트 완식", price: 90000, emoji: "🙃", desc: "놀이터 철봉에 박쥐처럼 매달려 피 쏠린 얼굴로 평온하게 롤케이크 한 입.", badge: "인기폭발" },
  { id: 3, category: "패션/뷰티", name: "[TPO 파괴] 풀정장/드레스 입고 동네 등산", price: 85000, emoji: "🏔️", desc: "흙먼지 날리는 뒷산 등산로에서 나 홀로 밀라노 패션위크 걷기.", badge: "NEW" },
  { id: 4, category: "로컬 매장", name: "[인간 마네킹] 매장 앞 쇼윈도에서 굳어있기", price: 100000, emoji: "🧍‍♂️", desc: "전단지 들고 미동도 없이 서서 지나가는 행인 무조건 빤히 쳐다보기.", badge: null },
  { id: 5, category: "앱/서비스", name: "[현실 NPC] 게임 캐릭터처럼 뚝딱거리며 홍보", price: 95000, emoji: "🤖", desc: "번화가 한복판에서 NPC 특유의 어색하고 반복적인 모션으로 서비스 읊기.", badge: "수치심 MAX" },
  { id: 6, category: "F&B", name: "[극한 멀티] 헬스장 런닝머신 뛰면서 먹방", price: 95000, emoji: "🏃‍♂️", desc: "땀 뻘뻘 흘리며 뛰는 와중에 사장님 제품 음미하기. (헬스장 관장님 섭외 필수)", badge: null },
  { id: 7, category: "패션/뷰티", name: "[극한 메이크업] 방지턱 많은 시내버스 맨 뒷자리", price: 75000, emoji: "🚌", desc: "과속방지턱의 위협을 뚫고 완벽한 아이라인과 립스틱 완성하기.", badge: "가성비" },
  { id: 8, category: "로컬 매장", name: "[게릴라 댄스] 횡단보도 파란불 20초 막춤", price: 110000, emoji: "🚥", desc: "신호 대기 중인 차량들의 시선을 강탈하는 짧고 굵은 20초 게릴라 홍보.", badge: null },
  { id: 9, category: "앱/서비스", name: "[랜선 구걸] 스케치북 들고 10명 다운로드 받기", price: 120000, emoji: "🙏", desc: "지하철역 앞에서 '제발 한 번만 깔아주세요' 읍소하는 리얼리티 생존기.", badge: "전환율 100%" },
];

// 기존 컴포넌트 호환용 (cat, detail)
export const PRODUCTS = products.map((p) => ({
  ...p,
  cat: p.category,
  detail: p.desc,
}));

export const CATEGORIES = ["전체", "F&B", "패션/뷰티", "로컬 매장", "앱/서비스"];
