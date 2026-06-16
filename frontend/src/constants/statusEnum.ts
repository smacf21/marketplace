export const StatusEnum = {
  Open: 0,
  InProgress: 1,
  Offered: 2,
  Completed: 3,
  Cancelled: 4,
};

export const StatusEnumLabel: Record<number, string> = {
  [StatusEnum.Open]: "Open",
  [StatusEnum.InProgress]: "In Progress",
  [StatusEnum.Offered]: "Offered",
  [StatusEnum.Completed]: "Completed",
  [StatusEnum.Cancelled]: "Cancelled",
};

export const JobOfferStatusEnum = {
  Pending: 0,
  Accepted: 1,
  Rejected: 2,
};

export const JobOfferStatusEnumLabel: Record<number, string> = {
  [JobOfferStatusEnum.Pending]: "Pending",
  [JobOfferStatusEnum.Accepted]: "Accepted",
  [JobOfferStatusEnum.Rejected]: "Rejected",
};
