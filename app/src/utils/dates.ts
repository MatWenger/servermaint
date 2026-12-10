function leadingZero(numberIn: number) {
  return `${numberIn <= 9 ? "0" : ""}${numberIn}`;
}

export function calculateDuration(start: string | Date, end: string | Date) {}

export function dateFormatter(dateIn: string | Date) {
  let dateTimeStamp = dateIn;
  const now = new Date();

  if (typeof dateIn === "string") {
    dateTimeStamp = new Date(dateIn);
  }

  const targetDate = dateTimeStamp as Date;

  const dayDifference = now.getDate() - targetDate.getDate();
  const monthDifference = now.getMonth() - targetDate.getMonth();

  if (monthDifference > 0) {
    return "Last Month";
  }

  if (dayDifference >= 7) {
    return "Last Week";
  }

  if (dayDifference > 1) {
    return `${dayDifference} days ago`;
  }

  const hoursDifference = now.getHours() - targetDate.getHours();
  const minutesAgo = now.getMinutes() - targetDate.getMinutes();
  const secondsAgo = now.getSeconds() - targetDate.getSeconds();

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
