// 전체 상태 프로세스: 입금 대기 → 결제 완료 → 촬영 진행 중 → 편집 중 → 완료/다운로드
export const ORDER_STATUS = {
  deposit_pending: "입금 대기",
  payment_complete: "결제 완료",
  filming: "촬영 진행 중",
  editing: "편집 중",
  completed: "완료/다운로드",
  // 레거시 호환
  pending: "접수 대기",
  in_progress: "제작 중",
};

export const STATUS_OPTIONS = [
  { v: "deposit_pending", l: "입금 대기" },
  { v: "payment_complete", l: "결제 완료" },
  { v: "filming", l: "촬영 진행 중" },
  { v: "editing", l: "편집 중" },
  { v: "completed", l: "완료/다운로드" },
];
