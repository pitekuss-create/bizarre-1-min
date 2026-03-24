// order status -> timeline step (0~5)
export const STATUS_TO_STEP = {
  deposit_pending: 0,
  payment_complete: 1,
  filming: 3,
  editing: 4,
  completed: 5,
  pending: 0,
  in_progress: 3,
};

export const getStepFromStatus = (status) => STATUS_TO_STEP[status] ?? 0;
