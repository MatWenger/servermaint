export function leadingZero(numberIn: number) {
  return `${numberIn <= 9 ? "0" : ""}${numberIn}`;
}

export function calculateDuration(start: string | Date, end: string | Date) {
  const startMs = new Date(start).getTime();
  const endMs = new Date(end).getTime();

  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
    throw new Error("Invalid start or end date");
  }

  let remaining = Math.floor((endMs - startMs) / 1000);

  if (remaining < 0) {
    throw new Error("End date must be after start date");
  }

  const days = Math.floor(remaining / 86400);
  remaining %= 86400;

  const hours = Math.floor(remaining / 3600);
  remaining %= 3600;

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return `${days > 0 ? `${days}D ` : ""}${leadingZero(hours)}:${leadingZero(minutes)}:${leadingZero(seconds)}`;
}

export function dateFormatter(dateIn: string | Date) {
  let dateTimeStamp = dateIn;
  const now = new Date();

  if (typeof dateIn === "string") {
    dateTimeStamp = new Date(dateIn);
  }

  const targetDate = dateTimeStamp as Date;

  const dayDifference = now.getDate() - targetDate.getDate();
  const monthDifference = now.getMonth() - targetDate.getMonth();

  if (monthDifference > 1) {
    return "A While ago";
  }

  if (monthDifference === 1) {
    return "Last Month";
  }

  if (dayDifference >= 7) {
    return "Last Week";
  }

  if (dayDifference > 1) {
    return `${dayDifference} days ago`;
  }

  const hoursDifference = now.getHours() - targetDate.getHours();
  const minutesAgo = Math.abs(now.getMinutes() - targetDate.getMinutes());
  const secondsAgo = Math.abs(now.getSeconds() - targetDate.getSeconds());

  if (dayDifference === 1) {
    return `Yesterday at ${targetDate.getHours()}:${leadingZero(targetDate.getMinutes())}:${leadingZero(targetDate.getSeconds())}`;
  }

  if (hoursDifference > 0) {
    return `Today, ${hoursDifference}:${leadingZero(minutesAgo)} hours ago`;
  }

  if (minutesAgo > 0) {
    return `Today, ${minutesAgo}:${leadingZero(secondsAgo)} minutes ago`;
  }

  if (secondsAgo > 0) {
    return `Today, ${secondsAgo} seconds ago`;
  }
}
